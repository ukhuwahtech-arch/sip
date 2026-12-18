// src/features/dashboard/components/shared/jadual/jadualMainContainer.tsx
'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  JADUAL_RPM_SYNC_EVENT,
  fetchJadualOverviewList,
} from '@/lib/supabase/jadualRepository';
import {
  deleteUserKelas,
  fetchUserKelasList,
  updateUserKelas,
} from '@/lib/supabase/kelasRepository';
import {
  deleteClassRptEntries,
  syncClassRptEntriesOnUpdate,
} from '@/lib/supabase/rptSync';
import { KelasCard, type KelasCardData } from '../kelas/KelasCard';
import { CreateClassCard } from '../kelas/CreateClassCard';
import {
  normalizeMuridTableLayout,
  type MuridTableLayoutConfig,
} from '../murid/MuridTable';
import {
  buildLayoutLookup,
  buildSingkatanLookup,
  buildThemeLookup,
  mapOverviewToCardData,
  mergeAllClassesIntoSingleCard,
} from './jadualContainerMappers';
import {
  fetchMuridByClassIds,
  persistNewKelasInJadualToSupabase,
  type JadualDbClient,
} from './jadualContainerPersistence';

export interface JadualMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
  userId?: string | null | undefined;
}

const EMPTY_KELAS_LIST: readonly KelasCardData[] = [];
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';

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
      const layoutByClass = buildLayoutLookup(kelasRecords);
      const mapped = overviews.map((overview) =>
        mapOverviewToCardData(
          overview,
          themeByClass,
          singkatanByClass,
          layoutByClass,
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

  const mergedKelasCard = useMemo(() => {
    const merged = mergeAllClassesIntoSingleCard(
      effectiveKelasList,
      selectedKelas,
    );
    if (!merged) return null;

    const rec = (selectedKelas ?? merged) as KelasCardData & {
      tableLayout?: MuridTableLayoutConfig;
    };
    const normalizedLayout = rec.tableLayout
      ? normalizeMuridTableLayout(rec.tableLayout)
      : undefined;

    return normalizedLayout
      ? { ...merged, tableLayout: normalizedLayout }
      : merged;
  }, [effectiveKelasList, selectedKelas]);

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
