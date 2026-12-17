// src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx
'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { JADUAL_RPM_SYNC_EVENT } from '@/lib/supabase/jadualRepository';
import {
  createUserKelas,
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
import { CreateClassCard } from './CreateClassCard';
import { saveKelasToStorage } from './helpers/kelasCardKelasStorage';
import { KelasCard, type KelasCardData } from './KelasCard';

export interface KelasMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onClassCreated?: ((createdKelas: KelasCardData) => Promise<void> | void) | undefined;
  onClassUpdated?: ((updatedKelas: KelasCardData) => Promise<void> | void) | undefined;
  onClassDeleted?: ((kelasId: string) => Promise<void> | void) | undefined;
  userId?: string | null | undefined;
}

const EMPTY_KELAS_LIST: readonly KelasCardData[] = [];
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';

const FOOTER_MATCHED_PRIMARY_BUTTON =
  'neu-button neu-button-primary shrink-0 !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function mapRecordToCardData(record: KelasRecordView): KelasCardData {
  return {
    id: record.id,
    namaKelas: record.namaKelas,
    tahun: record.tahun,
    subjek: record.subjek,
    jadual: record.jadual.map((slot, idx) => ({
      id: slot.id ?? `${record.id}-jadual-${String(idx)}`,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek,
      ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
    })),
    muridList: record.muridList.map((student, idx) => ({
      id: student.id ?? `${record.id}-murid-${String(idx)}`,
      nama: student.nama,
      ...(typeof student.markah === 'number'
        ? { markah: student.markah }
        : {}),
      ...(student.tahapPenguasaan !== undefined
        ? { tahapPenguasaan: student.tahapPenguasaan }
        : {}),
    })),
    rpmList: [],
    theme: record.theme,
  };
}

