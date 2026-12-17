// src/features/dashboard/components/shared/rp/rph/form/RphFormTableView.tsx
"use client";

import React from "react";
import { formatNumberedSubItems } from "./rphFormHelperTemaTrace";
import {
  formatInputValueForField,
  type DropdownOptionItem,
  type TeacherClassOption,
} from "./rphFormHelperTimeAndClass";
import {
  MultiLineDropdownField,
  renderBotFieldInput,
  renderFieldError,
  renderMidFieldInput,
  renderTopFieldInput,
  SelectableOrManualField,
  type RphBotSlotProps,
  type RphMidSlotProps,
  type RphTopSlotProps,
} from "./rphFormHelperFieldsUi";
import {
  RPH_TOP_FIELDS,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopValues,
} from "./top-helper/rphTopFields";
import {
  RPH_MID_FIELDS,
  type RphMidFieldKey,
  type RphMidFieldMeta,
  type RphMidValues,
} from "./mid-helper/rphMidFields";
import {
  RPH_BOT_FIELDS,
  type RphBotFieldMeta,
  type RphBotValues,
} from "./bot-helper/rphBotFields";
import {
  buildRphHeaderCellStyle,
  RPH_ROW_CLASS,
  RPH_TABLE_CLASSES,
} from "./rphFormTableStyles";

export interface RphFormTableViewProps {
  headerColor: string;
  showErrors: boolean;
  todayIso: string;
  tarikh?: string;
  currentHari: string;
  autoFetchedTopKeys: ReadonlySet<RphTopFieldKey>;
  topValues: RphTopValues;
  topErrors: Partial<Record<RphTopFieldKey, string>>;
  midValues: RphMidValues;
  midErrors: Partial<Record<RphMidFieldKey, string>>;
  botValues: RphBotValues;
  botErrors: Partial<Record<string, string>>;
  hasLoadedClasses: boolean;
  classOptions: readonly TeacherClassOption[];
  classDropdownItems: readonly DropdownOptionItem[];
  temaDropdownOptions: readonly DropdownOptionItem[];
  skDropdownOptions: readonly DropdownOptionItem[];
  spDropdownOptions: readonly DropdownOptionItem[];
  temaTraceError: string | null;
  isTracingTema: boolean;
  resolveTopSlot?: (props: RphTopSlotProps) => React.ReactNode;
  resolveMidSlot?: (props: RphMidSlotProps) => React.ReactNode;
  resolveBotSlot?: (props: RphBotSlotProps) => React.ReactNode;
  onTopFieldChange: (key: RphTopFieldKey, nextVal: string) => void;
  onSelectClassOption: (cls: TeacherClassOption) => void;
  onMidFieldChange: (key: RphMidFieldKey, nextVal: string) => void;
  onTraceTemaFromRpt: () => void;
  onBotFieldChange: (key: keyof RphBotValues, nextVal: string) => void;
  onPullAll: () => void;
  onValidateAll: () => void;
  onResetAll: () => void;
}

const CONSTRAINED_INPUT_WRAPPER_CLASS =
  "box-border min-w-0 max-w-full [&_input]:box-border [&_input]:w-full [&_input]:min-w-0 [&_input]:max-w-full [&_select]:box-border [&_select]:w-full [&_select]:min-w-0 [&_select]:max-w-full [&_textarea]:box-border [&_textarea]:w-full [&_textarea]:min-w-0 [&_textarea]:max-w-full";

