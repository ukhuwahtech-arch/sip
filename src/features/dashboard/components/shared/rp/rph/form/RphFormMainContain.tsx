// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
"use client";

import React, { useCallback, useEffect, useRef } from "react";
import {
  RPH_TOP_FIELDS,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopValues,
} from "./top-helper/rphTopFields";
import type { RphTopPullFetcher } from "./top-helper/rphTopPull";
import { useRphTopTable } from "./top-helper/useRphTopTable";
import {
  RPH_MID_FIELDS,
  type RphMidFieldKey,
  type RphMidFieldMeta,
  type RphMidValues,
} from "./mid-helper/rphMidFields";
import type { RphMidPullFetcher } from "./mid-helper/rphMidPull";
import { useRphMidTable } from "./mid-helper/useRphMidTable";
import {
  RPH_BOT_FIELDS,
  type RphBotFieldKey,
  type RphBotFieldMeta,
  type RphBotValues,
} from "./bot-helper/rphBotFields";
import type { RphBotPullFetcher } from "./bot-helper/rphBotPull";
import { useRphBotTable } from "./bot-helper/useRphBotTable";

export interface RphFieldInputProps<
  TField extends { key: string; label: string; placeholder: string },
> {
  field: TField;
  value?: string;
  error?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export type RphTopInputProps = RphFieldInputProps<RphTopFieldMeta>;
export type RphMidInputProps = RphFieldInputProps<RphMidFieldMeta>;
export type RphBotInputProps = RphFieldInputProps<RphBotFieldMeta>;

export interface RphTopSlotProps {
  field: RphTopFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphMidSlotProps {
  field: RphMidFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphBotSlotProps {
  field: RphBotFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export type {
  RphTopFieldKey,
  RphTopFieldMeta,
  RphTopValues,
  RphMidFieldKey,
  RphMidFieldMeta,
  RphMidValues,
  RphBotFieldKey,
  RphBotFieldMeta,
  RphBotValues,
};

export { RPH_TOP_FIELDS, RPH_MID_FIELDS, RPH_BOT_FIELDS };

export type RphTableFieldKey =
  | RphTopFieldKey
  | RphMidFieldKey
  | RphBotFieldKey;

export type RphTableFieldMeta =
  | RphTopFieldMeta
  | RphMidFieldMeta
  | RphBotFieldMeta;

export interface RphTableSlotProps {
  field: RphTableFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphFormMainContainProps {
  className?: string;
  headerColor?: string;
  showErrors?: boolean;
  initialTopValues?: Partial<RphTopValues>;
  initialMidValues?: Partial<RphMidValues>;
  initialBotValues?: Partial<RphBotValues>;
  topFetcher?: RphTopPullFetcher;
  midFetcher?: RphMidPullFetcher;
  botFetcher?: RphBotPullFetcher;
  renderFieldSlot?: (props: RphTableSlotProps) => React.ReactNode;
  renderTopSlot?: (props: RphTopSlotProps) => React.ReactNode;
  renderMidSlot?: (props: RphMidSlotProps) => React.ReactNode;
  renderBotSlot?: (props: RphBotSlotProps) => React.ReactNode;
}

export const RPH_TABLE_FIELDS: readonly RphTableFieldMeta[] = [
  ...RPH_TOP_FIELDS,
  ...RPH_MID_FIELDS,
  ...RPH_BOT_FIELDS,
] as const;

function useRowSyncedTextareaHeight(
  ref: React.RefObject<HTMLTextAreaElement | null>,
  value?: string,
) {
  const syncWithRowHeight = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    // Reset inline height so CSS min-h-[...] applies when empty or short
    el.style.height = "";
    if (el.scrollHeight > el.clientHeight) {
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [ref]);

  useEffect(() => {
    syncWithRowHeight();
  }, [syncWithRowHeight, value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const rowEl = el.closest("tr") ?? el.parentElement;
    if (!rowEl) return;

    const observer = new ResizeObserver(() => {
      syncWithRowHeight();
    });
    observer.observe(rowEl);

    return () => {
      observer.disconnect();
    };
  }, [ref, syncWithRowHeight]);

  return syncWithRowHeight;
}

function renderFieldError(error?: string, showErrors = true): React.ReactNode {
  if (!showErrors || !error) {
    return null;
  }
  return (
    <span
      role="alert"
      className="mt-0.5 block max-w-full break-words px-[0.25rem] text-[0.65rem] leading-tight text-red-600 sm:text-[0.8rem]"
    >
      {error}
    </span>
  );
}

export function RphTopFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphTopInputProps) {
  const borderStateClass = error
    ? "border-red-600 focus:border-red-600"
    : "border-black focus:border-black";
  const sharedClass = `block w-full min-w-0 max-w-full overflow-hidden rounded-[0.25rem] border ${borderStateClass} bg-white px-[0.25rem] py-[0.125rem] text-[0.7rem] leading-tight text-slate-900 focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] sm:text-[1rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type={field.inputType}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type={field.inputType}
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphMidFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphMidInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const borderStateClass = error
    ? "border-red-600 focus:border-red-600"
    : "border-purple-500 focus:border-purple-600";
  const sharedClass = `block min-h-[3.5em] w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] border ${borderStateClass} bg-white px-[0.35rem] py-[0.25rem] text-left align-top text-[0.7rem] leading-snug text-slate-900 placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] sm:text-[1rem] ${className}`.trim();

  if (field.inputType === "textarea") {
    if (value !== undefined || onChange !== undefined) {
      return (
        <textarea
          ref={textareaRef}
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          placeholder={field.placeholder}
          rows={1}
          value={value ?? ""}
          onChange={(e) => {
            onChange?.(e.target.value);
            requestAnimationFrame(syncHeight);
          }}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={sharedClass}
        />
      );
    }

    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        placeholder={field.placeholder}
        rows={1}
        onChange={() => {
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type="text"
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type="text"
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphBotFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphBotInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const defaultMinHeightClass =
    field.key === "aktivitiPdpc"
      ? "min-h-[8em]"
      : field.key === "refleksi"
        ? "min-h-[5em]"
        : "min-h-[3.5em]";

  const borderStateClass = error
    ? "border-red-600 focus:border-red-600"
    : "border-yellow-500 focus:border-yellow-600";
  const sharedClass = `block ${defaultMinHeightClass} w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] border ${borderStateClass} bg-white px-[0.35rem] py-[0.25rem] text-left align-top text-[0.7rem] leading-snug text-slate-900 placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] sm:text-[1rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        rows={1}
        value={value ?? ""}
        onChange={(e) => {
          onChange?.(e.target.value);
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <textarea
      ref={textareaRef}
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      rows={1}
      onChange={() => {
        requestAnimationFrame(syncHeight);
      }}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function renderTopFieldInput(
  field: RphTopFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphTopSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphTopFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function renderMidFieldInput(
  field: RphMidFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphMidSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphMidFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function renderBotFieldInput(
  field: RphBotFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphBotSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphBotFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function RphFormMainContain({
  className = "",
  headerColor = "#f1f5f9",
  showErrors = true,
  initialTopValues,
  initialMidValues,
  initialBotValues,
  topFetcher,
  midFetcher,
  botFetcher,
  renderFieldSlot,
  renderTopSlot,
  renderMidSlot,
  renderBotSlot,
}: RphFormMainContainProps) {
  const topTable = useRphTopTable({
    ...(initialTopValues !== undefined ? { initialValues: initialTopValues } : {}),
    ...(topFetcher !== undefined ? { defaultFetcher: topFetcher } : {}),
  });

  const midTable = useRphMidTable({
    ...(initialMidValues !== undefined ? { initialValues: initialMidValues } : {}),
    ...(midFetcher !== undefined ? { defaultFetcher: midFetcher } : {}),
  });

  const botTable = useRphBotTable({
    ...(initialBotValues !== undefined ? { initialValues: initialBotValues } : {}),
    ...(botFetcher !== undefined ? { defaultFetcher: botFetcher } : {}),
  });

  const namaField = RPH_TOP_FIELDS[0]!;
  const subjekField = RPH_TOP_FIELDS[1]!;
  const kelasField = RPH_TOP_FIELDS[2]!;
  const hariField = RPH_TOP_FIELDS[3]!;
  const tarikhField = RPH_TOP_FIELDS[4]!;
  const masaField = RPH_TOP_FIELDS[5]!;
  const hinggaField = RPH_TOP_FIELDS[6]!;

  const temaBidangTajukField = RPH_MID_FIELDS[0]!;
  const standardKandunganField = RPH_MID_FIELDS[1]!;
  const standardPembelajaranField = RPH_MID_FIELDS[2]!;

  const objektifPembelajaranField = RPH_BOT_FIELDS[0]!;
  const aktivitiPdpcField = RPH_BOT_FIELDS[1]!;
  const refleksiField = RPH_BOT_FIELDS[2]!;

  const resolveTopSlot: ((props: RphTopSlotProps) => React.ReactNode) | undefined =
    renderTopSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveMidSlot: ((props: RphMidSlotProps) => React.ReactNode) | undefined =
    renderMidSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveBotSlot: ((props: RphBotSlotProps) => React.ReactNode) | undefined =
    renderBotSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const rowClass = "h-auto";

  const buildLabelCellClass = (
    borderColorClass: string,
    minHeightClass = "",
  ): string =>
    `w-[8.1em] min-w-0 max-w-full overflow-hidden border ${borderColorClass} p-0 text-left align-top text-[0.7rem] font-medium text-slate-900 transition-colors duration-150 sm:text-[1rem] ${minHeightClass}`.trim();

  const buildValueCellClass = (
    borderColorClass: string,
    minHeightClass = "",
  ): string =>
    `min-w-0 max-w-full overflow-hidden border ${borderColorClass} bg-white p-0 align-top text-[0.7rem] text-slate-900 sm:text-[1rem] ${minHeightClass}`.trim();

  const topLabelClass = buildLabelCellClass("border-black");
  const topValueClass = buildValueCellClass("border-black");
  const midLabelClass = buildLabelCellClass("border-purple-500", "min-h-[3.5em]");
  const midValueClass = buildValueCellClass("border-purple-500", "min-h-[3.5em]");
  const objLabelClass = buildLabelCellClass("border-yellow-500", "min-h-[3.5em]");
  const objValueClass = buildValueCellClass("border-yellow-500", "min-h-[3.5em]");
  const aktivitiLabelClass = buildLabelCellClass("border-yellow-500", "min-h-[8em]");
  const aktivitiValueClass = buildValueCellClass("border-yellow-500", "min-h-[8em]");
  const refleksiLabelClass = buildLabelCellClass("border-yellow-500", "min-h-[5em]");
  const refleksiValueClass = buildValueCellClass("border-yellow-500", "min-h-[5em]");

  const labelInnerClass =
    "flex w-full min-w-0 max-w-full items-start justify-start whitespace-pre-line break-words px-[0.35rem] py-[0.25rem] text-left leading-snug sm:px-[0.5rem] sm:py-[0.3rem]";
  const valueInnerClass =
    "flex w-full min-w-0 max-w-full flex-col items-stretch justify-start overflow-hidden p-[0.125rem] sm:p-0 [&>*:first-child]:w-full [&>*:first-child]:min-w-0 [&>*:first-child]:max-w-full";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };

  const renderTopCell = (field: RphTopFieldMeta) => (
    <div className={valueInnerClass}>
      {renderTopFieldInput(field, {
        value: topTable.values[field.key],
        ...(topTable.errors[field.key] !== undefined
          ? { error: topTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => topTable.setFieldValue(field.key, nextVal),
        ...(resolveTopSlot !== undefined ? { renderSlot: resolveTopSlot } : {}),
      })}
      {renderFieldError(topTable.errors[field.key], showErrors)}
    </div>
  );

  const renderMidCell = (field: RphMidFieldMeta) => (
    <div className={valueInnerClass}>
      {renderMidFieldInput(field, {
        value: midTable.values[field.key],
        ...(midTable.errors[field.key] !== undefined
          ? { error: midTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => midTable.setFieldValue(field.key, nextVal),
        ...(resolveMidSlot !== undefined ? { renderSlot: resolveMidSlot } : {}),
      })}
      {renderFieldError(midTable.errors[field.key], showErrors)}
    </div>
  );

  const renderBotCell = (field: RphBotFieldMeta) => (
    <div className={valueInnerClass}>
      {renderBotFieldInput(field, {
        value: botTable.values[field.key],
        ...(botTable.errors[field.key] !== undefined
          ? { error: botTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => botTable.setFieldValue(field.key, nextVal),
        ...(resolveBotSlot !== undefined ? { renderSlot: resolveBotSlot } : {}),
      })}
      {renderFieldError(botTable.errors[field.key], showErrors)}
    </div>
  );

  const pullErrors = [
    topTable.pullError,
    midTable.pullError,
    botTable.pullError,
  ].filter((msg): msg is string => Boolean(msg));

  const isAnyPulling =
    topTable.isPulling || midTable.isPulling || botTable.isPulling;

  const handlePullAll = async () => {
    await Promise.all([
      topTable.pullTopData(),
      midTable.pullMidData(),
      botTable.pullBotData(),
    ]);
  };

  const handleValidateAll = () => {
    const topRes = topTable.validateTopData();
    const midRes = midTable.validateMidData();
    const botRes = botTable.validateBotData();
    return {
      ok: topRes.ok && midRes.ok && botRes.ok,
      top: topRes.data,
      mid: midRes.data,
      bot: botRes.data,
    };
  };

  const handleResetAll = () => {
    topTable.resetValues();
    midTable.resetValues();
    botTable.resetValues();
  };

  return (
    <div
      data-pulling={isAnyPulling ? "true" : "false"}
      data-pull-count={String(pullErrors.length)}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`w-full min-w-0 max-w-full overflow-hidden border border-green-500 text-[0.7rem] sm:text-[1rem] ${className}`.trim()}
    >
      {showErrors && pullErrors.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-red-300 bg-red-50 px-[0.5rem] py-[0.25rem] text-[0.7rem] text-red-700 sm:text-[0.875rem]"
        >
          {pullErrors.map((msg, idx) => (
            <div key={`${msg}-${idx}`}>{msg}</div>
          ))}
        </div>
      )}

      <div className="w-full min-w-0 max-w-full overflow-x-auto">
        <table
          aria-label="Jadual Rancangan Pengajaran Harian"
          data-has-pull-handler={Boolean(handlePullAll)}
          data-has-validate-handler={Boolean(handleValidateAll)}
          data-has-reset-handler={Boolean(handleResetAll)}
          className="w-full min-w-0 max-w-full table-fixed border-collapse border border-green-500 bg-white text-[0.7rem] text-slate-900 sm:text-[1rem]"
        >
          <colgroup>
            <col className="w-[8.1em]" />
            <col className="min-w-0" />
            <col className="w-[3.75rem] sm:w-[8rem]" />
            <col className="min-w-0" />
          </colgroup>
          <tbody>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{namaField.label}</div>
              </th>
              <td colSpan={3} className={topValueClass}>
                {renderTopCell(namaField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{subjekField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(subjekField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{kelasField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(kelasField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hariField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hariField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{tarikhField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(tarikhField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{masaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(masaField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hinggaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hinggaField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {temaBidangTajukField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(temaBidangTajukField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardKandunganField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardKandunganField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={objLabelClass}>
                <div className={labelInnerClass}>
                  {objektifPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={objValueClass}>
                {renderBotCell(objektifPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={aktivitiLabelClass}>
                <div className={labelInnerClass}>
                  {aktivitiPdpcField.label}
                </div>
              </th>
              <td colSpan={3} className={aktivitiValueClass}>
                {renderBotCell(aktivitiPdpcField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={refleksiLabelClass}>
                <div className={labelInnerClass}>{refleksiField.label}</div>
              </th>
              <td colSpan={3} className={refleksiValueClass}>
                {renderBotCell(refleksiField)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RphFormMainContain;