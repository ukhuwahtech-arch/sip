// src/features/dashboard/components/shared/jadual/jadualContainerMappers.ts
import type { JadualClassOverviewView } from '@/lib/supabase/jadualRepository';
import type { KelasRecordView } from '@/lib/supabase/kelasRepository';
import type {
  JadualSubjekSlot,
  JadualSubjekSlotTheme,
} from '../kelas/JadualSubjek';
import type {
  KelasCardData,
  KelasMuridEntry,
  KelasRpmEntry,
} from '../kelas/KelasCard';
import {
  normalizeMuridTableLayout,
  type MuridTableLayoutConfig,
} from '../murid/MuridTable';
import {
  normalizeHexColor,
  parseNumericMarkah,
  type MuridByClassMap,
} from './jadualContainerPersistence';

export type MergedSlotWithMeta = JadualSubjekSlot & {
  theme?: JadualSubjekSlotTheme | undefined;
  colorHex?: string | undefined;
  color_hex?: string | undefined;
  namaKelas?: string | undefined;
  fullNamaKelas?: string | undefined;
  singkatan?: string | undefined;
  tahun?: number | string | undefined;
  kelasId?: string | undefined;
};

function toSafeString(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  return '';
}

function buildThemeFromDbHex(
  hex: string | undefined,
  existingTheme?: KelasCardData['theme'],
): KelasCardData['theme'] | undefined {
  const validHex = normalizeHexColor(hex) ?? existingTheme?.headerHex;
  if (!validHex) {
    return existingTheme;
  }
  return {
    surfaceHex: existingTheme?.surfaceHex ?? '#f8fafc',
    headerHex: validHex,
    badgeClass:
      existingTheme?.badgeClass ??
      'border-slate-300 bg-white/85 text-slate-900',
  };
}

function buildSlotThemeFromDbHex(
  hex: string | undefined,
  existingSlotTheme?: JadualSubjekSlotTheme,
  cardTheme?: KelasCardData['theme'],
): JadualSubjekSlotTheme | undefined {
  const validHex =
    normalizeHexColor(hex) ??
    existingSlotTheme?.headerHex ??
    cardTheme?.headerHex;
  if (!validHex) {
    return existingSlotTheme;
  }
  return {
    ...existingSlotTheme,
    headerHex: validHex,
    badgeHex: existingSlotTheme?.badgeHex ?? validHex,
    accentHex: existingSlotTheme?.accentHex ?? validHex,
  };
}

function extractYearDigits(value: unknown): string {
  if (value === undefined || value === null) {
    return '';
  }
  const raw = toSafeString(value).trim();
  if (!raw) {
    return '';
  }
  return raw.match(/\d+/)?.[0] ?? raw;
}

function resolveSingkatan(
  cls: KelasCardData,
  clsRecord: Record<string, unknown>,
): string {
  const fromField =
    typeof clsRecord.singkatan === 'string' ? clsRecord.singkatan.trim() : '';
  if (fromField) {
    return fromField;
  }
  const firstCatatan =
    cls.jadual?.find((s) => typeof s.catatan === 'string' && s.catatan.trim())
      ?.catatan?.trim() ?? '';
  return firstCatatan || cls.namaKelas.trim();
}