export function KelasMainContainer({
  className = '',
  kelasList = EMPTY_KELAS_LIST,
  onSelectKelas,
  onClassCreated,
  onClassUpdated,
  onClassDeleted,
  userId,
}: KelasMainContainerProps) {
  const [items, setItems] = useState<KelasCardData[]>(() => [...kelasList]);
  const [resolvedUserId, setResolvedUserId] = useState<string | null>(
    userId ?? null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadKelasFromSupabase = useCallback(
    async (showSpinner: boolean, isCancelled?: () => boolean): Promise<void> => {
      if (showSpinner) {
        setIsLoading(true);
      }
      setErrorMessage(null);

      try {
        let activeUserId = userId ?? null;
        if (!activeUserId) {
          const supabase = getSupabaseBrowserClient();
          const { data, error } = await supabase.auth.getUser();
          if (error) {
            throw new Error(error.message);
          }
          activeUserId = data.user?.id ?? null;
        }

        if (isCancelled?.()) {
          return;
        }

        setResolvedUserId(activeUserId);

        if (!activeUserId) {
          setItems([...kelasList]);
          return;
        }

        const records = await fetchUserKelasList(activeUserId);
        if (isCancelled?.()) {
          return;
        }

        const mappedRecords = records.map(mapRecordToCardData);
        setItems(mappedRecords);
        saveKelasToStorage(mappedRecords);
      } catch (err) {
        if (isCancelled?.()) {
          return;
        }
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memuatkan senarai kelas.',
        );
      } finally {
        if (showSpinner && !isCancelled?.()) {
          setIsLoading(false);
        }
      }
    },
    [kelasList, userId],
  );

  useEffect(() => {
    let active = true;
    const isCancelled = () => !active;

    void loadKelasFromSupabase(true, isCancelled);

    const handleSyncEvent = () => {
      if (active) {
        void loadKelasFromSupabase(false, isCancelled);
      }
    };

    window.addEventListener(KELAS_UPDATED_EVENT, handleSyncEvent);
    window.addEventListener(JADUAL_RPM_SYNC_EVENT, handleSyncEvent);

    return () => {
      active = false;
      window.removeEventListener(KELAS_UPDATED_EVENT, handleSyncEvent);
      window.removeEventListener(JADUAL_RPM_SYNC_EVENT, handleSyncEvent);
    };
  }, [loadKelasFromSupabase]);

  const handleCreateKelas = useCallback(
    async (newKelas: KelasCardData): Promise<void> => {
      setErrorMessage(null);

      if (!resolvedUserId) {
        setItems((prev) => {
          const next = [...prev, newKelas];
          saveKelasToStorage(next);
          return next;
        });
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(newKelas);
        }
        return;
      }

      try {
        const created = await createUserKelas({
          userId: resolvedUserId,
          namaKelas: newKelas.namaKelas,
          tahun: newKelas.tahun,
          subjek: newKelas.subjek,
          jadual: (newKelas.jadual ?? []).map((slot) => ({
            hari: slot.hari,
            masa: slot.masa,
            subjek: slot.subjek,
            ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
          })),
          muridList: (newKelas.muridList ?? []).map((student) => ({
            nama: student.nama,
            ...(student.markah !== undefined ? { markah: student.markah } : {}),
            ...(student.tahapPenguasaan !== undefined
              ? { tahapPenguasaan: student.tahapPenguasaan }
              : {}),
          })),
          ...(newKelas.theme !== undefined ? { theme: newKelas.theme } : {}),
        });

        await syncClassRptEntriesOnCreate({
          classId: created.id,
          teacherId: resolvedUserId,
          tahun: created.tahun,
          subjek: created.subjek,
        });

        const mapped = mapRecordToCardData(created);
        setItems((prev) => {
          const next = [...prev, mapped];
          saveKelasToStorage(next);
          return next;
        });
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(mapped);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal menyimpan kelas baharu.',
        );
      }
    },
    [resolvedUserId, onClassCreated],
  );

  const handleEditKelas = useCallback(
    async (updatedKelas: KelasCardData): Promise<void> => {
      setErrorMessage(null);

      const previousKelas =
        items.find((item) => item.id === updatedKelas.id) ?? null;

      if (!resolvedUserId) {
        setItems((prev) => {
          const next = prev.map((item) =>
            item.id === updatedKelas.id ? updatedKelas : item,
          );
          saveKelasToStorage(next);
          return next;
        });
        if (onClassUpdated) {
          await onClassUpdated(updatedKelas);
        }
        return;
      }

      try {
        const saved = await updateUserKelas({
          kelasId: updatedKelas.id,
          userId: resolvedUserId,
          namaKelas: updatedKelas.namaKelas,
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
                  ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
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
            teacherId: resolvedUserId,
            tahun: saved.tahun,
            subjek: saved.subjek,
          });
        }

        const mappedFromDb = mapRecordToCardData(saved);
        const mapped: KelasCardData = {
          ...mappedFromDb,
          jadual:
            updatedKelas.jadual !== undefined
              ? updatedKelas.jadual
              : mappedFromDb.jadual,
          muridList:
            updatedKelas.muridList !== undefined
              ? updatedKelas.muridList
              : mappedFromDb.muridList,
          theme: updatedKelas.theme ?? saved.theme,
        };

        setItems((prev) => {
          const next = prev.map((item) =>
            item.id === mapped.id ? mapped : item,
          );
          saveKelasToStorage(next);
          return next;
        });

        if (onClassUpdated) {
          await onClassUpdated(mapped);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal mengemas kini kelas.',
        );
      }
    },
    [items, resolvedUserId, onClassUpdated],
  );

  const handleDeleteKelas = useCallback(
    async (kelasId: string): Promise<void> => {
      setErrorMessage(null);

      try {
        await deleteClassRptEntries(kelasId);
        await deleteUserKelas(kelasId);
        setItems((prev) => {
          const next = prev.filter((item) => item.id !== kelasId);
          saveKelasToStorage(next);
          return next;
        });
        if (onClassDeleted) {
          await onClassDeleted(kelasId);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memadam kelas.',
        );
      }
    },
    [onClassDeleted],
  );

  return (
    <section
      aria-label="Senarai Kelas"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card w-full min-w-0 overflow-x-clip font-normal !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 px-[1.5rem]">
        <h2 className="m-0 font-normal">Kelas</h2>

        <button
          type="button"
          onClick={() => setIsFormOpen((prev) => !prev)}
          className={FOOTER_MATCHED_PRIMARY_BUTTON}
        >
          + Kelas
        </button>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-4 px-[1.5rem] text-sm font-normal text-rose-700"
        >
          {errorMessage}
        </div>
      ) : null}

      {isFormOpen ? (
        <div className="mb-4 grid min-w-0 grid-cols-1 px-[1.5rem]">
          <CreateClassCard
            existingKelas={items}
            onCreateKelas={(newKelas) => {
              void handleCreateKelas(newKelas);
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        </div>
      ) : null}

      <div className="grid min-w-0 grid-cols-1 gap-4 px-[1.5rem]">
        {isLoading ? (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Memuatkan senarai kelas...
          </div>
        ) : items.length > 0 ? (
          items.map((kelas, index) => (
            <KelasCard
              key={kelas.id}
              kelas={kelas}
              siblingKelas={items}
              colorIndex={index}
              onEditKelas={(updatedKelas) => {
                void handleEditKelas(updatedKelas);
              }}
              onDeleteKelas={(kelasId) => {
                void handleDeleteKelas(kelasId);
              }}
              {...(onSelectKelas !== undefined ? { onSelectKelas } : {})}
            />
          ))
        ) : (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Tiada kelas direkodkan.
          </div>
        )}
      </div>
    </section>
  );
}

export default KelasMainContainer;