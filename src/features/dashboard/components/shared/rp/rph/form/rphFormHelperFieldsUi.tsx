// src/features/dashboard/components/shared/rp/rph/form/rphFormHelperFieldsUi.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RphTopFieldMeta } from "./top-helper/rphTopFields";
import type { RphMidFieldMeta } from "./mid-helper/rphMidFields";
import type { RphBotFieldMeta } from "./bot-helper/rphBotFields";
import {
  formatNumberedSubItems,
  normalizeTemaComparable,
} from "./rphFormHelperTemaTrace";
import type { DropdownOptionItem } from "./rphFormHelperTimeAndClass";

const MANUAL_ENTRY_SENTINEL = "__MANUAL_ENTRY__";

export type SelectableDropdownOption = DropdownOptionItem & {
  disabled?: boolean;
};

function DropdownTriangleIcon() {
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

function formatIsoDateToDdMmYy(isoDate: string): string {
  const trimmed = isoDate.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return trimmed;
  }
  const [, year, month, day] = match;
  if (!year || !month || !day) {
    return trimmed;
  }
  return `${day}/${month}/${year.slice(-2)}`;
}

export interface RphFieldInputProps<
  TField extends { key: string; label: string; placeholder: string },
> {
  field: TField;
  value?: string;
  error?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export type RphTopInputProps = RphFieldInputProps<RphTopFieldMeta>;
export type RphMidInputProps = RphFieldInputProps<RphMidFieldMeta>;
export type RphBotInputProps = RphFieldInputProps<RphBotFieldMeta>;

export interface RphTopSlotProps {
  field: RphTopFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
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

export function useRowSyncedTextareaHeight(
  ref: React.RefObject<HTMLTextAreaElement | null>,
  value?: string,
) {
  const syncWithRowHeight = useCallback(() => {
    const el = ref.current;
    if (!el) return;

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

export function renderFieldError(
  error?: string,
  showErrors = true,
): React.ReactNode {
  if (!showErrors || !error) {
    return null;
  }
  return (
    <span
      role="alert"
      className="mt-0.5 block max-w-full break-words px-[0.25rem] font-normal leading-tight text-red-600"
    >
      {error}
    </span>
  );
}

function TraceIconSvg({ className = "h-6 w-6 sm:h-7 sm:w-7" }: { className?: string }) {
  const gradientId = React.useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="2.5"
          y1="2.5"
          x2="17.5"
          y2="17.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <path
        d="M9.2 3.2L10.6 7.4L14.8 8.8L10.6 10.2L9.2 14.4L7.8 10.2L3.6 8.8L7.8 7.4L9.2 3.2Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M15.2 2.8L15.8 4.6L17.6 5.2L15.8 5.8L15.2 7.6L14.6 5.8L12.8 5.2L14.6 4.6L15.2 2.8Z"
        fill="#8b5cf6"
      />
      <path
        d="M14.5 12.6L15 14L16.4 14.5L15 15L14.5 16.4L14 15L12.6 14.5L14 14L14.5 12.6Z"
        fill="#ec4899"
      />
    </svg>
  );
}

export interface MultiLineDropdownFieldProps {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  hasTraceError?: boolean;
  options: DropdownOptionItem[];
  emptyPlaceholder: string;
  disabled?: boolean;
  onChange: (value: string) => void;
  onTrace?: () => void | Promise<void>;
  isTracing?: boolean;
  className?: string;
}

export function MultiLineDropdownField({
  name,
  label,
  placeholder,
  value,
  error,
  hasTraceError = false,
  options,
  emptyPlaceholder,
  disabled = false,
  onChange,
  onTrace,
  isTracing = false,
  className = "",
}: MultiLineDropdownFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen]);

  const borderStateClass = error
    ? "border border-red-600 focus-within:border-red-600"
    : "border border-slate-200 focus-within:border-slate-400";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";
  const inputTextColorClass = hasTraceError
    ? "text-red-600 placeholder:text-red-400"
    : "text-slate-900";

  return (
    <div
      ref={containerRef}
      className="relative flex w-full min-w-0 max-w-full flex-col bg-white p-0.5"
    >
      <div className="flex w-full min-w-0 max-w-full items-stretch gap-2">
        <div
          className={`flex min-h-[2.75em] min-w-0 flex-1 items-center rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.25rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]`}
        >
          <textarea
            ref={textareaRef}
            name={name}
            aria-label={label}
            aria-invalid={Boolean(error)}
            aria-disabled={disabled}
            disabled={disabled}
            readOnly={disabled}
            placeholder={placeholder || emptyPlaceholder}
            rows={2}
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              requestAnimationFrame(syncHeight);
            }}
            style={{ fontFamily: "var(--neu-font-family)" }}
            className={`min-h-[2.5em] min-w-0 flex-1 resize-none whitespace-pre-line bg-transparent text-left font-normal leading-snug focus:outline-none ${inputTextColorClass} ${className}`.trim()}
          />

          {options.length > 0 && (
            <button
              type="button"
              name={`${name}Select`}
              aria-label={`${label} pilihan`}
              aria-expanded={isOpen}
              disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  setIsOpen((prev) => !prev);
                }
              }}
              className="ml-1 shrink-0 px-1 py-0.5 text-xs text-slate-500 transition-colors hover:text-slate-800 focus:outline-none disabled:cursor-not-allowed"
            >
              ▼
            </button>
          )}
        </div>

        {onTrace && (
          <button
            type="button"
            name={`${name}Trace`}
            aria-label={
              isTracing
                ? "Tracing kemajuan tema dari RPT"
                : "Trace kemajuan tema dari RPT"
            }
            title={
              isTracing
                ? "Tracing kemajuan tema berdasarkan RPT..."
                : "Trace kemajuan tema berdasarkan RPT"
            }
            disabled={disabled || isTracing}
            onClick={() => {
              setIsOpen(false);
              void onTrace();
            }}
            style={{ fontFamily: "var(--neu-font-family)" }}
            className="ml-auto inline-flex min-h-[2.25em] shrink-0 items-center justify-center rounded-[0.25rem] border border-indigo-200 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 px-2.5 py-1 font-normal text-indigo-950 transition-colors hover:border-indigo-300 hover:from-indigo-100 hover:via-purple-100 hover:to-pink-100 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-[2.75em] sm:px-3.5 sm:py-1.5"
          >
            <TraceIconSvg
              className={`h-6 w-6 shrink-0 sm:h-7 sm:w-7 ${isTracing ? "animate-pulse" : ""}`.trim()}
            />
          </button>
        )}
      </div>

      {isOpen && options.length > 0 && (
        <div
          role="listbox"
          aria-label={`${label} pilihan`}
          className="absolute left-0 top-full z-30 mt-0.5 max-h-72 w-full min-w-[16rem] overflow-y-auto rounded-[0.25rem] border border-slate-300 bg-white shadow-lg"
        >
          <button
            type="button"
            onClick={() => {
              onChange("");
              setIsOpen(false);
            }}
            className="block w-full border-b border-slate-100 px-3 py-2 text-left text-slate-500 hover:bg-slate-50"
          >
            {emptyPlaceholder}
          </button>

          {options.map((opt, idx) => {
            const isSelected =
              normalizeTemaComparable(opt.value) ===
              normalizeTemaComparable(value);
            return (
              <button
                key={`${opt.value}-${idx}`}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`block w-full border-b border-slate-100 px-3 py-2 text-left transition-colors ${
                  isSelected
                    ? "bg-blue-50 text-slate-900"
                    : "bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                <div className="whitespace-pre-line break-words font-normal leading-snug text-slate-900">
                  {opt.label}
                </div>
                {opt.subLabel && (
                  <div className="mt-0.5 whitespace-pre-line break-words font-normal leading-snug text-slate-700">
                    {opt.subLabel}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export interface SelectableOrManualFieldProps {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  options: SelectableDropdownOption[];
  emptyPlaceholder: string;
  allowManual?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSelectOption?: (option: SelectableDropdownOption) => void;
  minHeightClass?: string;
  className?: string;
}

export function SelectableOrManualField({
  name,
  label,
  placeholder,
  value,
  error,
  options,
  emptyPlaceholder,
  allowManual = true,
  disabled = false,
  onChange,
  onSelectOption,
  minHeightClass = "min-h-[2em]",
  className = "",
}: SelectableOrManualFieldProps) {
  const hasMatchInOptions = useMemo(
    () =>
      Boolean(value.trim()) &&
      options.some((opt) => opt.value === value || opt.label === value),
    [options, value],
  );

  const [forceManual, setForceManual] = useState(false);
  const showManualInput =
    allowManual &&
    (forceManual ||
      (Boolean(value.trim()) && !hasMatchInOptions) ||
      options.length === 0);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border border-slate-200 focus:border-slate-400";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";

  return (
    <div className="flex w-full min-w-0 max-w-full flex-col gap-1 bg-white p-0.5">
      {options.length > 0 && (
        <div className="relative flex w-full min-w-0 max-w-full items-center">
          <select
            name={`${name}Select`}
            aria-label={label}
            aria-invalid={Boolean(error)}
            aria-disabled={disabled}
            disabled={disabled}
            value={showManualInput ? MANUAL_ENTRY_SENTINEL : value}
            onChange={(e) => {
              const next = e.target.value;
              if (allowManual && next === MANUAL_ENTRY_SENTINEL) {
                setForceManual(true);
                return;
              }
              setForceManual(false);
              onChange(next);
              const matched = options.find((opt) => opt.value === next);
              if (matched) {
                onSelectOption?.(matched);
              }
            }}
            style={{ fontFamily: "var(--neu-font-family)" }}
            className={`block ${minHeightClass} w-full min-w-0 max-w-full appearance-none rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} py-[0.125rem] pr-5 pl-[0.25rem] text-left font-normal leading-tight focus:outline-none sm:py-[0.1875rem] sm:pr-7 sm:pl-[0.5rem] ${className}`.trim()}
          >
            <option value="">{emptyPlaceholder}</option>
            {options.map((opt, idx) => (
              <option
                key={`${opt.value}-${idx}`}
                value={opt.value}
                disabled={Boolean(opt.disabled)}
              >
                {opt.subLabel ? `${opt.label} (${opt.subLabel})` : opt.label}
              </option>
            ))}
            {allowManual && (
              <option value={MANUAL_ENTRY_SENTINEL}>Taip manual...</option>
            )}
          </select>
          <span className="pointer-events-none absolute right-1.5 flex items-center sm:right-2">
            <DropdownTriangleIcon />
          </span>
        </div>
      )}

      {showManualInput && (
        <input
          type="text"
          name={name}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-disabled={disabled}
          disabled={disabled}
          readOnly={disabled}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={`block min-h-[2em] w-full min-w-0 max-w-full rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.25rem] py-[0.125rem] text-left font-normal leading-tight focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim()}
        />
      )}
    </div>
  );
}

