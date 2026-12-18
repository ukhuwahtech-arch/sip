// src/features/dashboard/components/shared/murid/MuridTable.tsx
'use client';

import React, { useMemo, useRef, useState } from 'react';

export type MuridStatusKey = 'Aktif' | 'Bimbingan' | 'Cemerlang';

export type BuiltInMuridColumnKey =
  | 'bil'
  | 'nama'
  | 'markah'
  | 'id'
  | 'tp'
  | 'catatan';

export interface MuridTableColumnConfig {
  id: string;
  label: string;
  builtInKey?: BuiltInMuridColumnKey | undefined;
  visible: boolean;
  widthPx: number;
  isCustom?: boolean | undefined;
}

export interface MuridTableLayoutConfig {
  columns: MuridTableColumnConfig[];
}

export const DEFAULT_MURID_TABLE_LAYOUT: MuridTableLayoutConfig = {
  columns: [
    { id: 'bil', label: 'Bil', builtInKey: 'bil', visible: true, widthPx: 40 },
    {
      id: 'nama',
      label: 'Nama Murid',
      builtInKey: 'nama',
      visible: true,
      widthPx: 160,
    },
    {
      id: 'markah',
      label: 'Markah',
      builtInKey: 'markah',
      visible: true,
      widthPx: 62,
    },
    { id: 'id', label: 'ID', builtInKey: 'id', visible: true, widthPx: 86 },
    { id: 'tp', label: 'TP', builtInKey: 'tp', visible: true, widthPx: 48 },
    {
      id: 'catatan',
      label: 'Catatan',
      builtInKey: 'catatan',
      visible: true,
      widthPx: 120,
    },
  ],
};

export function createDefaultMuridTableLayout(): MuridTableLayoutConfig {
  return {
    columns: DEFAULT_MURID_TABLE_LAYOUT.columns.map((c) => ({ ...c })),
  };
}

export function isDefaultMuridTableLayout(
  layout?: Partial<MuridTableLayoutConfig> | null,
): boolean {
  const cols = layout?.columns;
  if (
    !Array.isArray(cols) ||
    cols.length !== DEFAULT_MURID_TABLE_LAYOUT.columns.length
  ) {
    return false;
  }
  return DEFAULT_MURID_TABLE_LAYOUT.columns.every((def, idx) => {
    const cur = cols[idx];
    if (!cur) return false;
    return (
      cur.id === def.id &&
      cur.visible === def.visible &&
      cur.widthPx === def.widthPx &&
      !cur.isCustom
    );
  });
}

export function normalizeMuridTableLayout(
  raw?: Partial<MuridTableLayoutConfig> | null,
): MuridTableLayoutConfig {
  const inputCols = Array.isArray(raw?.columns) ? raw.columns : [];
  if (inputCols.length === 0) {
    return createDefaultMuridTableLayout();
  }

  const normalized: MuridTableColumnConfig[] = [];
  const seenIds = new Set<string>();

  for (const col of inputCols) {
    if (!col || typeof col.id !== 'string' || !col.id.trim()) continue;
    const id = col.id.trim();
    if (seenIds.has(id)) continue;
    seenIds.add(id);

    const fallbackBuiltIn = DEFAULT_MURID_TABLE_LAYOUT.columns.find(
      (d) => d.id === id || d.builtInKey === col.builtInKey,
    );

    normalized.push({
      id,
      label:
        typeof col.label === 'string' && col.label.trim()
          ? col.label.trim()
          : (fallbackBuiltIn?.label ?? 'Lajur'),
      builtInKey: col.builtInKey ?? fallbackBuiltIn?.builtInKey,
      visible:
        id === 'nama' || col.builtInKey === 'nama'
          ? true
          : typeof col.visible === 'boolean'
            ? col.visible
            : true,
      widthPx:
        typeof col.widthPx === 'number' && Number.isFinite(col.widthPx)
          ? Math.max(36, Math.min(520, Math.round(col.widthPx)))
          : (fallbackBuiltIn?.widthPx ?? 110),
      isCustom: Boolean(col.isCustom ?? !fallbackBuiltIn),
    });
  }

  for (const def of DEFAULT_MURID_TABLE_LAYOUT.columns) {
    if (!seenIds.has(def.id)) {
      normalized.push({ ...def });
    }
  }

  return { columns: normalized };
}

