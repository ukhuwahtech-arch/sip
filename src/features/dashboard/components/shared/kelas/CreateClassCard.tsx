// src/features/dashboard/components/shared/kelas/CreateClassCard.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { type KelasCardData, type KelasMuridEntry } from './KelasCard';
import { type JADUAL_HARI_LIST } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  canAddPeriodToDayWithoutSplitting,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface CreateClassCardProps {
  className?: string | undefined;
  existingKelas?: readonly KelasCardData[] | undefined;
  onCreateKelas: (newKelas: KelasCardData) => void;
  onCancel?: (() => void) | undefined;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  { value: 'Bahasa Melayu', label: 'B. Melayu' },
  { value: 'Bahasa Inggeris', label: 'B. Inggeris' },
  { value: 'Matematik', label: 'Matematik' },
  { value: 'Sejarah', label: 'Sejarah' },
  { value: 'Sains', label: 'Sains' },
] as const;

const FOOTER_MATCHED_BASE_BUTTON =
  'inline-flex items-center justify-center !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] !text-xs font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em] sm:!text-sm';

function DropdownChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="currentColor"
      className="pointer-events-none h-2.5 w-2.5 shrink-0 text-slate-600 sm:h-3 sm:w-3"
    >
      <path d="M2.25 4.25L6 8.5L9.75 4.25H2.25Z" />
    </svg>
  );
}

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

function buildSuggestedSingkatan(tahun: string, namaKelas: string): string {
  const yearDigit = tahun.match(/\d+/)?.[0] ?? '';
  const words = namaKelas
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z0-9]/g, ''))
    .filter(Boolean);

  if (words.length === 0) {
    return yearDigit;
  }

  const classCode =
    words.length === 1
      ? (words[0]?.charAt(0).toUpperCase() ?? '')
      : words
          .map((w) => w.charAt(0).toUpperCase())
          .join('')
          .slice(0, 3);

  return `${yearDigit}${classCode}`;
}