export function RphTopFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
  disabled = false,
}: RphTopInputProps) {
  const datePickerRef = useRef<HTMLInputElement | null>(null);
  const isDateInput = field.inputType === "date";
  const isDateOrTimeInput =
    field.inputType === "date" || field.inputType === "time";
  const resolvedPlaceholder = field.key === "subjek" ? "" : field.placeholder;
  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";
  const responsiveSpacingClass = isDateOrTimeInput
    ? "appearance-none px-[0.2rem] py-[0.125rem] text-[0.75rem] tracking-tight sm:appearance-none sm:px-[0.5rem] sm:py-[0.1875rem] sm:text-sm sm:tracking-normal"
    : "px-[0.25rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]";
  const sharedClass = `box-border block min-h-[2em] w-full min-w-0 max-w-full overflow-hidden rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} ${responsiveSpacingClass} text-left font-normal leading-tight focus:outline-none [&::-webkit-datetime-edit]:float-left [&::-webkit-datetime-edit]:justify-start [&::-webkit-datetime-edit]:text-left [&::-webkit-date-and-time-value]:text-left ${className}`.trim();

  if (isDateInput) {
    const currentIso = value ?? "";
    const formattedDisplay = currentIso ? formatIsoDateToDdMmYy(currentIso) : "";

    const openNativeDatePicker = () => {
      if (disabled) return;
      const inputEl = datePickerRef.current;
      if (!inputEl) return;
      try {
        if (typeof inputEl.showPicker === "function") {
          inputEl.showPicker();
          return;
        }
      } catch {
        // Fallback to focus on browsers that block showPicker()
      }
      inputEl.focus();
    };

    return (
      <div
        onClick={openNativeDatePicker}
        className={`relative box-border flex min-h-[2em] w-full min-w-0 max-w-full cursor-pointer items-center justify-start rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} ${responsiveSpacingClass} ${className}`.trim()}
      >
        <span
          style={{
            fontFamily: "var(--neu-font-family)",
            textAlign: "left",
          }}
          className={`pointer-events-none block w-full min-w-0 flex-1 truncate text-left font-normal leading-tight ${
            formattedDisplay ? "text-slate-900" : "text-slate-400"
          }`}
        >
          {formattedDisplay || resolvedPlaceholder || "dd/mm/yy"}
        </span>

        <input
          ref={datePickerRef}
          type="date"
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          aria-disabled={disabled}
          disabled={disabled}
          readOnly={disabled}
          value={currentIso}
          onChange={(e) => onChange?.(e.target.value)}
          style={{
            fontFamily: "var(--neu-font-family)",
            textAlign: "left",
          }}
          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
      </div>
    );
  }

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type={field.inputType}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        aria-disabled={disabled}
        disabled={disabled}
        readOnly={disabled}
        placeholder={resolvedPlaceholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{
          fontFamily: "var(--neu-font-family)",
          textAlign: "left",
          minWidth: 0,
          maxWidth: "100%",
        }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type={field.inputType}
      name={field.key}
      aria-label={field.label}
      aria-disabled={disabled}
      disabled={disabled}
      readOnly={disabled}
      placeholder={resolvedPlaceholder}
      style={{
        fontFamily: "var(--neu-font-family)",
        textAlign: "left",
        minWidth: 0,
        maxWidth: "100%",
      }}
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
  disabled = false,
}: RphMidInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";
  const sharedClass = `block min-h-[3.5em] w-full min-w-0 max-w-full resize-none overflow-hidden whitespace-pre-line rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (field.inputType === "textarea") {
    if (value !== undefined || onChange !== undefined) {
      return (
        <textarea
          ref={textareaRef}
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          disabled={disabled}
          readOnly={disabled}
          placeholder={field.placeholder}
          rows={1}
          value={value ?? ""}
          onChange={(e) => {
            onChange?.(e.target.value);
            requestAnimationFrame(syncHeight);
          }}
          onBlur={(e) => {
            const formatted = formatNumberedSubItems(e.target.value);
            if (formatted !== e.target.value) {
              onChange?.(formatted);
            }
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
        disabled={disabled}
        readOnly={disabled}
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
        disabled={disabled}
        readOnly={disabled}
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
      disabled={disabled}
      readOnly={disabled}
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
  disabled = false,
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
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const stateSurfaceClass = disabled
    ? "cursor-not-allowed bg-slate-50 text-slate-700"
    : "bg-white text-slate-900";
  const sharedClass = `block ${defaultMinHeightClass} w-full min-w-0 max-w-full resize-none overflow-hidden whitespace-pre-line rounded-[0.25rem] ${borderStateClass} ${stateSurfaceClass} px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        disabled={disabled}
        readOnly={disabled}
        placeholder={field.placeholder}
        rows={1}
        value={value ?? ""}
        onChange={(e) => {
          onChange?.(e.target.value);
          requestAnimationFrame(syncHeight);
        }}
        onBlur={(e) => {
          if (field.key === "aktivitiPdpc") {
            const formatted = formatNumberedSubItems(e.target.value);
            if (formatted !== e.target.value) {
              onChange?.(formatted);
            }
          }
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
      disabled={disabled}
      readOnly={disabled}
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
    disabled?: boolean;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});
  const isDisabled = Boolean(options?.disabled);

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
      disabled: isDisabled,
    });
  }

  return (
    <RphTopFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
      disabled={isDisabled}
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