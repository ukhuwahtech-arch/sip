// src/features/dashboard/components/shared/murid/MuridCard.tsx
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from '../kelas/KelasCard';
import {
  loadKelasFromStorage,
  saveKelasToStorage,
} from '../kelas/kelasStorage';
import {
  DEFAULT_MURID_TABLE_LAYOUT,
  MuridTable,
  buildMuridDraft,
  normalizeMuridTableLayout,
  type MuridDraftFields,
  type MuridStatusKey,
  type MuridStudentItem,
  type MuridTableLayoutConfig,
} from './MuridTable';

export type { MuridStatusKey, MuridStudentItem, KelasCardTheme as MuridCardTheme };

export interface MuridClassCardData {
  id: string;
  namaKelas: string;
  subjek: string;
  muridList: readonly MuridStudentItem[];
  theme?: KelasCardTheme | undefined;
  tableLayout?: MuridTableLayoutConfig | undefined;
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
  onSaveTableLayout?:
    | ((
        layout: MuridTableLayoutConfig,
        kelasMurid: MuridClassCardData,
      ) => void | Promise<void>)
    | undefined;
  onResetTableLayout?:
    | ((
        layout: MuridTableLayoutConfig,
        kelasMurid: MuridClassCardData,
      ) => void | Promise<void>)
    | undefined;
}

const ELLIPSIS_ICON_SRC = '/icons/ellipsis-vertical.svg';
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';
const TABLE_LAYOUT_STORAGE_PREFIX = 'erph:murid:layout:';

function createDefaultLayoutClone(): MuridTableLayoutConfig {
  return normalizeMuridTableLayout({
    columns: DEFAULT_MURID_TABLE_LAYOUT.columns.map((col) => ({ ...col })),
  });
}

function loadCachedLayout(
  kelasId: string,
  propLayout?: MuridTableLayoutConfig,
): MuridTableLayoutConfig {
  if (propLayout?.columns?.length) {
    return normalizeMuridTableLayout(propLayout);
  }
  if (typeof window === 'undefined') {
    return createDefaultLayoutClone();
  }
  try {
    const raw = window.localStorage.getItem(
      `${TABLE_LAYOUT_STORAGE_PREFIX}${kelasId}`,
    );
    if (!raw) {
      return createDefaultLayoutClone();
    }
    return normalizeMuridTableLayout(
      JSON.parse(raw) as Partial<MuridTableLayoutConfig>,
    );
  } catch {
    return createDefaultLayoutClone();
  }
}

