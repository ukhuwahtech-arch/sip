// src/features/dashboard/components/shared/rp/rph/form/rphFormHelperRptCascade.ts
import {
  formatNumberedSubItems,
  formatTemaLabel,
  getUniqueNonEmpty,
  normalizeTemaComparable,
  type TraceRptItemRow,
} from "./rphFormHelperTemaTrace";
import type { DropdownOptionItem } from "./rphFormHelperTimeAndClass";

export function buildTemaDropdownOptions(
  sourceRows: readonly TraceRptItemRow[],
  noLessonMessage: string,
): DropdownOptionItem[] {
  const seen = new Set<string>();
  const list: DropdownOptionItem[] = [];
  const blockedNorm = noLessonMessage.trim().toLowerCase();

  for (const row of sourceRows) {
    const valueStr = formatTemaLabel(row.theme, row.topic);
    const cleanTema = row.theme.trim();
    const cleanUnit =
      row.topic.trim().toLowerCase() !== cleanTema.toLowerCase()
        ? row.topic.trim()
        : "";
    const normKey = normalizeTemaComparable(valueStr);
    if (!valueStr || !normKey || normKey === blockedNorm || seen.has(normKey)) {
      continue;
    }
    seen.add(normKey);
    list.push({
      value: valueStr,
      label: cleanTema || cleanUnit,
      ...(cleanTema && cleanUnit ? { subLabel: cleanUnit } : {}),
    });
  }

  return list;
}

export function getMatchingRowsForTema(
  sourceRows: readonly TraceRptItemRow[],
  temaValue: string,
  noLessonMessage: string,
): TraceRptItemRow[] {
  const pickedNorm = normalizeTemaComparable(temaValue);
  if (!pickedNorm || pickedNorm === noLessonMessage.trim().toLowerCase()) {
    return [];
  }

  const exactLabelMatches = sourceRows.filter(
    (row) =>
      normalizeTemaComparable(formatTemaLabel(row.theme, row.topic)) ===
      pickedNorm,
  );
  if (exactLabelMatches.length > 0) {
    return exactLabelMatches;
  }

  return sourceRows.filter(
    (row) => row.theme.trim().toLowerCase() === pickedNorm,
  );
}

export function getSkDropdownOptions(
  matchingRowsForTema: readonly TraceRptItemRow[],
): DropdownOptionItem[] {
  if (matchingRowsForTema.length <= 1) {
    return [];
  }
  const uniqueSk = getUniqueNonEmpty(
    matchingRowsForTema.map((r) => formatNumberedSubItems(r.content_standard)),
  );
  if (uniqueSk.length <= 1) {
    return [];
  }
  return uniqueSk.map((sk) => ({
    value: sk,
    label: sk,
  }));
}

export function getSpDropdownOptions(
  matchingRowsForTema: readonly TraceRptItemRow[],
  currentSkValue: string,
): DropdownOptionItem[] {
  if (matchingRowsForTema.length <= 1) {
    return [];
  }

  const cleanSk = formatNumberedSubItems(currentSkValue).trim().toLowerCase();
  const matchingRowsForSk = cleanSk
    ? matchingRowsForTema.filter(
        (row) =>
          formatNumberedSubItems(row.content_standard).trim().toLowerCase() ===
          cleanSk,
      )
    : matchingRowsForTema;

  const uniqueSp = getUniqueNonEmpty(
    matchingRowsForSk.map((r) => formatNumberedSubItems(r.learning_standard)),
  );
  if (uniqueSp.length <= 1) {
    return [];
  }

  return uniqueSp.map((sp) => ({
    value: sp,
    label: sp,
  }));
}