export function CreateClassCard({
  className = '',
  existingKelas = [],
  onCreateKelas,
  onCancel,
}: CreateClassCardProps) {
  const [tahun, setTahun] = useState<string>('');
  const [namaKelas, setNamaKelas] = useState<string>('');
  const [singkatan, setSingkatan] = useState<string>('');
  const [isSingkatanManual, setIsSingkatanManual] = useState<boolean>(false);
  const [subjek, setSubjek] = useState<string>('');
  const [jumlahMurid, setJumlahMurid] = useState<string>('');
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(
    DEFAULT_GREEN_COLOR_INDEX,
  );
  const [customHex, setCustomHex] = useState<string>('#22c55e');
  const [isCustomColor, setIsCustomColor] = useState<boolean>(false);
  const [hasPickedColor, setHasPickedColor] = useState<boolean>(false);
  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    {},
  );
  const [formError, setFormError] = useState<string>('');

  const occupiedSlotsByKey = useMemo(
    () => buildOccupiedSlotMap(existingKelas),
    [existingKelas],
  );

  const toneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const subjectBadgeCode = useMemo(
    () => getSubjectCode(subjek),
    [subjek],
  );

  const handleTahunChange = (nextTahun: string): void => {
    setTahun(nextTahun);
    if (!isSingkatanManual) {
      setSingkatan(buildSuggestedSingkatan(nextTahun, namaKelas));
    }
    if (formError) setFormError('');
  };

  const handleNamaKelasChange = (nextNamaKelas: string): void => {
    setNamaKelas(nextNamaKelas);
    if (!isSingkatanManual) {
      setSingkatan(buildSuggestedSingkatan(tahun, nextNamaKelas));
    }
    if (formError) setFormError('');
  };

  const handleSingkatanChange = (nextSingkatan: string): void => {
    setSingkatan(nextSingkatan);
    setIsSingkatanManual(nextSingkatan.trim().length > 0);
    if (formError) setFormError('');
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const occupiedSlot = occupiedSlotsByKey[key];
    if (occupiedSlot) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${occupiedSlot.namaKelas}. Sila pilih waktu lain pada hari yang sama.`,
      );
      return;
    }

    const periodIndex = CREATE_CLASS_PERIOD_SLOTS.findIndex(
      (slot) => slot.id === periodId,
    );
    const isCurrentlySelected = Boolean(selectedPeriods[key]);

    if (
      !isCurrentlySelected &&
      periodIndex !== -1 &&
      !canAddPeriodToDayWithoutSplitting(
        hari,
        periodIndex,
        selectedPeriods,
        occupiedSlotsByKey,
      )
    ) {
      setFormError(
        `Kelas ini tidak boleh ada 2 slot berasingan pada hari ${hari}. Cantumkan slot bersebelahan atau ubah slot sedia ada.`,
      );
      return;
    }

    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const resetForm = (): void => {
    setTahun('');
    setNamaKelas('');
    setSingkatan('');
    setIsSingkatanManual(false);
    setSubjek('');
    setJumlahMurid('');
    setSelectedColorIndex(DEFAULT_GREEN_COLOR_INDEX);
    setCustomHex('#22c55e');
    setIsCustomColor(false);
    setHasPickedColor(false);
    setSelectedPeriods({});
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!tahun.trim()) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    const trimmedSingkatan = singkatan.trim();
    if (!trimmedSingkatan) {
      setFormError('Sila isi nama singkatan bagi kelas.');
      return;
    }

    if (!subjek.trim()) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    if (!hasPickedColor) {
      setFormError('Sila pilih Warna kelas pada palet.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    if (!Number.isFinite(parsedCount) || parsedCount < 1) {
      setFormError('Sila isi Jumlah Murid (sekurang-kurangnya 1).');
      return;
    }

    const jadualSlots = buildJadualSlotsFromSelection(
      selectedPeriods,
      subjek,
      trimmedSingkatan,
      occupiedSlotsByKey,
    );
    if (jadualSlots.length === 0) {
      setFormError('Sila pilih sekurang-kurangnya satu slot masa pada jadual.');
      return;
    }

    const studentCount = Math.min(parsedCount, 200);
    const muridList: KelasMuridEntry[] = Array.from(
      { length: studentCount },
      (_, idx) => ({
        id: `murid-${Date.now()}-${idx + 1}`,
        nama: `Murid ${idx + 1}`,
      }),
    );

    const newKelas: KelasCardData & { singkatan: string } = {
      id: `kelas-${Date.now()}`,
      namaKelas: trimmedNamaKelas,
      singkatan: trimmedSingkatan,
      tahun,
      subjek,
      jadual: jadualSlots,
      muridList,
      rpmList: [],
      theme: toneSet.cardTheme,
    };

    setFormError('');
    onCreateKelas(newKelas);
    resetForm();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: toneSet.cardLightHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,0.85fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(4.2rem,0.8fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <div className="relative flex w-full min-w-0 items-center">
            <select
              value={tahun}
              onChange={(e) => handleTahunChange(e.target.value)}
              className="h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white py-0.5 pr-4 pl-1 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:py-1.5 sm:pr-7 sm:pl-2"
            >
              <option value="">Pilih</option>
              {TAHUN_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-1 flex items-center sm:right-2">
              <DropdownChevronIcon />
            </span>
          </div>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => handleNamaKelasChange(e.target.value)}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Singkatan*</span>
          <input
            type="text"
            required
            value={singkatan}
            onChange={(e) => handleSingkatanChange(e.target.value)}
            placeholder="Contoh: 1A"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <div className="relative flex w-full min-w-0 items-center">
            <select
              value={subjek}
              onChange={(e) => {
                setSubjek(e.target.value);
                if (formError) setFormError('');
              }}
              className="h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white py-0.5 pr-4 pl-1 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:py-1.5 sm:pr-7 sm:pl-2"
            >
              <option value="">Pilih</option>
              {SUBJECT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-1 flex items-center sm:right-2">
              <DropdownChevronIcon />
            </span>
          </div>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={toneSet.pickedExactHex}
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            <span className="sm:hidden">Murid*</span>
            <span className="max-sm:hidden">Jumlah Murid*</span>
          </span>
          <input
            type="number"
            min={1}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={toneSet.dayHeaderDarkHex}
        emptyCellLightHex={toneSet.emptyCellLightHex}
        pickedExactHex={toneSet.pickedExactHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        {onCancel ? (
          <button
            type="button"
            onClick={() => {
              resetForm();
              onCancel();
            }}
            className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Batal
          </button>
        ) : null}
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default CreateClassCard;