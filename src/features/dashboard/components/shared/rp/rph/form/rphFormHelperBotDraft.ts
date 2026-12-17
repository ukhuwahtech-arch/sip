// src/features/dashboard/components/shared/rp/rph/form/rphFormHelperBotDraft.ts
import { formatNumberedSubItems } from "./rphFormHelperTemaTrace";

const SUB_ITEM_INDENT = "    ";
const ROMAN_NUMERAL_CORE = "(?:x|ix|iv|v?i{1,3})";
const NUMBERED_LIST_BOUNDARY_PATTERN = new RegExp(
  `(?:^|\\s+)(?:\\(?${ROMAN_NUMERAL_CORE}[.)\\]]|\\d+[.)\\]])\\s*`,
  "gi",
);
const STRIP_LEADING_NUMBER_PATTERN = new RegExp(
  `^(?:\\(?${ROMAN_NUMERAL_CORE}[.)\\]]|\\d+[.)\\]])\\s*`,
  "i",
);

export function stripSpCodePrefix(rawSp: string): string {
  const formatted = formatNumberedSubItems(rawSp).trim();
  if (!formatted) return "";

  const lines = formatted.split("\n");
  const firstLine = (lines[0] ?? "")
    .replace(/^\d+(?:\.\d+)+\s*/, "")
    .trim();

  const lowerFirst = firstLine.toLowerCase();
  const lowercaseBody =
    lowerFirst.length > 0
      ? lowerFirst.charAt(0).toLowerCase() + firstLine.slice(1)
      : "";

  const restLines = lines.slice(1);
  return [lowercaseBody, ...restLines].filter(Boolean).join("\n").trim();
}

export function joinMalayItemsWithDan(items: readonly string[]): string {
  const cleaned = items
    .map((item) =>
      item
        .replace(STRIP_LEADING_NUMBER_PATTERN, "")
        .replace(/^[-•*]\s*/, "")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);

  if (cleaned.length === 0) return "";
  if (cleaned.length === 1) return cleaned[0]!;
  if (cleaned.length === 2) return `${cleaned[0]} dan ${cleaned[1]}`;

  const allExceptLast = cleaned.slice(0, -1).join(", ");
  const lastItem = cleaned[cleaned.length - 1]!;
  return `${allExceptLast} dan ${lastItem}`;
}

export function formatNumberedPhraseList(rawText: string): string {
  const normalizedSingleLine = rawText
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join(" ");

  if (!normalizedSingleLine) return "";

  const regex = new RegExp(
    NUMBERED_LIST_BOUNDARY_PATTERN.source,
    NUMBERED_LIST_BOUNDARY_PATTERN.flags,
  );
  const markerPositions: Array<{ start: number; end: number }> = [];
  let match: RegExpExecArray | null = null;

  while ((match = regex.exec(normalizedSingleLine)) !== null) {
    markerPositions.push({
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  if (markerPositions.length > 0) {
    const firstMarkerStart = markerPositions[0]!.start;
    const prefixStem = normalizedSingleLine
      .slice(0, firstMarkerStart)
      .replace(/[;:,]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();

    const segments: string[] = [];
    for (let i = 0; i < markerPositions.length; i++) {
      const contentStart = markerPositions[i]!.end;
      const contentEnd =
        i + 1 < markerPositions.length
          ? markerPositions[i + 1]!.start
          : normalizedSingleLine.length;
      const segment = normalizedSingleLine
        .slice(contentStart, contentEnd)
        .replace(/[;]+$/g, "")
        .trim();
      if (segment) {
        segments.push(segment);
      }
    }

    const joinedItems = joinMalayItemsWithDan(segments);
    if (prefixStem && joinedItems) {
      return `${prefixStem} ${joinedItems}`.replace(/\s+/g, " ").trim();
    }
    return joinedItems;
  }

  return joinMalayItemsWithDan([normalizedSingleLine]);
}

export function buildObjektifFromStandardPembelajaran(rawSp: string): string {
  const cleanedBody = stripSpCodePrefix(rawSp);
  if (!cleanedBody) return "";

  const formattedBody = formatNumberedPhraseList(cleanedBody);
  if (!formattedBody) return "";
  return `Pada akhir PdPc, murid dapat ${formattedBody}`;
}

export function extractObjektifPhrase(
  rawObjektif: string,
  fallbackSp: string,
): string {
  const trimmedObj = rawObjektif.trim();
  const withoutPreamble = trimmedObj
    .replace(/^pada\s+akhir\s+pdpc,\s*murid\s+dapat\s*/i, "")
    .trim();

  const candidate = withoutPreamble || stripSpCodePrefix(fallbackSp);
  if (!candidate) return "";

  return formatNumberedPhraseList(candidate);
}

export function buildAktivitiPdpcFromContext(params: {
  rawSp: string;
  rawTema?: string | undefined;
}): string {
  const spBody = stripSpCodePrefix(params.rawSp);
  if (!spBody) return "";

  const temaLines = (params.rawTema ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const focusLabel = temaLines[temaLines.length - 1] ?? "tajuk pembelajaran";

  const formattedSpBody = formatNumberedSubItems(spBody);

  return [
    `1. Set Induksi: Guru bersoal jawab dengan murid mengenai "${focusLabel}" dan mengaitkannya dengan isi pelajaran.`,
    `2. Perkembangan (PAK-21 / KBAT):`,
    `   - Murid dibimbing untuk ${SUB_ITEM_INDENT ? formattedSpBody : formattedSpBody}.`,
    `   - Secara berkumpulan / berpasangan, murid berbincang, menjana idea KBAT dan membentangkan hasil tugasan.`,
    `3. Penutup: Guru dan murid merumuskan isi pelajaran serta membuat penilaian ringkas terhadap pencapaian objektif.`,
  ].join("\n");
}

export function buildRefleksiFromContext(params: {
  rawSp: string;
  rawObjektif?: string | undefined;
  studentCount?: number | null | undefined;
}): string {
  const objektifPhrase = extractObjektifPhrase(
    params.rawObjektif ?? "",
    params.rawSp,
  );
  if (!objektifPhrase) return "";

  const totalLabel =
    typeof params.studentCount === "number" &&
    Number.isFinite(params.studentCount) &&
    params.studentCount > 0
      ? String(Math.floor(params.studentCount))
      : "...";

  return [
    `... / ${totalLabel} orang murid dapat menguasai objektif pembelajaran berkaitan ${objektifPhrase} dengan baik.`,
    `... / ${totalLabel} orang murid yang belum menguasai akan diberikan bimbingan dan latihan susulan oleh guru.`,
  ].join("\n");
}