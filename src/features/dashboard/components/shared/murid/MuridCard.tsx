// src/features/dashboard/components/shared/murid/MuridCard.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from '../kelas/KelasCard';
import {
  loadKelasFromStorage,
  saveKelasToStorage,
} from '../kelas/kelasStorage';
import {
  MuridTable,
  buildMuridDraft,
  type MuridDraftFields,
  type MuridStatusKey,
  type MuridStudentItem,
} from './MuridTable';

export type { MuridStatusKey, MuridStudentItem, KelasCardTheme as MuridCardTheme };

export interface MuridClassCardData {
  id: string;
  namaKelas: string;
  subjek: string;
  muridList: readonly MuridStudentItem[];
  theme?: KelasCardTheme | undefined;
}

export interface MuridCardProps {
  className?: string | undefined;
  kelasMurid: MuridClassCardData;
  colorIndex?: number | undefined;
  defaultExpanded?: boolean | undefined;
  isSyncing?: boolean | undefined;
  onSelectMurid?:
    | ((student: MuridStudentItem, kelasMurid: MuridClassCardData) => void)
    | undefined;
  onUpdateMurid?:
    | ((
        updatedStudent: MuridStudentItem,
        kelasMurid: MuridClassCardData,
      ) => void | Promise<void>)
    | undefined;
  onAddMurid?:
    | ((
        newStudent: MuridStudentItem,
        kelasMurid: MuridClassCardData,
      ) => void | Promise<void>)
    | undefined;
  onDeleteMurid?:
    | ((
        student: MuridStudentItem,
        kelasMurid: MuridClassCardData,
      ) => void | Promise<void>)
    | undefined;
}

const KELAS_UPDATED_EVENT = 'erph:kelas:updated';

interface MuridListToggleIconProps {
  label: string;
  expanded: boolean;
  onToggle: () => void;
}

