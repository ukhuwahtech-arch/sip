// src/features/dashboard/components/shared/jadual/JadualMainContainer.tsx
'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  JADUAL_RPM_SYNC_EVENT,
  fetchJadualOverviewList,
  type JadualClassOverviewView,
} from '@/lib/supabase/jadualRepository';
import {
  deleteUserKelas,
  fetchUserKelasList,
  updateUserKelas,
  type KelasRecordView,
} from '@/lib/supabase/kelasRepository';
import {
  deleteClassRptEntries,
  syncClassRptEntriesOnCreate,
  syncClassRptEntriesOnUpdate,
} from '@/lib/supabase/rptSync';
import {
  type JadualSubjekSlot,
  type JadualSubjekSlotTheme,
} from '../kelas/JadualSubjek';
import {
  KelasCard,
  type KelasCardData,
  type KelasMuridEntry,
  type KelasRpmEntry,
} from '../kelas/KelasCard';
import { CreateClassCard } from '../kelas/CreateClassCard';

export interface JadualMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
  userId?: string | null | undefined;
}

const EMPTY_KELAS_LIST: readonly KelasCardData[] = [];
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';
const MAX_AUTO_MURID_COUNT = 200;

type MuridByClassMap = Map<string, KelasMuridEntry[]>;

interface TeacherClassInsertRow {
  teacher_id: string;
  class_name: string;
  singkatan: string;
  cohort_label: string;
  subject: string;
  school_level: string;
  academic_year: number;
  color_hex: string;
}

interface KelasJadualInsertRow {
  kelas_id: string;
  user_id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan: string | null;
  sort_order: number;
}

interface MuridInsertRow {
  kelas_id: string;
  user_id: string;
  nama: string;
  markah: number | null;
  tahap_penguasaan: string;
  catatan: string;
  sort_order: number;
}

interface MuridDbRow {
  id: string;
  kelas_id: string;
  user_id: string;
  nama: string;
  markah: number | string | null;
  tahap_penguasaan: string | null;
  sort_order: number;
}

interface DbError {
  message: string;
}

interface ClassInsertQuery {
  insert(values: TeacherClassInsertRow): {
    select(columns: 'id'): {
      single(): Promise<{
        data: { id?: string } | null;
        error: DbError | null;
      }>;
    };
  };
}

interface JadualInsertQuery {
  insert(values: KelasJadualInsertRow[]): Promise<{
    error: DbError | null;
  }>;
}

interface MuridSelectFilter {
  eq(
    column: 'user_id',
    value: string,
  ): {
    order(
      column: 'sort_order',
      options: { ascending: boolean },
    ): {
      order(
        column: 'nama',
        options: { ascending: boolean },
      ): Promise<{
        data: MuridDbRow[] | null;
        error: DbError | null;
      }>;
    };
  };
}

interface MuridQueryBuilder {
  select(
    columns: 'id, kelas_id, user_id, nama, markah, tahap_penguasaan, sort_order',
  ): {
    in(column: 'kelas_id', values: readonly string[]): MuridSelectFilter;
    eq(column: 'kelas_id', value: string): MuridSelectFilter;
  };
  insert(values: MuridInsertRow[]): Promise<{
    error: DbError | null;
  }>;
}

interface JadualDbClient {
  from(table: 'teacher_classes'): ClassInsertQuery;
  from(table: 'kelas_jadual'): JadualInsertQuery;
  from(table: 'murid'): MuridQueryBuilder;
}

type MergedSlotWithMeta = JadualSubjekSlot & {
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

function normalizeHexColor(rawHex: unknown): string | undefined {
  if (typeof rawHex !== 'string') {
    return undefined;
  }
  const trimmed = rawHex.trim();
  if (!trimmed) {
    return undefined;
  }
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  if (/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(withHash)) {
    return withHash;
  }
  return undefined;
}

function parseNumericMarkah(
  raw: number | string | null | undefined,
): number | undefined {
  if (raw === null || raw === undefined || raw === '') {
    return undefined;
  }
  const num = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(num) ? num : undefined;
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

function parsePositiveStudentCount(raw: unknown): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return Math.min(MAX_AUTO_MURID_COUNT, Math.max(0, Math.floor(raw)));
  }
  if (typeof raw === 'string') {
    const match = raw.trim().match(/\d+/);
    if (!match) {
      return 0;
    }
    const parsed = Number.parseInt(match[0], 10);
    if (!Number.isFinite(parsed)) {
      return 0;
    }
    return Math.min(MAX_AUTO_MURID_COUNT, Math.max(0, parsed));
  }
  return 0;
}