export function mergeAllClassesIntoSingleCard(
  classes: readonly KelasCardData[],
  activeKelas: KelasCardData | null,
): KelasCardData | null {
  if (classes.length === 0) {
    return null;
  }

  const primary = activeKelas ?? classes[0]!;
  const mergedSlots: MergedSlotWithMeta[] = [];
  const seenKeys = new Set<string>();

  classes.forEach((cls) => {
    const clsRecord = cls as unknown as Record<string, unknown>;
    const classColor = normalizeHexColor(
      cls.theme?.headerHex ?? clsRecord.color_hex ?? clsRecord.colorHex,
    );
    const resolvedYear = extractYearDigits(
      cls.tahun ?? clsRecord.cohort_label ?? clsRecord.cohortLabel,
    );
    const fullClassName = cls.namaKelas.trim();
    const classSingkatan = resolveSingkatan(cls, clsRecord);
    const slotDisplayCode = classSingkatan || fullClassName;

    (cls.jadual ?? []).forEach((slot, idx) => {
      const slotMeta = slot as MergedSlotWithMeta;
      const slotColor =
        normalizeHexColor(
          slotMeta.theme?.headerHex ?? slotMeta.colorHex ?? slotMeta.color_hex,
        ) ?? classColor;
      const resolvedSlotTheme = buildSlotThemeFromDbHex(
        slotColor,
        slotMeta.theme,
        cls.theme,
      );

      const dedupeKey = `${cls.id}::${slot.id || `${slot.hari}-${slot.masa}-${String(idx)}`}`;
      if (seenKeys.has(dedupeKey)) {
        return;
      }
      seenKeys.add(dedupeKey);

      const entry: MergedSlotWithMeta = {
        ...slot,
        id: slot.id || `${cls.id}-slot-${String(idx)}`,
        hari: slot.hari,
        masa: slot.masa,
        subjek: slot.subjek || cls.subjek,
        catatan: slot.catatan || slotDisplayCode,
        namaKelas: slotDisplayCode,
        fullNamaKelas: fullClassName,
        singkatan: classSingkatan,
        kelasId: cls.id,
      };

      if (resolvedYear) {
        entry.tahun = resolvedYear;
      }
      if (slotColor !== undefined) {
        entry.colorHex = slotColor;
        entry.color_hex = slotColor;
      }
      if (resolvedSlotTheme !== undefined) {
        entry.theme = resolvedSlotTheme;
      }

      mergedSlots.push(entry);
    });
  });

  const mergedMurid = activeKelas
    ? (activeKelas.muridList ?? [])
    : classes.flatMap((cls) => cls.muridList ?? []);
  const mergedRpm =
    primary.rpmList && primary.rpmList.length > 0
      ? primary.rpmList
      : classes.flatMap((cls) => cls.rpmList ?? []);

  return {
    ...primary,
    namaKelas: primary.namaKelas,
    tahun: primary.tahun,
    subjek: primary.subjek,
    jadual: mergedSlots,
    muridList: mergedMurid,
    rpmList: mergedRpm,
  };
}