function saveCachedLayout(
  kelasId: string,
  layout: MuridTableLayoutConfig,
): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(
      `${TABLE_LAYOUT_STORAGE_PREFIX}${kelasId}`,
      JSON.stringify(layout),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function EllipsisVerticalIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        WebkitMaskImage: `url(${ELLIPSIS_ICON_SRC})`,
        maskImage: `url(${ELLIPSIS_ICON_SRC})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
      className="inline-block h-4 w-4 shrink-0 bg-current"
    />
  );
}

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
      className={`inline-flex h-7 w-7 items-center justify-center rounded-[var(--neu-border-radius-sm)] border shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.9)] transition focus:outline-none ${
        expanded
          ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
          : 'border-slate-300 bg-white/95 text-slate-700 hover:bg-white'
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
          ...(student.customFields !== undefined
            ? { customFields: student.customFields }
            : {}),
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
  onSaveTableLayout,
  onResetTableLayout,
}: MuridCardProps) {
  const [showList, setShowList] = useState<boolean>(defaultExpanded);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [tableLayout, setTableLayout] = useState<MuridTableLayoutConfig>(() =>
    loadCachedLayout(kelasMurid.id, kelasMurid.tableLayout),
  );
  const [localStudents, setLocalStudents] = useState<readonly MuridStudentItem[]>(
    kelasMurid.muridList,
  );
  const [pendingRows, setPendingRows] = useState<MuridStudentItem[]>([]);
  const [draftsByStudentId, setDraftsByStudentId] = useState<
    Record<string, MuridDraftFields>
  >({});

  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const layoutRef = useRef<MuridTableLayoutConfig>(tableLayout);
  layoutRef.current = tableLayout;

  useEffect(() => {
    setLocalStudents(kelasMurid.muridList);
  }, [kelasMurid.muridList]);

  useEffect(() => {
    setTableLayout(loadCachedLayout(kelasMurid.id, kelasMurid.tableLayout));
  }, [kelasMurid.id, kelasMurid.tableLayout]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  const fallbackTheme =
    KELAS_CARD_THEMES[Math.abs(colorIndex) % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[0]!;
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

  const handleCancelEdit = (): void => {
    setTableLayout(loadCachedLayout(kelasMurid.id, kelasMurid.tableLayout));
    setPendingRows([]);
    setDraftsByStudentId({});
    setIsEditing(false);
  };

  const handleResetDefaultLayout = async (): Promise<void> => {
    const defaults = createDefaultLayoutClone();
    layoutRef.current = defaults;
    setTableLayout(defaults);
    saveCachedLayout(kelasMurid.id, defaults);
    if (onResetTableLayout) {
      await onResetTableLayout(defaults, kelasMurid);
    }
  };

  const handleLayoutChange = (nextLayout: MuridTableLayoutConfig): void => {
    const normalized = normalizeMuridTableLayout(nextLayout);
    layoutRef.current = normalized;
    setTableLayout(normalized);
    saveCachedLayout(kelasMurid.id, normalized);
  };

  const handleAddRow = (): void => {
    const nextNumber = localStudents.length + pendingRows.length + 1;
    const newRow: MuridStudentItem = {
      id: `murid-${kelasMurid.id}-${Date.now()}-${nextNumber}`,
      nama: `Murid ${nextNumber}`,
      customFields: {},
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
    field:
      | keyof Omit<MuridDraftFields, 'customFields'>
      | `custom:${string}`,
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
              customFields: {},
            });

      if (field.startsWith('custom:')) {
        const customKey = field.slice('custom:'.length);
        return {
          ...prev,
          [studentId]: {
            ...currentDraft,
            customFields: {
              ...currentDraft.customFields,
              [customKey]: value,
            },
          },
        };
      }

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
      const finalLayout = normalizeMuridTableLayout(layoutRef.current);
      saveCachedLayout(kelasMurid.id, finalLayout);
      if (onSaveTableLayout) {
        await onSaveTableLayout(finalLayout, kelasMurid);
      }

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
          customFields: { ...draft.customFields },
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
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 rounded-[var(--neu-border-radius-md)] border border-slate-300/90 p-1.5 font-normal sm:mx-auto sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:rounded-[var(--neu-border-radius-md)] sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="min-w-0 space-y-3">
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 min-w-0 truncate text-lg font-medium text-slate-900">
            {kelasMurid.namaKelas}
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`shrink-0 rounded-[var(--neu-border-radius-sm)] border px-3 py-1 text-xs font-medium shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.85)] sm:text-sm ${activeTheme.badgeClass}`}
            >
              {kelasMurid.subjek}
            </span>

            <div ref={menuContainerRef} className="relative">
              <button
                type="button"
                disabled={isSaving || isSyncing}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label={`Pilihan tindakan ${kelasMurid.namaKelas}`}
                title="Tindakan"
                style={{ borderColor: activeTheme.headerHex }}
                className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--neu-border-radius-sm)] border bg-white/95 text-slate-700 shadow-[2px_2px_6px_rgba(15,23,42,0.08),-2px_-2px_6px_rgba(255,255,255,0.9)] transition hover:bg-white active:shadow-inner focus:outline-none disabled:opacity-50"
              >
                <EllipsisVerticalIcon />
              </button>

              {menuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 z-30 mt-1.5 w-32 overflow-hidden rounded-[var(--neu-border-radius-sm)] border border-slate-200 bg-white py-1 text-left shadow-lg"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      handleOpenEdit();
                    }}
                    className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Edit
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="m-0 text-xs font-medium text-slate-800 sm:text-sm">
              Jumlah Murid:{' '}
              <span className="font-semibold text-slate-900">
                {totalMurid} orang
              </span>
            </p>

            {(isSaving || isSyncing) && (
              <span className="text-[11px] text-slate-500">Menyimpan...</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isEditing ? (
              <>
                <button
                  type="button"
                  disabled={isSaving || isSyncing}
                  onClick={() => void handleResetDefaultLayout()}
                  aria-label="Kembali ke column lalai"
                  title="Kembalikan susunan, lebar dan senarai column asal"
                  className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Default
                </button>
                <button
                  type="button"
                  disabled={isSaving || isSyncing}
                  onClick={handleCancelEdit}
                  className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="button"
                  disabled={isSaving || isSyncing}
                  onClick={() => void handleSaveEdit()}
                  className="rounded-[var(--neu-border-radius-sm)] border border-emerald-600 bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  Simpan
                </button>
              </>
            ) : null}

            <MuridListToggleIcon
              label={`Togol Senarai Murid ${kelasMurid.namaKelas}`}
              expanded={showList}
              onToggle={() => setShowList((prev) => !prev)}
            />
          </div>
        </div>

        {showList && (
          <MuridTable
            students={displayedStudents}
            kelasLabel={kelasMurid.namaKelas}
            headerBgColor={activeTheme.headerHex}
            isEditing={isEditing}
            layout={tableLayout}
            onLayoutChange={handleLayoutChange}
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