function resolveTargetMuridCount(newKelas: KelasCardData): number {
  const rec = newKelas as unknown as Record<string, unknown>;
  const countCandidates = [
    rec.jumlahMurid,
    rec.jumlah_murid,
    rec.muridCount,
    rec.murid_count,
    rec.studentCount,
    rec.student_count,
  ];

  for (const candidate of countCandidates) {
    const parsed = parsePositiveStudentCount(candidate);
    if (parsed > 0) {
      return parsed;
    }
  }

  return Array.isArray(newKelas.muridList) ? newKelas.muridList.length : 0;
}

async function fetchMuridByClassIds(
  db: JadualDbClient,
  userId: string,
  classIds: readonly string[],
): Promise<MuridByClassMap> {
  const muridMap: MuridByClassMap = new Map();
  if (classIds.length === 0) {
    return muridMap;
  }

  const { data, error } = await db
    .from('murid')
    .select('id, kelas_id, user_id, nama, markah, tahap_penguasaan, sort_order')
    .in('kelas_id', classIds)
    .eq('user_id', userId)
    .order('sort_order', { ascending: true })
    .order('nama', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  for (const row of data ?? []) {
    const list = muridMap.get(row.kelas_id) ?? [];
    const numericMarkah = parseNumericMarkah(row.markah);
    const entry: KelasMuridEntry = {
      id: row.id,
      nama: row.nama,
      ...(numericMarkah !== undefined ? { markah: numericMarkah } : {}),
      ...(row.tahap_penguasaan ? { tahapPenguasaan: row.tahap_penguasaan } : {}),
    };
    list.push(entry);
    muridMap.set(row.kelas_id, list);
  }

  return muridMap;
}

async function syncAutoGeneratedMuridOnCreate(params: {
  db: JadualDbClient;
  kelasId: string;
  userId: string;
  count: number;
}): Promise<void> {
  const { db, kelasId, userId, count } = params;
  if (count <= 0) {
    return;
  }

  const { data: existingRows, error: fetchError } = await db
    .from('murid')
    .select('id, kelas_id, user_id, nama, markah, tahap_penguasaan, sort_order')
    .eq('kelas_id', kelasId)
    .eq('user_id', userId)
    .order('sort_order', { ascending: true })
    .order('nama', { ascending: true });

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  const existingNames = new Set<string>();
  const existingOrders = new Set<number>();

  for (const row of existingRows ?? []) {
    if (typeof row.nama === 'string' && row.nama.trim()) {
      existingNames.add(row.nama.trim().toLowerCase());
    }
    if (typeof row.sort_order === 'number') {
      existingOrders.add(row.sort_order);
    }
  }

  const rowsToInsert: MuridInsertRow[] = [];
  for (let i = 1; i <= count; i += 1) {
    const defaultName = `Murid ${String(i)}`;
    const sortOrder = i - 1;

    if (
      existingNames.has(defaultName.toLowerCase()) ||
      existingOrders.has(sortOrder)
    ) {
      continue;
    }

    existingNames.add(defaultName.toLowerCase());
    existingOrders.add(sortOrder);

    rowsToInsert.push({
      kelas_id: kelasId,
      user_id: userId,
      nama: defaultName,
      markah: null,
      tahap_penguasaan: '',
      catatan: '',
      sort_order: sortOrder,
    });
  }

  if (rowsToInsert.length === 0) {
    return;
  }

  const { error: insertError } = await db.from('murid').insert(rowsToInsert);
  if (insertError) {
    throw new Error(insertError.message);
  }
}

function mergeAllClassesIntoSingleCard(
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

function mapOverviewToCardData(
  overview: JadualClassOverviewView,
  themeByClassId: ReadonlyMap<string, KelasCardData['theme']>,
  singkatanByClassId: ReadonlyMap<string, string>,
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

  const dbMuridList = muridByClassId.get(overview.id);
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
  };
}

function buildThemeLookup(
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

function buildSingkatanLookup(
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

async function persistNewKelasInJadualToSupabase(
  activeUserId: string,
  newKelas: KelasCardData,
): Promise<string> {
  const db = getSupabaseBrowserClient() as unknown as JadualDbClient;
  const cohortLabel = String(newKelas.tahun).trim() || 'Tahun 1';
  const colorHex = normalizeHexColor(newKelas.theme?.headerHex) ?? '#22c55e';
  const rec = newKelas as unknown as Record<string, unknown>;
  const singkatanVal =
    typeof rec.singkatan === 'string' && rec.singkatan.trim()
      ? rec.singkatan.trim()
      : newKelas.namaKelas.trim();

  const classPayload: TeacherClassInsertRow = {
    teacher_id: activeUserId,
    class_name: newKelas.namaKelas.trim(),
    singkatan: singkatanVal,
    cohort_label: cohortLabel,
    subject: newKelas.subjek.trim(),
    school_level: 'sekolah-rendah',
    academic_year: new Date().getFullYear(),
    color_hex: colorHex,
  };

  const { data: insertedClass, error: classError } = await db
    .from('teacher_classes')
    .insert(classPayload)
    .select('id')
    .single();

  if (classError || !insertedClass?.id) {
    throw new Error(classError?.message ?? 'Gagal menyimpan kelas baharu.');
  }

  const persistedClassId = insertedClass.id;

  if (newKelas.jadual && newKelas.jadual.length > 0) {
    const slotRows: KelasJadualInsertRow[] = newKelas.jadual.map((slot, idx) => ({
      kelas_id: persistedClassId,
      user_id: activeUserId,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek || newKelas.subjek.trim(),
      catatan: slot.catatan ?? singkatanVal,
      sort_order: idx,
    }));

    const { error: slotError } = await db
      .from('kelas_jadual')
      .insert(slotRows);

    if (slotError) {
      throw new Error(slotError.message);
    }
  }

  const targetMuridCount = resolveTargetMuridCount(newKelas);
  await syncAutoGeneratedMuridOnCreate({
    db,
    kelasId: persistedClassId,
    userId: activeUserId,
    count: targetMuridCount,
  });

  await syncClassRptEntriesOnCreate({
    classId: persistedClassId,
    teacherId: activeUserId,
    tahun: cohortLabel,
    subjek: newKelas.subjek.trim(),
  });

  return persistedClassId;
}

export function JadualMainContainer({
  className = '',
  kelasList,
  userId,
}: JadualMainContainerProps) {
  const [fetchedKelasList, setFetchedKelasList] = useState<KelasCardData[]>([]);
  const [isCreateKelasOpen, setIsCreateKelasOpen] = useState<boolean>(false);
  const [isSavingKelas, setIsSavingKelas] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const syncJadualData = useCallback(async (): Promise<KelasCardData[]> => {
    if (kelasList !== undefined) {
      return [];
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      let currentUserId = userId ?? null;

      if (!currentUserId) {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase.auth.getUser();
        if (!error) {
          currentUserId = data.user?.id ?? null;
        }
      }

      if (!currentUserId) {
        setFetchedKelasList([]);
        return [];
      }

      const [overviews, kelasRecords] = await Promise.all([
        fetchJadualOverviewList({ userId: currentUserId }),
        fetchUserKelasList(currentUserId).catch(() => []),
      ]);

      const classIds = Array.from(
        new Set([
          ...overviews.map((o) => o.id),
          ...kelasRecords.map((r) => r.id),
        ]),
      ).filter(Boolean);

      const db = getSupabaseBrowserClient() as unknown as JadualDbClient;
      const muridByClassId = await fetchMuridByClassIds(
        db,
        currentUserId,
        classIds,
      );

      const themeByClass = buildThemeLookup(kelasRecords);
      const singkatanByClass = buildSingkatanLookup(kelasRecords);
      const mapped = overviews.map((overview) =>
        mapOverviewToCardData(
          overview,
          themeByClass,
          singkatanByClass,
          muridByClassId,
        ),
      );

      setFetchedKelasList(mapped);
      return mapped;
    } catch (err) {
      setFetchedKelasList([]);
      setErrorMessage(
        err instanceof Error ? err.message : 'Gagal memuatkan jadual dan RPM.',
      );
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [kelasList, userId]);

  useEffect(() => {
    if (kelasList !== undefined) {
      return;
    }

    let active = true;

    const triggerSync = () => {
      if (active) {
        void syncJadualData();
      }
    };

    triggerSync();

    window.addEventListener(JADUAL_RPM_SYNC_EVENT, triggerSync);
    window.addEventListener(KELAS_UPDATED_EVENT, triggerSync);

    return () => {
      active = false;
      window.removeEventListener(JADUAL_RPM_SYNC_EVENT, triggerSync);
      window.removeEventListener(KELAS_UPDATED_EVENT, triggerSync);
    };
  }, [kelasList, syncJadualData]);

  const effectiveKelasList = useMemo<readonly KelasCardData[]>(() => {
    if (kelasList !== undefined) {
      return kelasList;
    }
    return fetchedKelasList.length > 0 ? fetchedKelasList : EMPTY_KELAS_LIST;
  }, [fetchedKelasList, kelasList]);

  const [selectedKelasId, setSelectedKelasId] = useState<string | null>(
    effectiveKelasList[0]?.id ?? null,
  );

  useEffect(() => {
    if (effectiveKelasList.length === 0) {
      setSelectedKelasId(null);
      return;
    }
    const exists = effectiveKelasList.some(
      (item) => item.id === selectedKelasId,
    );
    if (!exists) {
      setSelectedKelasId(effectiveKelasList[0]?.id ?? null);
    }
  }, [effectiveKelasList, selectedKelasId]);

  const selectedKelas = useMemo(() => {
    if (!selectedKelasId) {
      return null;
    }
    return (
      effectiveKelasList.find((item) => item.id === selectedKelasId) ?? null
    );
  }, [effectiveKelasList, selectedKelasId]);

  const mergedKelasCard = useMemo(
    () => mergeAllClassesIntoSingleCard(effectiveKelasList, selectedKelas),
    [effectiveKelasList, selectedKelas],
  );

  const selectedIndex = useMemo(() => {
    if (!selectedKelasId) {
      return 0;
    }
    const idx = effectiveKelasList.findIndex(
      (item) => item.id === selectedKelasId,
    );
    return idx >= 0 ? idx : 0;
  }, [effectiveKelasList, selectedKelasId]);

  const handleCreateKelas = useCallback(
    (newKelas: KelasCardData): void => {
      setIsSavingKelas(true);
      setErrorMessage(null);

      void (async () => {
        try {
          let activeUserId = userId ?? null;
          if (!activeUserId) {
            const supabase = getSupabaseBrowserClient();
            const { data } = await supabase.auth.getUser();
            activeUserId = data.user?.id ?? null;
          }

          if (!activeUserId) {
            setErrorMessage(
              'Sesi pengguna tidak ditemui. Sila log masuk untuk menyimpan kelas.',
            );
            return;
          }

          const persistedId = await persistNewKelasInJadualToSupabase(
            activeUserId,
            newKelas,
          );
          const syncedList = await syncJadualData();
          const createdFromDb = syncedList.find((c) => c.id === persistedId);
          setSelectedKelasId(createdFromDb?.id ?? persistedId);
          setIsCreateKelasOpen(false);
        } catch (err) {
          setErrorMessage(
            err instanceof Error
              ? err.message
              : 'Gagal menyimpan kelas baharu ke pangkalan data.',
          );
        } finally {
          setIsSavingKelas(false);
        }
      })();
    },
    [syncJadualData, userId],
  );

  const handleEditKelas = useCallback(
    (updatedKelas: KelasCardData): void => {
      setErrorMessage(null);

      const previousKelas =
        fetchedKelasList.find((item) => item.id === updatedKelas.id) ?? null;

      void (async () => {
        try {
          let activeUserId = userId ?? null;
          if (!activeUserId) {
            const supabase = getSupabaseBrowserClient();
            const { data } = await supabase.auth.getUser();
            activeUserId = data.user?.id ?? null;
          }

          if (!activeUserId) {
            setErrorMessage(
              'Sesi pengguna tidak ditemui. Sila log masuk untuk mengemas kini kelas.',
            );
            return;
          }

          const rec = updatedKelas as unknown as Record<string, unknown>;
          const singkatanVal =
            typeof rec.singkatan === 'string' && rec.singkatan.trim()
              ? rec.singkatan.trim()
              : undefined;

          const saved = await updateUserKelas({
            kelasId: updatedKelas.id,
            userId: activeUserId,
            namaKelas: updatedKelas.namaKelas,
            ...(singkatanVal ? { singkatan: singkatanVal } : {}),
            tahun: updatedKelas.tahun,
            subjek: updatedKelas.subjek,
            ...(updatedKelas.muridList?.[0]?.tahapPenguasaan !== undefined
              ? { kumpulan: updatedKelas.muridList[0].tahapPenguasaan }
              : {}),
            ...(updatedKelas.jadual !== undefined
              ? {
                  jadual: updatedKelas.jadual.map((slot) => ({
                    ...(slot.id !== undefined ? { id: slot.id } : {}),
                    hari: slot.hari,
                    masa: slot.masa,
                    subjek: slot.subjek,
                    ...(slot.catatan !== undefined
                      ? { catatan: slot.catatan }
                      : {}),
                  })),
                }
              : {}),
            ...(updatedKelas.muridList !== undefined
              ? {
                  muridList: updatedKelas.muridList.map((student) => ({
                    ...(student.id !== undefined ? { id: student.id } : {}),
                    nama: student.nama,
                    ...(student.markah !== undefined
                      ? { markah: student.markah }
                      : {}),
                    ...(student.tahapPenguasaan !== undefined
                      ? { tahapPenguasaan: student.tahapPenguasaan }
                      : {}),
                  })),
                }
              : {}),
            ...(updatedKelas.theme !== undefined
              ? { theme: updatedKelas.theme }
              : {}),
          });

          const tahunChanged =
            previousKelas !== null &&
            String(previousKelas.tahun).trim() !==
              String(updatedKelas.tahun).trim();
          const subjekChanged =
            previousKelas !== null &&
            previousKelas.subjek.trim().toLowerCase() !==
              updatedKelas.subjek.trim().toLowerCase();

          if (tahunChanged || subjekChanged) {
            await syncClassRptEntriesOnUpdate({
              classId: saved.id,
              teacherId: activeUserId,
              tahun: saved.tahun,
              subjek: saved.subjek,
            });
          }

          await syncJadualData();
        } catch (err) {
          setErrorMessage(
            err instanceof Error
              ? err.message
              : 'Gagal mengemas kini kelas di pangkalan data.',
          );
        }
      })();
    },
    [fetchedKelasList, syncJadualData, userId],
  );

  const handleDeleteKelas = useCallback(
    (kelasId: string): void => {
      setErrorMessage(null);

      void (async () => {
        try {
          await deleteClassRptEntries(kelasId);
          await deleteUserKelas(kelasId);
          if (selectedKelasId === kelasId) {
            setSelectedKelasId(null);
          }
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event(KELAS_UPDATED_EVENT));
          }
          await syncJadualData();
        } catch (err) {
          setErrorMessage(
            err instanceof Error
              ? err.message
              : 'Gagal memadam kelas dari pangkalan data.',
          );
        }
      })();
    },
    [selectedKelasId, syncJadualData],
  );

  return (
    <section
      aria-label="Jadual Mengajar"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card !ml-0 !mr-0 w-full overflow-x-auto !px-0 font-normal ${className}`.trim()}
    >
      <div className="mb-4 flex items-center justify-between gap-3 px-[1.5rem]">
        <h2 className="m-0 font-normal">Jadual Mengajar</h2>

        <button
          type="button"
          disabled={isSavingKelas}
          onClick={() => setIsCreateKelasOpen((prev) => !prev)}
          aria-expanded={isCreateKelasOpen}
          style={{
            borderRadius: 'var(--neu-border-radius-sm)',
            fontFamily: 'var(--neu-font-family)',
          }}
          className="neu-button neu-button-primary !h-auto !min-h-0 w-auto min-w-[5.25rem] whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.65em] !py-[0.42em] text-xs font-normal leading-none disabled:opacity-50 sm:min-w-0 sm:!px-[1.25em] sm:!py-[0.6em] sm:text-sm"
        >
          {isSavingKelas
            ? 'Menyimpan...'
            : isCreateKelasOpen
              ? 'Tutup'
              : '+ Kelas'}
        </button>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-4 px-[1.5rem] font-normal text-rose-700"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="min-w-full space-y-6 px-[1.5rem]">
        {isCreateKelasOpen ? (
          <CreateClassCard
            existingKelas={effectiveKelasList}
            onCreateKelas={handleCreateKelas}
            onCancel={() => setIsCreateKelasOpen(false)}
          />
        ) : null}

        {isLoading &&
        kelasList === undefined &&
        fetchedKelasList.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Memuatkan jadual...
          </div>
        ) : mergedKelasCard ? (
          <KelasCard
            kelas={mergedKelasCard}
            siblingKelas={effectiveKelasList}
            colorIndex={selectedIndex}
            onEditKelas={handleEditKelas}
            onDeleteKelas={handleDeleteKelas}
          />
        ) : null}
      </div>
    </section>
  );
}

export default JadualMainContainer;