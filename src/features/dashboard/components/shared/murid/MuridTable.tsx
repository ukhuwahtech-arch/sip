// src/features/dashboard/components/shared/murid/MuridTable.tsx
'use client';

import React, { useState } from 'react';

export type MuridStatusKey = 'Aktif' | 'Bimbingan' | 'Cemerlang';

export interface MuridStudentItem {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  noKadPengenalanOrId?: string | undefined;
  tahapPenguasaan?: string | undefined;
  catatan?: string | undefined;
  status?: MuridStatusKey | undefined;
}

export interface MuridDraftFields {
  nama: string;
  markah: string;
  noKadPengenalanOrId: string;
  tahapPenguasaan: string;
  catatan: string;
}

export interface MuridTableProps {
  className?: string | undefined;
  students: readonly MuridStudentItem[];
  kelasLabel?: string | undefined;
  headerBgColor?: string | undefined;
  emptyText?: string | undefined;
  isEditing?: boolean | undefined;
  draftsByStudentId?: Record<string, MuridDraftFields> | undefined;
  onChangeDraftField?:
    | ((
        studentId: string,
        field: keyof MuridDraftFields,
        value: string,
      ) => void)
    | undefined;
  onAddRow?: (() => void) | undefined;
  onDeleteMurid?:
    | ((student: MuridStudentItem) => void | Promise<void>)
    | undefined;
}

export function buildMuridDraft(student: MuridStudentItem): MuridDraftFields {
  return {
    nama: student.nama,
    markah: student.markah !== undefined ? String(student.markah) : '',
    noKadPengenalanOrId: student.noKadPengenalanOrId ?? '',
    tahapPenguasaan: student.tahapPenguasaan ?? '',
    catatan: student.catatan ?? '',
  };
}

function PlusAddIcon() {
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
        d="M10 4.5V15.5M4.5 10H15.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashRemoveIcon() {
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
        d="M4.5 6H15.5M8 6V4.5C8 4.22386 8.22386 4 8.5 4H11.5C11.7761 4 12 4.22386 12 4.5V6M6.5 6L7 15.5C7.0143 15.7717 7.2399 15.9857 7.512 15.9857H12.488C12.7601 15.9857 12.9857 15.7717 13 15.5L13.5 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface DeleteConfirmPopupProps {
  student: MuridStudentItem;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteConfirmPopup({
  student,
  onCancel,
  onConfirm,
}: DeleteConfirmPopupProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-murid-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          id="delete-murid-popup-title"
          className="m-0 text-base font-medium text-slate-900"
        >
          Are you sure you want to delete this data?
        </h4>
        <p className="mt-2 mb-0 text-xs text-slate-600">
          Murid: <span className="font-medium text-slate-900">{student.nama}</span>
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-rose-600 bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 focus:outline-none"
          >
            Padam
          </button>
        </div>
      </div>
    </div>
  );
}

