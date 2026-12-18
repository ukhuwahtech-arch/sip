// src/features/dashboard/components/shared/murid/MuridMainContainer.tsx
'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  createMuridRow,
  deleteMuridRow,
  fetchUserKelasList,
  updateMuridRow,
  type KelasRecordView,
} from '@/lib/supabase/kelasRepository';
import {
  MuridCard,
  type MuridClassCardData,
  type MuridStudentItem,
} from './MuridCard';
import type { MuridTableLayoutConfig } from './MuridTable';

export interface MuridMainContainerProps {
  className?: string | undefined;
  kelasMuridList?: readonly MuridClassCardData[] | undefined;
  onSelectMurid?:
    | ((student: MuridStudentItem, kelasMurid: MuridClassCardData) => void)
    | undefined;
  userId?: string | null | undefined;
}

function isKumpulanLabel(value: string | undefined): boolean {
  if (!value) {
    return false;
  }
  return /^kumpulan\b/i.test(value.trim());
}

function mapKelasRecordToMuridCard(record: KelasRecordView): MuridClassCardData {
  const rec = record as unknown as Record<string, unknown>;
  const rawLayout = (rec.murid_table_layout ?? rec.tableLayout) as
    | MuridTableLayoutConfig
    | undefined;

  const muridList: MuridStudentItem[] = record.muridList.map((entry, index) => {
    const entryRec = entry as unknown as Record<string, unknown>;
    const rawTp = entry.tahapPenguasaan?.trim() || undefined;
    const sanitizedTp = rawTp && !isKumpulanLabel(rawTp) ? rawTp : undefined;
    const rawCustom = entryRec.custom_fields ?? entryRec.customFields;
    const customFields: Record<string, string> =
      typeof rawCustom === 'object' && rawCustom !== null
        ? Object.fromEntries(
            Object.entries(rawCustom as Record<string, unknown>).map(([k, v]) => [
              k,
              v == null
                ? ''
                : typeof v === 'string'
                  ? v
                  : typeof v === 'number' || typeof v === 'boolean'
                    ? String(v)
                    : JSON.stringify(v),
            ]),
          )
        : {};

    return {
      id: entry.id ?? `${record.id}-murid-${String(index)}`,
      nama: entry.nama,
      ...(entry.markah !== null && entry.markah !== undefined
        ? { markah: entry.markah }
        : {}),
      ...(sanitizedTp !== undefined ? { tahapPenguasaan: sanitizedTp } : {}),
      ...(entry.catatan ? { catatan: entry.catatan } : {}),
      customFields,
    };
  });

  return {
    id: record.id,
    namaKelas: record.namaKelas,
    subjek: record.subjek,
    muridList,
    theme: record.theme,
    ...(rawLayout ? { tableLayout: rawLayout } : {}),
  };
}