export function RphFormTableView({
  headerColor,
  showErrors,
  todayIso,
  tarikh,
  currentHari,
  autoFetchedTopKeys,
  topValues,
  topErrors,
  midValues,
  midErrors,
  botValues,
  botErrors,
  hasLoadedClasses,
  classOptions,
  classDropdownItems,
  temaDropdownOptions,
  skDropdownOptions,
  spDropdownOptions,
  temaTraceError,
  isTracingTema,
  resolveTopSlot,
  resolveMidSlot,
  resolveBotSlot,
  onTopFieldChange,
  onSelectClassOption,
  onMidFieldChange,
  onTraceTemaFromRpt,
  onBotFieldChange,
  onPullAll,
  onValidateAll,
  onResetAll,
}: RphFormTableViewProps) {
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

  const headerCellStyle = buildRphHeaderCellStyle(headerColor);

  const renderTopCell = (field: RphTopFieldMeta) => {
    const isAutoFetchedDisabled = autoFetchedTopKeys.has(field.key);
    const rawFieldValue =
      field.key === "tarikh"
        ? topValues.tarikh || tarikh || todayIso
        : field.key === "hari"
          ? topValues.hari || currentHari
          : topValues[field.key];
    const fieldValue = formatInputValueForField(field, rawFieldValue);
    const cellInnerClass = `${RPH_TABLE_CLASSES.valueInner} ${CONSTRAINED_INPUT_WRAPPER_CLASS}`;

    if (field.key === "kelas" && !resolveTopSlot) {
      const hasNoRegisteredClasses =
        hasLoadedClasses && classDropdownItems.length === 0;

      return (
        <div className={cellInnerClass}>
          <SelectableOrManualField
            name={field.key}
            label={field.label}
            placeholder={field.placeholder}
            value={fieldValue}
            allowManual={false}
            {...(topErrors[field.key] !== undefined
              ? { error: topErrors[field.key] }
              : {})}
            options={[...classDropdownItems]}
            emptyPlaceholder="Pilih Kelas"
            onChange={(nextVal) => onTopFieldChange(field.key, nextVal)}
            onSelectOption={(opt) => {
              const matched = classOptions.find(
                (c) =>
                  opt.value.length > 0 &&
                  c.class_name.toLowerCase() === opt.value.toLowerCase(),
              );
              const matchedByLabel =
                matched ??
                classOptions.find(
                  (c) =>
                    `${c.class_name}${c.subject ? ` - ${c.subject}` : ""}` ===
                    opt.value,
                );
              if (matchedByLabel) onSelectClassOption(matchedByLabel);
            }}
          />
          {hasNoRegisteredClasses && (
            <span
              role="status"
              className="mt-0.5 block max-w-full break-words px-[0.25rem] font-normal leading-tight text-red-600"
            >
              Tiada kelas didaftarkan
            </span>
          )}
          {renderFieldError(topErrors[field.key], showErrors)}
        </div>
      );
    }

    return (
      <div className={cellInnerClass}>
        {renderTopFieldInput(field, {
          value: fieldValue,
          disabled: isAutoFetchedDisabled,
          ...(topErrors[field.key] !== undefined
            ? { error: topErrors[field.key] }
            : {}),
          onChange: (nextVal) => onTopFieldChange(field.key, nextVal),
          ...(resolveTopSlot !== undefined ? { renderSlot: resolveTopSlot } : {}),
        })}
        {renderFieldError(topErrors[field.key], showErrors)}
      </div>
    );
  };

  const renderMidCell = (field: RphMidFieldMeta) => {
    const midValue =
      field.key === "standardKandungan" || field.key === "standardPembelajaran"
        ? formatNumberedSubItems(midValues[field.key])
        : midValues[field.key];
    const cellInnerClass = `${RPH_TABLE_CLASSES.valueInner} ${CONSTRAINED_INPUT_WRAPPER_CLASS}`;

    if (!resolveMidSlot) {
      if (field.key === "temaBidangTajuk") {
        const combinedTemaError = temaTraceError ?? midErrors[field.key];
        return (
          <div className={`${cellInnerClass} whitespace-pre-line`}>
            <MultiLineDropdownField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              hasTraceError={Boolean(temaTraceError)}
              {...(combinedTemaError !== undefined
                ? { error: combinedTemaError }
                : {})}
              options={[...temaDropdownOptions]}
              emptyPlaceholder="-- Pilih Tema / Tajuk --"
              onChange={(nextVal) => onMidFieldChange(field.key, nextVal)}
              onTrace={onTraceTemaFromRpt}
              isTracing={isTracingTema}
            />
            {renderFieldError(combinedTemaError, showErrors)}
          </div>
        );
      }

      if (field.key === "standardKandungan" && skDropdownOptions.length > 0) {
        return (
          <div className={cellInnerClass}>
            <SelectableOrManualField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midErrors[field.key] !== undefined
                ? { error: midErrors[field.key] }
                : {})}
              options={[...skDropdownOptions]}
              emptyPlaceholder="-- Pilih Standard Kandungan --"
              minHeightClass="min-h-[2.25em]"
              onChange={(nextVal) => onMidFieldChange(field.key, nextVal)}
            />
            {renderFieldError(midErrors[field.key], showErrors)}
          </div>
        );
      }

      if (
        field.key === "standardPembelajaran" &&
        spDropdownOptions.length > 0
      ) {
        return (
          <div className={cellInnerClass}>
            <SelectableOrManualField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midErrors[field.key] !== undefined
                ? { error: midErrors[field.key] }
                : {})}
              options={[...spDropdownOptions]}
              emptyPlaceholder="-- Pilih Standard Pembelajaran --"
              minHeightClass="min-h-[2.25em]"
              onChange={(nextVal) => onMidFieldChange(field.key, nextVal)}
            />
            {renderFieldError(midErrors[field.key], showErrors)}
          </div>
        );
      }
    }

    return (
      <div className={cellInnerClass}>
        {renderMidFieldInput(field, {
          value: midValue,
          ...(midErrors[field.key] !== undefined
            ? { error: midErrors[field.key] }
            : {}),
          onChange: (nextVal) => onMidFieldChange(field.key, nextVal),
          ...(resolveMidSlot !== undefined ? { renderSlot: resolveMidSlot } : {}),
        })}
        {renderFieldError(midErrors[field.key], showErrors)}
      </div>
    );
  };

  const renderBotCell = (field: RphBotFieldMeta) => (
    <div
      className={`${RPH_TABLE_CLASSES.valueInner} ${CONSTRAINED_INPUT_WRAPPER_CLASS}`}
    >
      {renderBotFieldInput(field, {
        value: botValues[field.key],
        ...(botErrors[field.key] !== undefined
          ? { error: botErrors[field.key] }
          : {}),
        onChange: (nextVal) => onBotFieldChange(field.key, nextVal),
        ...(resolveBotSlot !== undefined ? { renderSlot: resolveBotSlot } : {}),
      })}
      {renderFieldError(botErrors[field.key], showErrors)}
    </div>
  );

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden">
      <table
        aria-label="Jadual Rancangan Pengajaran Harian"
        data-has-pull-handler={Boolean(onPullAll)}
        data-has-validate-handler={Boolean(onValidateAll)}
        data-has-reset-handler={Boolean(onResetAll)}
        className="w-full min-w-0 max-w-full table-fixed border-collapse border border-slate-300 bg-white font-normal text-slate-900"
      >
        <colgroup>
          <col className="w-[4.25rem] sm:w-[8.1em]" />
          <col className="min-w-0" />
          <col className="w-[4.25rem] sm:w-[8rem]" />
          <col className="min-w-0" />
        </colgroup>
        <tbody>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.topLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {namaField.label}
              </div>
            </th>
            <td colSpan={3} className={`${RPH_TABLE_CLASSES.topValue} min-w-0`}>
              {renderTopCell(namaField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.topLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {subjekField.label}
              </div>
            </th>
            <td className={`${RPH_TABLE_CLASSES.topValue} min-w-0`}>
              {renderTopCell(subjekField)}
            </td>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.topLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {kelasField.label}
              </div>
            </th>
            <td className={`${RPH_TABLE_CLASSES.topValue} min-w-0`}>
              {renderTopCell(kelasField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.topLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {hariField.label}
              </div>
            </th>
            <td className={`${RPH_TABLE_CLASSES.topValue} min-w-0`}>
              {renderTopCell(hariField)}
            </td>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.topLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {tarikhField.label}
              </div>
            </th>
            <td className={`${RPH_TABLE_CLASSES.topValue} min-w-0`}>
              {renderTopCell(tarikhField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.topLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {masaField.label}
              </div>
            </th>
            <td className={`${RPH_TABLE_CLASSES.topValue} min-w-0`}>
              {renderTopCell(masaField)}
            </td>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.topLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {hinggaField.label}
              </div>
            </th>
            <td className={`${RPH_TABLE_CLASSES.topValue} min-w-0`}>
              {renderTopCell(hinggaField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.midLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {temaBidangTajukField.label}
              </div>
            </th>
            <td colSpan={3} className={`${RPH_TABLE_CLASSES.midValue} min-w-0`}>
              {renderMidCell(temaBidangTajukField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.midLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {standardKandunganField.label}
              </div>
            </th>
            <td colSpan={3} className={`${RPH_TABLE_CLASSES.midValue} min-w-0`}>
              {renderMidCell(standardKandunganField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.midLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {standardPembelajaranField.label}
              </div>
            </th>
            <td colSpan={3} className={`${RPH_TABLE_CLASSES.midValue} min-w-0`}>
              {renderMidCell(standardPembelajaranField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.objLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {objektifPembelajaranField.label}
              </div>
            </th>
            <td colSpan={3} className={`${RPH_TABLE_CLASSES.objValue} min-w-0`}>
              {renderBotCell(objektifPembelajaranField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.aktivitiLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {aktivitiPdpcField.label}
              </div>
            </th>
            <td
              colSpan={3}
              className={`${RPH_TABLE_CLASSES.aktivitiValue} min-w-0`}
            >
              {renderBotCell(aktivitiPdpcField)}
            </td>
          </tr>
          <tr className={RPH_ROW_CLASS}>
            <th
              scope="row"
              style={headerCellStyle}
              className={RPH_TABLE_CLASSES.refleksiLabel}
            >
              <div className={RPH_TABLE_CLASSES.labelInner}>
                {refleksiField.label}
              </div>
            </th>
            <td
              colSpan={3}
              className={`${RPH_TABLE_CLASSES.refleksiValue} min-w-0`}
            >
              {renderBotCell(refleksiField)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}