function MuridListToggleIcon({
  label,
  expanded,
  onToggle,
}: MuridListToggleIconProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      aria-pressed={expanded}
      aria-label={label}
      title={expanded ? 'Tutup Senarai' : 'Buka Senarai'}
      className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
        expanded
          ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
      }`}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className={`h-4 w-4 transition-transform ${
          expanded ? 'rotate-180' : 'rotate-0'
        }`}
      >
        <path
          d="M5 7.5L10 12.5L15 7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function PencilIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path
        d="M13.858 3.142a2 2 0 1 1 2.828 2.828L6.75 15.907 3 17l1.093-3.75L13.858 3.142Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckSaveIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path
        d="M4.5 10.5L8.2 14.2L15.5 6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function persistStudentChangeToStorage(
  kelasId: string,
  student: MuridStudentItem,
  mode: 'update' | 'add' | 'delete',
): void {
  const existing = loadKelasFromStorage([]);
  const next = existing.map((kelas) => {
    if (kelas.id !== kelasId) {
      return kelas;
    }
    const currentList = kelas.muridList ?? [];

    if (mode === 'delete') {
      return {
        ...kelas,
        muridList: currentList.filter((entry) => entry.id !== student.id),
      };
    }

    const existsInList = currentList.some((entry) => entry.id === student.id);

    if (mode === 'add' && !existsInList) {
      return {
        ...kelas,
        muridList: [...currentList, student],
      };
    }

    return {
      ...kelas,
      muridList: currentList.map((entry) => {
        if (entry.id !== student.id) {
          return entry;
        }
        return {
          ...entry,
          nama: student.nama,
          ...(student.markah !== undefined ? { markah: student.markah } : {}),
          tahapPenguasaan: student.tahapPenguasaan,
          ...(student.noKadPengenalanOrId !== undefined
            ? { noKadPengenalanOrId: student.noKadPengenalanOrId }
            : {}),
          ...(student.catatan !== undefined ? { catatan: student.catatan } : {}),
          ...(student.status !== undefined ? { status: student.status } : {}),
        };
      }),
    };
  });
  saveKelasToStorage(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(KELAS_UPDATED_EVENT));
  }
}

export function MuridCard({
  className = '',
  kelasMurid,
  colorIndex = 0,
  defaultExpanded = false,
  isSyncing = false,
  onUpdateMurid,
  onAddMurid,
  onDeleteMurid,
}: MuridCardProps) {
  const [showList, setShowList] = useState<boolean>(defaultExpanded);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [localStudents, setLocalStudents] = useState<readonly MuridStudentItem[]>(
    kelasMurid.muridList,
  );
  const [pendingRows, setPendingRows] = useState<MuridStudentItem[]>([]);
  const [draftsByStudentId, setDraftsByStudentId] = useState<
    Record<string, MuridDraftFields>
  >({});

  useEffect(() => {
    setLocalStudents(kelasMurid.muridList);
  }, [kelasMurid.muridList]);

  const fallbackTheme =
    KELAS_CARD_THEMES[
      Math.abs(colorIndex) % KELAS_CARD_THEMES.length
    ] ?? KELAS_CARD_THEMES[0]!;
  const activeTheme = kelasMurid.theme ?? fallbackTheme;

  const displayedStudents = useMemo<readonly MuridStudentItem[]>(
    () => (isEditing ? [...localStudents, ...pendingRows] : localStudents),
    [isEditing, localStudents, pendingRows],
  );

  const totalMurid = displayedStudents.length;

  const ensureDraftsInitialized = (): Record<string, MuridDraftFields> => {
    const nextDrafts: Record<string, MuridDraftFields> = { ...draftsByStudentId };
    for (const student of [...localStudents, ...pendingRows]) {
      if (!nextDrafts[student.id]) {
        nextDrafts[student.id] = buildMuridDraft(student);
      }
    }
    return nextDrafts;
  };

  const handleOpenEdit = (): void => {
    setDraftsByStudentId(ensureDraftsInitialized());
    setShowList(true);
    setIsEditing(true);
  };

  const handleAddRow = (): void => {
    const nextNumber = localStudents.length + pendingRows.length + 1;
    const newRow: MuridStudentItem = {
      id: `murid-${kelasMurid.id}-${Date.now()}-${nextNumber}`,
      nama: `Murid ${nextNumber}`,
    };
    const nextPending = [...pendingRows, newRow];
    setPendingRows(nextPending);
    setDraftsByStudentId({
      ...ensureDraftsInitialized(),
      [newRow.id]: buildMuridDraft(newRow),
    });
    setShowList(true);
    setIsEditing(true);
  };

  const handleDeleteRow = async (student: MuridStudentItem): Promise<void> => {
    const isPendingRow = pendingRows.some((item) => item.id === student.id);
    if (isPendingRow) {
      setPendingRows((prev) => prev.filter((item) => item.id !== student.id));
      setDraftsByStudentId((prev) => {
        const next = { ...prev };
        delete next[student.id];
        return next;
      });
      return;
    }

    setLocalStudents((prev) => prev.filter((item) => item.id !== student.id));

    if (onDeleteMurid) {
      await onDeleteMurid(student, kelasMurid);
    } else {
      persistStudentChangeToStorage(kelasMurid.id, student, 'delete');
    }

    setDraftsByStudentId((prev) => {
      const next = { ...prev };
      delete next[student.id];
      return next;
    });
  };

  const handleChangeDraftField = (
    studentId: string,
    field: keyof MuridDraftFields,
    value: string,
  ): void => {
    setDraftsByStudentId((prev) => {
      const existingStudent = [...localStudents, ...pendingRows].find(
        (item) => item.id === studentId,
      );
      const currentDraft =
        prev[studentId] ??
        (existingStudent
          ? buildMuridDraft(existingStudent)
          : {
              nama: '',
              markah: '',
              noKadPengenalanOrId: '',
              tahapPenguasaan: '',
              catatan: '',
            });

      return {
        ...prev,
        [studentId]: {
          ...currentDraft,
          [field]: value,
        },
      };
    });
  };

  const handleSaveEdit = async (): Promise<void> => {
    if (isSaving) return;
    setIsSaving(true);

    try {
      const existingIds = new Set(localStudents.map((item) => item.id));
      const blankExistingRows: MuridStudentItem[] = [];
      const rowsToSave: Array<{
        student: MuridStudentItem;
        isNewRow: boolean;
      }> = [];

      for (const row of displayedStudents) {
        const draft = draftsByStudentId[row.id] ?? buildMuridDraft(row);
        const trimmedNama = draft.nama.trim();
        const isNewRow = !existingIds.has(row.id);

        if (!trimmedNama) {
          if (!isNewRow) {
            blankExistingRows.push(row);
          }
          continue;
        }

        const trimmedMarkah = draft.markah.trim();
        const parsedMarkah =
          trimmedMarkah === ''
            ? undefined
            : Number.isFinite(Number(trimmedMarkah))
              ? Number(trimmedMarkah)
              : trimmedMarkah;
        const trimmedId = draft.noKadPengenalanOrId.trim();
        const trimmedTp = draft.tahapPenguasaan.trim();
        const trimmedCatatan = draft.catatan.trim();

        const normalizedStudent: MuridStudentItem = {
          ...row,
          nama: trimmedNama,
          markah: parsedMarkah,
          noKadPengenalanOrId: trimmedId || undefined,
          tahapPenguasaan: trimmedTp || undefined,
          catatan: trimmedCatatan || undefined,
        };

        rowsToSave.push({ student: normalizedStudent, isNewRow });
      }

      if (blankExistingRows.length > 0) {
        await Promise.all(
          blankExistingRows.map((blankRow) => handleDeleteRow(blankRow)),
        );
      }

      await Promise.all(
        rowsToSave.map(async ({ student, isNewRow }) => {
          if (isNewRow) {
            if (onAddMurid) {
              await onAddMurid(student, kelasMurid);
            } else {
              persistStudentChangeToStorage(kelasMurid.id, student, 'add');
            }
          } else if (onUpdateMurid) {
            await onUpdateMurid(student, kelasMurid);
          } else {
            persistStudentChangeToStorage(kelasMurid.id, student, 'update');
          }
        }),
      );

      setPendingRows([]);
      setIsEditing(false);
      setDraftsByStudentId({});
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <article
      aria-label={`Senarai Murid ${kelasMurid.namaKelas}`}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeTheme.surfaceHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 rounded-none border border-slate-300/90 p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:rounded-[var(--neu-border-radius-md)] sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="min-w-0 space-y-4">
        <div className="flex min-w-0 items-center justify-between gap-3 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 min-w-0 truncate text-lg font-medium text-slate-900">
            {kelasMurid.namaKelas}
          </h3>

          <span
            className={`shrink-0 rounded-md border px-3 py-1 text-xs font-medium sm:text-sm ${activeTheme.badgeClass}`}
          >
            {kelasMurid.subjek}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5">
            <p className="m-0 text-xs font-medium text-slate-800 sm:text-sm">
              Jumlah Murid:{' '}
              <span className="font-semibold text-slate-900">
                {totalMurid} orang
              </span>
            </p>

            <button
              type="button"
              disabled={isSaving || isSyncing}
              onClick={() => {
                if (isEditing) {
                  void handleSaveEdit();
                } else {
                  handleOpenEdit();
                }
              }}
              aria-label={
                isEditing
                  ? `Simpan senarai murid ${kelasMurid.namaKelas}`
                  : `Edit senarai murid ${kelasMurid.namaKelas}`
              }
              title={isEditing ? 'Simpan' : 'Edit'}
              className={`inline-flex h-6 w-6 items-center justify-center rounded-md border transition focus:outline-none disabled:opacity-50 ${
                isEditing
                  ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isEditing ? <CheckSaveIcon /> : <PencilIcon />}
            </button>

            {(isSaving || isSyncing) && (
              <span className="text-[11px] text-slate-500">Menyimpan...</span>
            )}
          </div>

          <MuridListToggleIcon
            label={`Togol Senarai Murid ${kelasMurid.namaKelas}`}
            expanded={showList}
            onToggle={() => setShowList((prev) => !prev)}
          />
        </div>

        {showList && (
          <MuridTable
            students={displayedStudents}
            kelasLabel={kelasMurid.namaKelas}
            headerBgColor={activeTheme.headerHex}
            isEditing={isEditing}
            draftsByStudentId={draftsByStudentId}
            onChangeDraftField={handleChangeDraftField}
            onAddRow={handleAddRow}
            onDeleteMurid={(student) => {
              void handleDeleteRow(student);
            }}
          />
        )}
      </div>
    </article>
  );
}

export default MuridCard;