export function MuridMainContainer({
  className = '',
  kelasMuridList,
  onSelectMurid,
  userId,
}: MuridMainContainerProps) {
  const [fetchedMuridList, setFetchedMuridList] = useState<MuridClassCardData[]>(
    [],
  );
  const [resolvedUserId, setResolvedUserId] = useState<string | null>(
    userId ?? null,
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKelas, setSelectedKelas] = useState<string>('Semua');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [syncingClassId, setSyncingClassId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const ensureUserId = useCallback(async (): Promise<string | null> => {
    if (userId) return userId;
    if (resolvedUserId) return resolvedUserId;
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      throw new Error(error.message);
    }
    const id = data.user?.id ?? null;
    setResolvedUserId(id);
    return id;
  }, [userId, resolvedUserId]);

  const loadMuridFromSupabase = useCallback(
    async (active: () => boolean) => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        let currentUserId = userId ?? null;
        if (!currentUserId) {
          const supabase = getSupabaseBrowserClient();
          const { data, error } = await supabase.auth.getUser();
          if (error) {
            throw new Error(error.message);
          }
          currentUserId = data.user?.id ?? null;
        }

        if (!active()) {
          return;
        }

        setResolvedUserId(currentUserId);

        if (!currentUserId) {
          setFetchedMuridList([]);
          return;
        }

        const records = await fetchUserKelasList(currentUserId);
        if (!active()) {
          return;
        }

        setFetchedMuridList(records.map(mapKelasRecordToMuridCard));
      } catch (err) {
        if (!active()) {
          return;
        }
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memuatkan senarai murid.',
        );
      } finally {
        if (active()) {
          setIsLoading(false);
        }
      }
    },
    [userId],
  );

  useEffect(() => {
    let isMounted = true;
    void loadMuridFromSupabase(() => isMounted);
    return () => {
      isMounted = false;
    };
  }, [loadMuridFromSupabase]);

  const handleSaveTableLayout = useCallback(
    async (
      layout: MuridTableLayoutConfig,
      kelasMurid: MuridClassCardData,
    ): Promise<void> => {
      setErrorMessage(null);
      setSyncingClassId(kelasMurid.id);

      try {
        const activeUserId = await ensureUserId();
        if (activeUserId) {
          const supabase = getSupabaseBrowserClient();
          const { error } = await supabase
            .from('teacher_classes')
            .update({ murid_table_layout: layout } as never)
            .eq('id', kelasMurid.id)
            .eq('teacher_id', activeUserId);
          if (error) {
            throw new Error(error.message);
          }
        }

        setFetchedMuridList((prev) =>
          prev.map((card) =>
            card.id !== kelasMurid.id ? card : { ...card, tableLayout: layout },
          ),
        );
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal menyimpan susun atur jadual.',
        );
      } finally {
        setSyncingClassId(null);
      }
    },
    [ensureUserId],
  );

  const handleUpdateMurid = useCallback(
    async (
      updatedStudent: MuridStudentItem,
      kelasMurid: MuridClassCardData,
    ): Promise<void> => {
      setErrorMessage(null);
      setSyncingClassId(kelasMurid.id);

      const cleanTp =
        updatedStudent.tahapPenguasaan &&
        !isKumpulanLabel(updatedStudent.tahapPenguasaan)
          ? updatedStudent.tahapPenguasaan.trim()
          : '';

      const normalizedStudent: MuridStudentItem = {
        ...updatedStudent,
        ...(cleanTp ? { tahapPenguasaan: cleanTp } : { tahapPenguasaan: undefined }),
      };

      try {
        const activeUserId = await ensureUserId();
        if (!activeUserId) {
          setFetchedMuridList((prev) =>
            prev.map((card) =>
              card.id !== kelasMurid.id
                ? card
                : {
                    ...card,
                    muridList: card.muridList.map((item) =>
                      item.id === normalizedStudent.id ? normalizedStudent : item,
                    ),
                  },
            ),
          );
          return;
        }

        const saved = await updateMuridRow(normalizedStudent.id, {
          userId: activeUserId,
          kelasId: kelasMurid.id,
          nama: normalizedStudent.nama,
          markah: normalizedStudent.markah ?? null,
          tahapPenguasaan: cleanTp,
          catatan: normalizedStudent.catatan ?? '',
        });

        if (normalizedStudent.customFields !== undefined) {
          const supabase = getSupabaseBrowserClient();
          const { error: customError } = await supabase
            .from('murid')
            .update({ custom_fields: normalizedStudent.customFields } as never)
            .eq('id', saved.id)
            .eq('user_id', activeUserId);
          if (customError) {
            throw new Error(customError.message);
          }
        }

        setFetchedMuridList((prev) =>
          prev.map((card) =>
            card.id !== kelasMurid.id
              ? card
              : {
                  ...card,
                  muridList: card.muridList.map((item) =>
                    item.id === normalizedStudent.id
                      ? {
                          ...normalizedStudent,
                          id: saved.id,
                          markah: saved.markah ?? undefined,
                          tahapPenguasaan: saved.tahapPenguasaan || undefined,
                          catatan: saved.catatan || undefined,
                        }
                      : item,
                  ),
                },
          ),
        );
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal mengemas kini murid.',
        );
      } finally {
        setSyncingClassId(null);
      }
    },
    [ensureUserId],
  );

  const handleAddMurid = useCallback(
    async (
      newStudent: MuridStudentItem,
      kelasMurid: MuridClassCardData,
    ): Promise<void> => {
      setErrorMessage(null);
      setSyncingClassId(kelasMurid.id);

      const cleanTp =
        newStudent.tahapPenguasaan &&
        !isKumpulanLabel(newStudent.tahapPenguasaan)
          ? newStudent.tahapPenguasaan.trim()
          : '';

      const normalizedStudent: MuridStudentItem = {
        ...newStudent,
        ...(cleanTp ? { tahapPenguasaan: cleanTp } : { tahapPenguasaan: undefined }),
      };

      try {
        const activeUserId = await ensureUserId();
        if (!activeUserId) {
          setFetchedMuridList((prev) =>
            prev.map((card) =>
              card.id !== kelasMurid.id
                ? card
                : {
                    ...card,
                    muridList: [...card.muridList, normalizedStudent],
                  },
            ),
          );
          return;
        }

        const created = await createMuridRow({
          userId: activeUserId,
          kelasId: kelasMurid.id,
          nama: normalizedStudent.nama,
          markah: normalizedStudent.markah ?? null,
          tahapPenguasaan: cleanTp,
          catatan: normalizedStudent.catatan ?? '',
          sortOrder: kelasMurid.muridList.length,
        });

        if (normalizedStudent.customFields !== undefined) {
          const supabase = getSupabaseBrowserClient();
          const { error: customError } = await supabase
            .from('murid')
            .update({ custom_fields: normalizedStudent.customFields } as never)
            .eq('id', created.id)
            .eq('user_id', activeUserId);
          if (customError) {
            throw new Error(customError.message);
          }
        }

        const persistedStudent: MuridStudentItem = {
          id: created.id,
          nama: created.nama,
          ...(created.markah !== null ? { markah: created.markah } : {}),
          ...(created.tahapPenguasaan
            ? { tahapPenguasaan: created.tahapPenguasaan }
            : {}),
          ...(created.catatan ? { catatan: created.catatan } : {}),
          customFields: normalizedStudent.customFields ?? {},
        };

        setFetchedMuridList((prev) =>
          prev.map((card) =>
            card.id !== kelasMurid.id
              ? card
              : {
                  ...card,
                  muridList: [...card.muridList, persistedStudent],
                },
          ),
        );
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal menambah murid.',
        );
      } finally {
        setSyncingClassId(null);
      }
    },
    [ensureUserId],
  );

  const handleDeleteMurid = useCallback(
    async (
      studentToDelete: MuridStudentItem,
      kelasMurid: MuridClassCardData,
    ): Promise<void> => {
      setErrorMessage(null);
      setSyncingClassId(kelasMurid.id);

      try {
        const activeUserId = await ensureUserId();
        if (activeUserId) {
          await deleteMuridRow(studentToDelete.id);
        }

        setFetchedMuridList((prev) =>
          prev.map((card) =>
            card.id !== kelasMurid.id
              ? card
              : {
                  ...card,
                  muridList: card.muridList.filter(
                    (item) => item.id !== studentToDelete.id,
                  ),
                },
          ),
        );
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memadam murid.',
        );
      } finally {
        setSyncingClassId(null);
      }
    },
    [ensureUserId],
  );

  const effectiveKelasMuridList = useMemo<readonly MuridClassCardData[]>(() => {
    if (kelasMuridList !== undefined) {
      return kelasMuridList;
    }
    return fetchedMuridList;
  }, [kelasMuridList, fetchedMuridList]);

  const kelasOptions = useMemo(() => {
    const names = Array.from(
      new Set(effectiveKelasMuridList.map((item) => item.namaKelas)),
    );
    return ['Semua', ...names];
  }, [effectiveKelasMuridList]);

  useEffect(() => {
    if (selectedKelas !== 'Semua' && !kelasOptions.includes(selectedKelas)) {
      setSelectedKelas('Semua');
    }
  }, [kelasOptions, selectedKelas]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredClassCards = effectiveKelasMuridList
    .filter((classItem) =>
      selectedKelas === 'Semua' ? true : classItem.namaKelas === selectedKelas,
    )
    .map((classItem) => {
      if (!normalizedQuery) {
        return classItem;
      }

      const classMatches =
        classItem.namaKelas.toLowerCase().includes(normalizedQuery) ||
        classItem.subjek.toLowerCase().includes(normalizedQuery);

      if (classMatches) {
        return classItem;
      }

      const matchingStudents = classItem.muridList.filter(
        (student) =>
          student.nama.toLowerCase().includes(normalizedQuery) ||
          (student.tahapPenguasaan?.toLowerCase().includes(normalizedQuery) ??
            false) ||
          (student.noKadPengenalanOrId?.toLowerCase().includes(normalizedQuery) ??
            false) ||
          String(student.markah ?? '').toLowerCase().includes(normalizedQuery),
      );

      return {
        ...classItem,
        muridList: matchingStudents,
      };
    })
    .filter((classItem) => {
      if (!normalizedQuery) {
        return true;
      }
      return (
        classItem.namaKelas.toLowerCase().includes(normalizedQuery) ||
        classItem.subjek.toLowerCase().includes(normalizedQuery) ||
        classItem.muridList.length > 0
      );
    });

  const totalAllStudents = useMemo(
    () =>
      filteredClassCards.reduce((sum, item) => sum + item.muridList.length, 0),
    [filteredClassCards],
  );

  return (
    <section
      aria-label="Senarai Murid Mengikut Kelas"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card w-full min-w-0 overflow-x-clip font-normal !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 flex min-w-0 flex-col gap-3 px-[1.5rem] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="m-0 font-normal">Murid</h2>
          <p className="m-0 text-xs text-slate-500">
            {filteredClassCards.length} kelas • {totalAllStudents} jumlah murid
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            aria-label="Tapis kelas"
            className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
          >
            {kelasOptions.map((kelasName) => (
              <option key={kelasName} value={kelasName}>
                {kelasName === 'Semua' ? 'Semua Kelas' : kelasName}
              </option>
            ))}
          </select>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari kelas, subjek atau murid"
            placeholder="Cari kelas, subjek atau murid..."
            className="w-full rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none sm:w-60"
          />
        </div>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-4 px-[1.5rem] text-sm font-normal text-rose-700"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="grid min-w-0 grid-cols-1 gap-4 px-[1.5rem]">
        {isLoading ? (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
            Memuatkan senarai murid...
          </div>
        ) : filteredClassCards.length > 0 ? (
          filteredClassCards.map((kelasMurid, index) => (
            <MuridCard
              key={kelasMurid.id}
              kelasMurid={kelasMurid}
              colorIndex={index}
              isSyncing={syncingClassId === kelasMurid.id}
              {...(onSelectMurid !== undefined ? { onSelectMurid } : {})}
              {...(kelasMuridList === undefined
                ? {
                    onUpdateMurid: handleUpdateMurid,
                    onAddMurid: handleAddMurid,
                    onDeleteMurid: handleDeleteMurid,
                    onSaveTableLayout: handleSaveTableLayout,
                    onResetTableLayout: handleSaveTableLayout,
                  }
                : {})}
            />
          ))
        ) : (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
            Tiada rekod kelas atau murid ditemui.
          </div>
        )}
      </div>
    </section>
  );
}

export default MuridMainContainer;