export function resolveMidCascadeUpdate(params: {
  key: "temaBidangTajuk" | "standardKandungan" | "standardPembelajaran";
  nextVal: string;
  prevVal: string;
  effectiveRptSource: readonly TraceRptItemRow[];
  matchingRowsForSelectedTema: readonly TraceRptItemRow[];
  currentTema: string;
}): {
  normalizedValue: string;
  patch: Partial<{
    standardKandungan: string;
    standardPembelajaran: string;
  }>;
  botDraftTrigger: {
    spText: string;
    temaText: string;
  } | null;
} {
  const {
    key,
    nextVal,
    prevVal,
    effectiveRptSource,
    matchingRowsForSelectedTema,
    currentTema,
  } = params;

  const normalizedValue =
    key === "standardKandungan" || key === "standardPembelajaran"
      ? formatNumberedSubItems(nextVal)
      : nextVal;

  if (key === "temaBidangTajuk" && nextVal !== prevVal) {
    const cleanPicked = normalizeTemaComparable(nextVal);
    if (!cleanPicked) {
      return {
        normalizedValue,
        patch: {
          standardKandungan: "",
          standardPembelajaran: "",
        },
        botDraftTrigger: null,
      };
    }

    const exactMatches = effectiveRptSource.filter(
      (row) =>
        normalizeTemaComparable(formatTemaLabel(row.theme, row.topic)) ===
        cleanPicked,
    );
    const matchedRows =
      exactMatches.length > 0
        ? exactMatches
        : effectiveRptSource.filter(
            (row) => row.theme.trim().toLowerCase() === cleanPicked,
          );

    if (matchedRows.length === 1) {
      const singleRow = matchedRows[0]!;
      const nextSk = formatNumberedSubItems(singleRow.content_standard.trim());
      const nextSp = formatNumberedSubItems(
        singleRow.learning_standard.trim(),
      );
      return {
        normalizedValue,
        patch: {
          standardKandungan: nextSk,
          standardPembelajaran: nextSp,
        },
        botDraftTrigger: {
          spText: nextSp,
          temaText: nextVal,
        },
      };
    }

    if (matchedRows.length > 1) {
      const distinctSk = getUniqueNonEmpty(
        matchedRows.map((r) => formatNumberedSubItems(r.content_standard)),
      );
      const nextSk = distinctSk.length === 1 ? (distinctSk[0] ?? "") : "";

      const spRows = nextSk
        ? matchedRows.filter(
            (r) => formatNumberedSubItems(r.content_standard).trim() === nextSk,
          )
        : matchedRows;
      const distinctSp = getUniqueNonEmpty(
        spRows.map((r) => formatNumberedSubItems(r.learning_standard)),
      );
      const nextSp = distinctSp.length === 1 ? (distinctSp[0] ?? "") : "";

      return {
        normalizedValue,
        patch: {
          standardKandungan: nextSk,
          standardPembelajaran: nextSp,
        },
        botDraftTrigger: {
          spText: nextSp,
          temaText: nextVal,
        },
      };
    }

    return {
      normalizedValue,
      patch: {
        standardKandungan: "",
        standardPembelajaran: "",
      },
      botDraftTrigger: null,
    };
  }

  if (key === "standardKandungan" && normalizedValue !== prevVal) {
    const cleanSk = formatNumberedSubItems(normalizedValue)
      .trim()
      .toLowerCase();
    if (!cleanSk) {
      return {
        normalizedValue,
        patch: {
          standardPembelajaran: "",
        },
        botDraftTrigger: null,
      };
    }

    const skRows = matchingRowsForSelectedTema.filter(
      (r) =>
        formatNumberedSubItems(r.content_standard).trim().toLowerCase() ===
        cleanSk,
    );
    const distinctSp = getUniqueNonEmpty(
      skRows.map((r) => formatNumberedSubItems(r.learning_standard)),
    );
    const nextSp = distinctSp.length === 1 ? (distinctSp[0] ?? "") : "";

    return {
      normalizedValue,
      patch: {
        standardPembelajaran: nextSp,
      },
      botDraftTrigger: {
        spText: nextSp,
        temaText: currentTema,
      },
    };
  }

  if (key === "standardPembelajaran" && normalizedValue !== prevVal) {
    return {
      normalizedValue,
      patch: {},
      botDraftTrigger: {
        spText: normalizedValue,
        temaText: currentTema,
      },
    };
  }

  return {
    normalizedValue,
    patch: {},
    botDraftTrigger: null,
  };
}