export function mapOverviewToCardData(
  overview: JadualClassOverviewView,
  themeByClassId: ReadonlyMap<string, KelasCardData['theme']>,
  singkatanByClassId: ReadonlyMap<string, string>,
  layoutByClassId: ReadonlyMap<string, MuridTableLayoutConfig>,
  muridByClassId: ReadonlyMap<string, KelasMuridEntry[]>,
  fallbackTheme?: KelasCardData['theme'],
): KelasCardData {
  const mappedRpm: KelasRpmEntry[] = overview.rpmList.map((rpm) => ({
    id: rpm.id,
    rptId: rpm.rptId,
    minggu: rpm.minggu,
    ...(rpm.tema ? { tema: rpm.tema } : {}),
    tajuk: rpm.tajuk,
    ...(rpm.standardKandungan
      ? { standardKandungan: rpm.standardKandungan }
      : {}),
    ...(rpm.standardPembelajaran
      ? { standardPembelajaran: rpm.standardPembelajaran }
      : {}),
    ...(rpm.rujukan ? { rujukan: rpm.rujukan } : {}),
    fokus: rpm.fokus,
    status: rpm.status,
  }));

  const overviewRecord = overview as unknown as Record<string, unknown>;
  const overviewDbHex = normalizeHexColor(
    overviewRecord.color_hex ?? overviewRecord.colorHex,
  );
  const classKey = `${overview.namaKelas.trim().toLowerCase()}||${overview.subjek.trim().toLowerCase()}`;
  const dbSingkatan =
    (typeof overviewRecord.singkatan === 'string' &&
      overviewRecord.singkatan.trim()) ||
    singkatanByClassId.get(overview.id) ||
    singkatanByClassId.get(classKey) ||
    '';

  const resolvedTheme =
    buildThemeFromDbHex(overviewDbHex) ??
    themeByClassId.get(overview.id) ??
    themeByClassId.get(classKey) ??
    fallbackTheme;

  const dbMuridList: KelasMuridEntry[] | undefined = muridByClassId.get(
    overview.id,
  );
  const resolvedMuridList: KelasMuridEntry[] =
    dbMuridList !== undefined
      ? dbMuridList
      : overview.muridList.map((student, index) => {
          const numericMarkah = parseNumericMarkah(student.markah);
          return {
            id: student.id || `${overview.id}-murid-${String(index)}`,
            nama: student.nama,
            ...(numericMarkah !== undefined ? { markah: numericMarkah } : {}),
            ...(student.tahapPenguasaan
              ? { tahapPenguasaan: student.tahapPenguasaan }
              : {}),
          };
        });

  const resolvedLayout = layoutByClassId.get(overview.id);

  return {
    id: overview.id,
    namaKelas: overview.namaKelas,
    ...(dbSingkatan ? { singkatan: dbSingkatan } : {}),
    tahun: overview.tahun,
    subjek: overview.subjek,
    jadual: overview.jadual.map((slot, index) => ({
      id: slot.id || `${overview.id}-jadual-${String(index)}`,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek || overview.subjek,
      catatan: slot.catatan ?? (dbSingkatan || ''),
    })),
    muridList: resolvedMuridList,
    rpmList: mappedRpm,
    ...(resolvedTheme !== undefined ? { theme: resolvedTheme } : {}),
    ...(resolvedLayout !== undefined
      ? ({ tableLayout: resolvedLayout } as Partial<KelasCardData>)
      : {}),
  };
}

export function buildThemeLookup(
  records: readonly KelasRecordView[],
): Map<string, KelasCardData['theme']> {
  const themeMap = new Map<string, KelasCardData['theme']>();

  records.forEach((record) => {
    const recAny = record as unknown as Record<string, unknown>;
    const dbHex = normalizeHexColor(
      recAny.color_hex ?? recAny.colorHex ?? record.theme?.headerHex,
    );
    const theme = buildThemeFromDbHex(dbHex, record.theme);
    if (theme) {
      themeMap.set(record.id, theme);
      const className = toSafeString(recAny.class_name).trim().toLowerCase();
      const subject = toSafeString(recAny.subject).trim().toLowerCase();
      if (className && subject) {
        themeMap.set(`${className}||${subject}`, theme);
      }
    }
  });

  return themeMap;
}

export function buildSingkatanLookup(
  records: readonly KelasRecordView[],
): Map<string, string> {
  const singkatanMap = new Map<string, string>();

  records.forEach((record) => {
    const recAny = record as unknown as Record<string, unknown>;
    const val =
      typeof recAny.singkatan === 'string' ? recAny.singkatan.trim() : '';
    if (val) {
      singkatanMap.set(record.id, val);
      const className = toSafeString(recAny.class_name).trim().toLowerCase();
      const subject = toSafeString(recAny.subject).trim().toLowerCase();
      if (className && subject) {
        singkatanMap.set(`${className}||${subject}`, val);
      }
    }
  });

  return singkatanMap;
}

export function buildLayoutLookup(
  records: readonly KelasRecordView[],
): Map<string, MuridTableLayoutConfig> {
  const layoutMap = new Map<string, MuridTableLayoutConfig>();

  records.forEach((record) => {
    const recAny = record as unknown as Record<string, unknown>;
    const rawLayout = (recAny.murid_table_layout ?? recAny.tableLayout) as
      | Partial<MuridTableLayoutConfig>
      | undefined;
    if (rawLayout?.columns?.length) {
      layoutMap.set(record.id, normalizeMuridTableLayout(rawLayout));
    }
  });

  return layoutMap;
}

export type { MuridByClassMap };