export interface MuridStudentItem {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  noKadPengenalanOrId?: string | undefined;
  tahapPenguasaan?: string | undefined;
  catatan?: string | undefined;
  status?: MuridStatusKey | undefined;
  customFields?: Record<string, string> | undefined;
}

export interface MuridDraftFields {
  nama: string;
  markah: string;
  noKadPengenalanOrId: string;
  tahapPenguasaan: string;
  catatan: string;
  customFields: Record<string, string>;
}

export interface MuridTableProps {
  className?: string | undefined;
  students: readonly MuridStudentItem[];
  kelasLabel?: string | undefined;
  headerBgColor?: string | undefined;
  emptyText?: string | undefined;
  isEditing?: boolean | undefined;
  layout?: MuridTableLayoutConfig | undefined;
  onLayoutChange?: ((nextLayout: MuridTableLayoutConfig) => void) | undefined;
  draftsByStudentId?: Record<string, MuridDraftFields> | undefined;
  onChangeDraftField?:
    | ((
        studentId: string,
        field:
          | keyof Omit<MuridDraftFields, 'customFields'>
          | `custom:${string}`,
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
    customFields: { ...(student.customFields ?? {}) },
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
        className="w-full max-w-sm rounded-[var(--neu-border-radius-md)] border border-slate-200 bg-white p-5 text-left shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          id="delete-murid-popup-title"
          className="m-0 text-base font-medium text-slate-900"
        >
          Are you sure you want to delete this data?
        </h4>
        <p className="mt-2 mb-0 text-xs text-slate-600">
          Murid:{' '}
          <span className="font-medium text-slate-900">{student.nama}</span>
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-[var(--neu-border-radius-sm)] border border-rose-600 bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 focus:outline-none"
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
  layout = DEFAULT_MURID_TABLE_LAYOUT,
  onLayoutChange,
  draftsByStudentId = {},
  onChangeDraftField,
  onAddRow,
  onDeleteMurid,
}: MuridTableProps) {
  const [pendingDeleteStudent, setPendingDeleteStudent] =
    useState<MuridStudentItem | null>(null);
  const [newColumnLabel, setNewColumnLabel] = useState('');
  const [activeDragColId, setActiveDragColId] = useState<string | null>(null);
  const [dropTargetColId, setDropTargetColId] = useState<string | null>(null);

  const headerRowRef = useRef<HTMLTableRowElement | null>(null);
  const latestLayoutRef = useRef<MuridTableLayoutConfig>(
    normalizeMuridTableLayout(layout),
  );
  const onLayoutChangeRef = useRef(onLayoutChange);
  onLayoutChangeRef.current = onLayoutChange;

  const normalizedLayout = normalizeMuridTableLayout(layout);
  latestLayoutRef.current = normalizedLayout;

  const visibleColumns = normalizedLayout.columns.filter((c) => c.visible);
  const lastVisibleColId = visibleColumns[visibleColumns.length - 1]?.id;

  const isDefaultFitLayout = useMemo(
    () => isDefaultMuridTableLayout(normalizedLayout),
    [normalizedLayout],
  );

  const totalTableWidthPx = useMemo(
    () => visibleColumns.reduce((sum, col) => sum + col.widthPx, 0),
    [visibleColumns],
  );

  const commitLayout = (next: MuridTableLayoutConfig): void => {
    latestLayoutRef.current = next;
    onLayoutChangeRef.current?.(next);
  };

  const updateColumns = (
    updater: (cols: MuridTableColumnConfig[]) => MuridTableColumnConfig[],
  ): void => {
    if (!onLayoutChangeRef.current) return;
    commitLayout({
      columns: updater(latestLayoutRef.current.columns),
    });
  };

  const handleToggleColumnVisible = (colId: string): void => {
    if (colId === 'nama') return;
    updateColumns((cols) =>
      cols.map((c) => (c.id === colId ? { ...c, visible: !c.visible } : c)),
    );
  };

  const handleRenameColumn = (colId: string, label: string): void => {
    updateColumns((cols) =>
      cols.map((c) => (c.id === colId ? { ...c, label } : c)),
    );
  };

  const handleAddCustomColumn = (): void => {
    const trimmed = newColumnLabel.trim();
    if (!trimmed || !onLayoutChangeRef.current) return;
    const id = `custom_${trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '')}_${Date.now().toString(36)}`;

    updateColumns((cols) => [
      ...cols,
      {
        id,
        label: trimmed,
        visible: true,
        widthPx: 120,
        isCustom: true,
      },
    ]);
    setNewColumnLabel('');
  };

  const handleRemoveCustomColumn = (colId: string): void => {
    updateColumns((cols) => cols.filter((c) => c.id !== colId));
  };

  const reorderByIds = (sourceId: string, targetId: string): void => {
    if (!sourceId || !targetId || sourceId === targetId) return;
    updateColumns((cols) => {
      const fromIdx = cols.findIndex((c) => c.id === sourceId);
      const toIdx = cols.findIndex((c) => c.id === targetId);
      if (fromIdx < 0 || toIdx < 0) return cols;
      const next = [...cols];
      const [moved] = next.splice(fromIdx, 1);
      if (!moved) return cols;
      next.splice(toIdx, 0, moved);
      return next;
    });
  };

  const startResizeColumn = (
    event: React.PointerEvent<HTMLDivElement>,
    col: MuridTableColumnConfig,
  ): void => {
    event.preventDefault();
    event.stopPropagation();

    const startX = event.clientX;
    const startWidth = col.widthPx;
    const target = event.currentTarget;
    target.setPointerCapture?.(event.pointerId);

    const handlePointerMove = (moveEvent: PointerEvent): void => {
      const delta = moveEvent.clientX - startX;
      const nextWidth = Math.max(
        36,
        Math.min(520, Math.round(startWidth + delta)),
      );
      updateColumns((cols) =>
        cols.map((c) => (c.id === col.id ? { ...c, widthPx: nextWidth } : c)),
      );
    };

    const cleanup = (): void => {
      target.releasePointerCapture?.(event.pointerId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', cleanup);
      window.removeEventListener('pointercancel', cleanup);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', cleanup);
    window.addEventListener('pointercancel', cleanup);
  };

  const startColumnDrag = (
    event: React.PointerEvent<HTMLElement>,
    colId: string,
  ): void => {
    event.preventDefault();
    event.stopPropagation();

    setActiveDragColId(colId);
    setDropTargetColId(colId);

    let currentTargetId: string | null = colId;

    const findTargetColAt = (clientX: number, clientY: number): string | null => {
      if (typeof document !== 'undefined') {
        const hit = document.elementFromPoint(clientX, clientY);
        const th = hit?.closest<HTMLTableCellElement>('th[data-col-id]');
        if (th?.dataset.colId) {
          return th.dataset.colId;
        }
      }

      const row = headerRowRef.current;
      if (!row) return null;
      const thElements = Array.from(
        row.querySelectorAll<HTMLTableCellElement>('th[data-col-id]'),
      );
      for (const th of thElements) {
        const rect = th.getBoundingClientRect();
        if (clientX >= rect.left && clientX <= rect.right) {
          return th.dataset.colId ?? null;
        }
      }
      return null;
    };

    const handlePointerMove = (moveEvent: PointerEvent): void => {
      const overId = findTargetColAt(moveEvent.clientX, moveEvent.clientY);
      if (overId && overId !== currentTargetId) {
        currentTargetId = overId;
        setDropTargetColId(overId);
      }
    };

    const finishDrag = (): void => {
      if (currentTargetId && currentTargetId !== colId) {
        reorderByIds(colId, currentTargetId);
      }
      setActiveDragColId(null);
      setDropTargetColId(null);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
  };

  const handleConfirmDelete = (): void => {
    if (!pendingDeleteStudent || !onDeleteMurid) {
      setPendingDeleteStudent(null);
      return;
    }
    const target = pendingDeleteStudent;
    setPendingDeleteStudent(null);
    void onDeleteMurid(target);
  };

  const activeDragCol = visibleColumns.find((c) => c.id === activeDragColId);

  return (
    <div className={`w-full min-w-0 space-y-2.5 ${className}`.trim()}>
      {isEditing && onLayoutChange ? (
        <div
          role="group"
          aria-label={`Tetapan lajur jadual ${kelasLabel}`}
          className="space-y-2.5 rounded-[var(--neu-border-radius-sm)] border border-slate-300/80 bg-white/85 p-3 text-xs text-slate-700 shadow-inner"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-800">Lajur dipaparkan:</span>
            {normalizedLayout.columns.map((col) => {
              const isNameCol = col.id === 'nama' || col.builtInKey === 'nama';
              return (
                <label
                  key={col.id}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--neu-border-radius-sm)] border border-slate-200 bg-slate-50/90 px-2 py-1 transition hover:bg-slate-100"
                >
                  <input
                    type="checkbox"
                    checked={col.visible}
                    disabled={isNameCol}
                    onChange={() => handleToggleColumnVisible(col.id)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 disabled:opacity-60"
                  />
                  <span>{col.label}</span>
                  {col.isCustom ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemoveCustomColumn(col.id);
                      }}
                      aria-label={`Buang lajur ${col.label}`}
                      className="ml-0.5 text-[11px] font-semibold text-rose-600 hover:text-rose-800"
                    >
                      ×
                    </button>
                  ) : null}
                </label>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={newColumnLabel}
              onChange={(e) => setNewColumnLabel(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustomColumn();
                }
              }}
              placeholder="Nama column baharu (cth: Kehadiran)"
              aria-label="Nama column baharu"
              className="min-w-[12rem] flex-1 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-slate-500 focus:outline-none sm:max-w-xs"
            />
            <button
              type="button"
              onClick={handleAddCustomColumn}
              className="inline-flex items-center gap-1 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 transition hover:bg-slate-100"
            >
              <PlusAddIcon />
              <span>Tambah Column</span>
            </button>

            <span
              role="button"
              tabIndex={0}
              onPointerDown={(e) => {
                const sourceId = activeDragColId ?? visibleColumns[0]?.id;
                if (sourceId) startColumnDrag(e, sourceId);
              }}
              aria-label="Drag untuk ubah posisi column"
              title="Drag pada tajuk jadual atau di sini untuk ubah posisi column"
              className="inline-flex cursor-grab touch-none items-center rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-normal text-slate-600 transition hover:bg-slate-100 active:cursor-grabbing"
            >
              {activeDragCol
                ? `Drag: ${activeDragCol.label}`
                : 'Drag untuk ubah posisi column'}
            </span>
          </div>
        </div>
      ) : null}

      {students.length > 0 ? (
        <div
          className={`w-full rounded-[var(--neu-border-radius-md)] border border-slate-300/90 bg-white/95 shadow-[2px_2px_8px_rgba(15,23,42,0.06)] ${
            isDefaultFitLayout ? 'overflow-x-hidden' : 'overflow-x-auto'
          }`}
        >
          <table
            aria-label={`Jadual Murid ${kelasLabel}`}
            style={
              isDefaultFitLayout
                ? { width: '100%', minWidth: '100%' }
                : { width: `${totalTableWidthPx}px`, minWidth: '100%' }
            }
            className="max-sm:uni-font-tiny table-fixed border-collapse text-left text-xs text-slate-900"
          >
            <colgroup>
              {visibleColumns.map((col) => {
                const widthPct =
                  totalTableWidthPx > 0
                    ? `${(col.widthPx / totalTableWidthPx) * 100}%`
                    : undefined;
                return (
                  <col
                    key={col.id}
                    style={{
                      width: isDefaultFitLayout
                        ? widthPct
                        : `${col.widthPx}px`,
                    }}
                  />
                );
              })}
            </colgroup>
            <thead>
              <tr
                ref={headerRowRef}
                style={{ backgroundColor: headerBgColor }}
                className="border-b border-slate-300/90 text-slate-900"
              >
                {visibleColumns.map((col) => {
                  const isDraggingThis = activeDragColId === col.id;
                  const isDropTarget =
                    activeDragColId !== null &&
                    dropTargetColId === col.id &&
                    activeDragColId !== col.id;

                  return (
                    <th
                      key={col.id}
                      data-col-id={col.id}
                      onPointerDown={
                        isEditing
                          ? (e) => {
                              const target = e.target as HTMLElement;
                              if (
                                target.closest('input, button, [role="separator"]')
                              ) {
                                return;
                              }
                              startColumnDrag(e, col.id);
                            }
                          : undefined
                      }
                      className={`relative select-none border-r border-slate-300/80 px-1 py-2 font-medium last:border-r-0 ${
                        col.builtInKey === 'bil' ||
                        col.builtInKey === 'markah' ||
                        col.builtInKey === 'tp'
                          ? 'text-center'
                          : 'text-left'
                      } ${isEditing ? 'cursor-grab touch-none active:cursor-grabbing' : ''} ${
                        isDraggingThis ? 'opacity-60' : ''
                      } ${
                        isDropTarget ? 'ring-2 ring-inset ring-emerald-600' : ''
                      }`}
                    >
                      {isEditing ? (
                        <input
                          type="text"
                          value={col.label}
                          onChange={(e) =>
                            handleRenameColumn(col.id, e.target.value)
                          }
                          aria-label={`Tajuk lajur ${col.label}`}
                          className="w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300/90 bg-white/95 px-1 py-0.5 text-xs font-medium text-slate-900 focus:border-slate-500 focus:outline-none"
                        />
                      ) : (
                        <span className="block truncate">{col.label}</span>
                      )}

                      <div
                        role="separator"
                        aria-orientation="vertical"
                        aria-label={`Ubah lebar lajur ${col.label}`}
                        title="Seret untuk ubah lebar"
                        onPointerDown={(e) => startResizeColumn(e, col)}
                        className="absolute top-0 right-0 h-full w-2.5 cursor-col-resize touch-none bg-transparent transition hover:bg-emerald-500/45"
                      />
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/90">
              {students.map((murid, index) => {
                const draft =
                  draftsByStudentId[murid.id] ?? buildMuridDraft(murid);

                return (
                  <tr
                    key={murid.id}
                    className="align-middle transition-colors hover:bg-slate-50/80"
                  >
                    {visibleColumns.map((col) => {
                      const isLastVisible = col.id === lastVisibleColId;

                      if (col.builtInKey === 'bil') {
                        return (
                          <td
                            key={col.id}
                            className="border-r border-slate-200/90 px-1 py-2 text-center font-medium text-slate-500 last:border-r-0"
                          >
                            {index + 1}
                          </td>
                        );
                      }

                      if (col.builtInKey === 'nama') {
                        return (
                          <td
                            key={col.id}
                            className="border-r border-slate-200/90 px-1.5 py-1.5 font-medium text-slate-900 break-words last:border-r-0"
                          >
                            {isEditing ? (
                              <input
                                type="text"
                                value={draft.nama}
                                onChange={(e) =>
                                  onChangeDraftField?.(
                                    murid.id,
                                    'nama',
                                    e.target.value,
                                  )
                                }
                                aria-label={`Nama murid ${index + 1}`}
                                className="w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1.5 py-1 text-xs text-slate-900 focus:border-slate-500 focus:outline-none"
                              />
                            ) : (
                              <span className="break-words">{murid.nama}</span>
                            )}
                          </td>
                        );
                      }

                      if (col.builtInKey === 'markah') {
                        return (
                          <td
                            key={col.id}
                            className="border-r border-slate-200/90 px-1 py-1.5 text-center break-words last:border-r-0"
                          >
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
                                className="w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-1 text-center text-xs tabular-nums text-slate-900 focus:border-slate-500 focus:outline-none"
                              />
                            ) : (
                              <span className="inline-flex rounded-full bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-700">
                                {murid.markah ?? '-'}
                              </span>
                            )}
                          </td>
                        );
                      }

                      if (col.builtInKey === 'id') {
                        return (
                          <td
                            key={col.id}
                            className="border-r border-slate-200/90 px-1 py-1.5 font-mono text-[11px] text-slate-700 break-all last:border-r-0"
                          >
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
                                className="w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-1 font-mono text-[11px] text-slate-900 focus:border-slate-500 focus:outline-none"
                              />
                            ) : (
                              <span>{murid.noKadPengenalanOrId ?? '-'}</span>
                            )}
                          </td>
                        );
                      }

                      if (col.builtInKey === 'tp') {
                        return (
                          <td
                            key={col.id}
                            className="border-r border-slate-200/90 px-1 py-1.5 text-center break-words last:border-r-0"
                          >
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
                                className="w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-1 text-center text-xs text-slate-900 focus:border-slate-500 focus:outline-none"
                              />
                            ) : (
                              <span className="inline-flex rounded-[var(--neu-border-radius-sm)] border border-slate-200 bg-slate-50 px-1 py-0.5 text-[11px] font-medium text-slate-800">
                                {murid.tahapPenguasaan ?? '-'}
                              </span>
                            )}
                          </td>
                        );
                      }

                      const customValue =
                        col.builtInKey === 'catatan'
                          ? draft.catatan
                          : (draft.customFields[col.id] ?? '');

                      return (
                        <td
                          key={col.id}
                          className="border-r border-slate-200/90 px-1.5 py-1.5 text-slate-700 last:border-r-0"
                        >
                          <div className="flex min-w-0 items-center justify-between gap-1">
                            <div className="min-w-0 flex-1 break-words">
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={customValue}
                                  onChange={(e) =>
                                    onChangeDraftField?.(
                                      murid.id,
                                      col.builtInKey === 'catatan'
                                        ? 'catatan'
                                        : `custom:${col.id}`,
                                      e.target.value,
                                    )
                                  }
                                  aria-label={`${col.label} murid ${index + 1}`}
                                  className="w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1.5 py-1 text-xs text-slate-900 focus:border-slate-500 focus:outline-none"
                                />
                              ) : (
                                <span>{customValue || '-'}</span>
                              )}
                            </div>

                            {isEditing && isLastVisible && onDeleteMurid ? (
                              <button
                                type="button"
                                onClick={() => setPendingDeleteStudent(murid)}
                                aria-label={`Padam murid ${murid.nama}`}
                                title="Padam"
                                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--neu-border-radius-sm)] border border-rose-200 bg-rose-50/90 text-rose-600 transition hover:border-rose-300 hover:bg-rose-100 focus:outline-none"
                              >
                                <TrashRemoveIcon />
                              </button>
                            ) : null}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
            {isEditing && onAddRow ? (
              <tfoot>
                <tr>
                  <td
                    colSpan={Math.max(visibleColumns.length, 1)}
                    className="border-t border-slate-200 bg-slate-50/85 px-2 py-1.5 text-center"
                  >
                    <button
                      type="button"
                      onClick={onAddRow}
                      aria-label={`Tambah baris murid ${kelasLabel}`}
                      title="Tambah Baris Murid"
                      className="inline-flex h-7 w-8 items-center justify-center rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none"
                    >
                      <PlusAddIcon />
                    </button>
                  </td>
                </tr>
              </tfoot>
            ) : null}
          </table>
        </div>
      ) : (
        <div className="space-y-2 rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/85 px-4 py-5 text-center text-xs text-slate-500">
          <p className="m-0">{emptyText}</p>
          {isEditing && onAddRow ? (
            <button
              type="button"
              onClick={onAddRow}
              aria-label={`Tambah baris murid ${kelasLabel}`}
              title="Tambah Baris Murid"
              className="inline-flex h-7 w-8 items-center justify-center rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-100 focus:outline-none"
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