export function MuridTable({
  className = '',
  students,
  kelasLabel = 'Kelas',
  headerBgColor = '#dbeafe',
  emptyText = 'Tiada murid didaftarkan untuk kelas ini.',
  isEditing = false,
  draftsByStudentId = {},
  onChangeDraftField,
  onAddRow,
  onDeleteMurid,
}: MuridTableProps) {
  const [pendingDeleteStudent, setPendingDeleteStudent] =
    useState<MuridStudentItem | null>(null);

  const handleConfirmDelete = (): void => {
    if (!pendingDeleteStudent || !onDeleteMurid) {
      setPendingDeleteStudent(null);
      return;
    }
    const target = pendingDeleteStudent;
    setPendingDeleteStudent(null);
    void onDeleteMurid(target);
  };

  return (
    <div className={`w-full min-w-0 ${className}`.trim()}>
      {students.length > 0 ? (
        <table
          aria-label={`Jadual Murid ${kelasLabel}`}
          className="max-sm:uni-font-tiny w-full table-fixed border-collapse border border-slate-300 bg-white/95 text-left text-xs text-slate-900"
        >
          <colgroup>
            <col className="w-8 sm:w-10" />
            <col className="w-[26%] sm:w-[28%]" />
            <col className="w-14 sm:w-16" />
            <col className="w-20 sm:w-24" />
            <col className="w-14 sm:w-16" />
            <col />
          </colgroup>
          <thead>
            <tr style={{ backgroundColor: headerBgColor }}>
              <th className="border border-slate-300 px-1 py-1.5 text-center font-medium">
                Bil
              </th>
              <th className="border border-slate-300 px-2 py-1.5 font-medium">
                Nama Murid
              </th>
              <th className="border border-slate-300 px-1 py-1.5 text-center font-medium">
                Markah
              </th>
              <th className="border border-slate-300 px-1.5 font-medium">
                ID
              </th>
              <th className="border border-slate-300 px-1 py-1.5 text-center font-medium">
                TP
              </th>
              <th className="border border-slate-300 px-2 py-1.5 font-medium">
                Catatan
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((murid, index) => {
              const draft = draftsByStudentId[murid.id] ?? buildMuridDraft(murid);

              return (
                <tr key={murid.id} className="align-top">
                  <td className="border border-slate-300 px-1 py-1.5 text-center font-medium text-slate-600">
                    {index + 1}
                  </td>

                  <td className="border border-slate-300 px-1.5 py-1 font-medium text-slate-900 break-words">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.nama}
                        onChange={(e) =>
                          onChangeDraftField?.(murid.id, 'nama', e.target.value)
                        }
                        aria-label={`Nama murid ${index + 1}`}
                        className="w-full rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs text-slate-900 focus:border-slate-500 focus:outline-none"
                      />
                    ) : (
                      <span>{murid.nama}</span>
                    )}
                  </td>

                  <td className="border border-slate-300 px-1 py-1 text-center break-words">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.markah}
                        onChange={(e) =>
                          onChangeDraftField?.(
                            murid.id,
                            'markah',
                            e.target.value,
                          )
                        }
                        aria-label={`Markah murid ${index + 1}`}
                        className="w-full rounded border border-slate-300 bg-white px-1 py-0.5 text-center text-xs tabular-nums text-slate-900 focus:border-slate-500 focus:outline-none"
                      />
                    ) : (
                      <span>{murid.markah ?? '-'}</span>
                    )}
                  </td>

                  <td className="border border-slate-300 px-1 py-1 font-mono text-[11px] break-all sm:break-words">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.noKadPengenalanOrId}
                        onChange={(e) =>
                          onChangeDraftField?.(
                            murid.id,
                            'noKadPengenalanOrId',
                            e.target.value,
                          )
                        }
                        aria-label={`ID murid ${index + 1}`}
                        className="w-full rounded border border-slate-300 bg-white px-1 py-0.5 font-mono text-[11px] text-slate-900 focus:border-slate-500 focus:outline-none"
                      />
                    ) : (
                      <span>{murid.noKadPengenalanOrId ?? '-'}</span>
                    )}
                  </td>

                  <td className="border border-slate-300 px-1 py-1 text-center break-words">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.tahapPenguasaan}
                        onChange={(e) =>
                          onChangeDraftField?.(
                            murid.id,
                            'tahapPenguasaan',
                            e.target.value,
                          )
                        }
                        placeholder="TP"
                        aria-label={`TP murid ${index + 1}`}
                        className="w-full rounded border border-slate-300 bg-white px-1 py-0.5 text-center text-xs text-slate-900 focus:border-slate-500 focus:outline-none"
                      />
                    ) : (
                      <span>{murid.tahapPenguasaan ?? '-'}</span>
                    )}
                  </td>

                  <td className="border border-slate-300 px-1.5 py-1 text-slate-700">
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="min-w-0 flex-1 break-words">
                        {isEditing ? (
                          <input
                            type="text"
                            value={draft.catatan}
                            onChange={(e) =>
                              onChangeDraftField?.(
                                murid.id,
                                'catatan',
                                e.target.value,
                              )
                            }
                            aria-label={`Catatan murid ${index + 1}`}
                            className="w-full rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs text-slate-900 focus:border-slate-500 focus:outline-none"
                          />
                        ) : (
                          <span>{murid.catatan ?? '-'}</span>
                        )}
                      </div>

                      {onDeleteMurid ? (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteStudent(murid)}
                          aria-label={`Padam murid ${murid.nama}`}
                          title="Padam"
                          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-rose-200 bg-rose-50/80 text-rose-600 transition hover:border-rose-300 hover:bg-rose-100 focus:outline-none"
                        >
                          <TrashRemoveIcon />
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
          {onAddRow ? (
            <tfoot>
              <tr>
                <td
                  colSpan={6}
                  className="border border-slate-300 bg-slate-50/80 px-2 py-1 text-center"
                >
                  <button
                    type="button"
                    onClick={onAddRow}
                    aria-label={`Tambah baris murid ${kelasLabel}`}
                    title="Tambah Baris Murid"
                    className="inline-flex h-6 w-7 items-center justify-center rounded border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 focus:outline-none"
                  >
                    <PlusAddIcon />
                  </button>
                </td>
              </tr>
            </tfoot>
          ) : null}
        </table>
      ) : (
        <div className="space-y-2 rounded-lg border border-slate-300/80 bg-white/85 px-4 py-5 text-center text-xs text-slate-500">
          <p className="m-0">{emptyText}</p>
          {onAddRow ? (
            <button
              type="button"
              onClick={onAddRow}
              aria-label={`Tambah baris murid ${kelasLabel}`}
              title="Tambah Baris Murid"
              className="inline-flex h-6 w-7 items-center justify-center rounded border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 focus:outline-none"
            >
              <PlusAddIcon />
            </button>
          ) : null}
        </div>
      )}

      {pendingDeleteStudent ? (
        <DeleteConfirmPopup
          student={pendingDeleteStudent}
          onCancel={() => setPendingDeleteStudent(null)}
          onConfirm={handleConfirmDelete}
        />
      ) : null}
    </div>
  );
}

export default MuridTable;