// src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx
"use client";

import React, { useState } from "react";
import {
  PDFDocument,
  PDFFont,
  PDFImage,
  PDFPage,
  StandardFonts,
  rgb,
} from "pdf-lib";
import type { RphDocxData } from "./RphFormExportDocx";

export interface RphExtendedExportData extends RphDocxData {
  nama?: string | undefined;
  hingga?: string | undefined;
  temaBidangTajuk?: string | undefined;
  standardKandungan?: string | undefined;
  standardPembelajaran?: string | undefined;
  objektifPembelajaran?: string | undefined;
  aktivitiPdpc?: string | undefined;
  headerColor?: string | undefined;
}

export interface RphPdfOptions {
  data?: RphExtendedExportData | undefined;
  headerColor?: string | undefined;
  getLatestData?: (() => RphExtendedExportData) | undefined;
}

export interface RphFormExportPdfProps {
  data?: RphExtendedExportData | undefined;
  options?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

// A4 dimensions in PDF points (1 inch = 72 pt; 210mm x 297mm ≈ 595.28 x 841.89 pt)
const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;
const MARGIN_X_PT = 36;
const MARGIN_TOP_PT = 36;
const MARGIN_BOTTOM_PT = 36;
const TABLE_WIDTH_PT = A4_WIDTH_PT - MARGIN_X_PT * 2;

// Synced with form colgroup proportions (~8.1em left label, ~8rem right label)
const LEFT_LABEL_COL_PT = 114;
const RIGHT_LABEL_COL_PT = 104;
const REMAINING_VALUE_PT =
  TABLE_WIDTH_PT - LEFT_LABEL_COL_PT - RIGHT_LABEL_COL_PT;
const LEFT_HALF_VALUE_PT = Math.floor(REMAINING_VALUE_PT * 0.52);
const RIGHT_HALF_VALUE_PT = REMAINING_VALUE_PT - LEFT_HALF_VALUE_PT;
const FULL_VALUE_COL_PT = TABLE_WIDTH_PT - LEFT_LABEL_COL_PT;

const CELL_PAD_X_PT = 7;
const CELL_PAD_Y_PT = 5.5;
const FONT_SIZE_TITLE = 11.5;
const FONT_SIZE_BODY = 10.5;
const LINE_HEIGHT_BODY = 14;

type RphPdfRow =
  | {
      kind: "full";
      label: string;
      value: string;
      minHeightPt?: number;
    }
  | {
      kind: "pair";
      leftLabel: string;
      leftValue: string;
      rightLabel: string;
      rightValue: string;
      minHeightPt?: number;
    };

function parseHexToPdfRgb(
  hex: string | undefined,
  fallback: ReturnType<typeof rgb>,
): ReturnType<typeof rgb> {
  if (!hex) {
    return fallback;
  }
  const normalized = hex.trim().replace(/^#/, "");
  const fullHex =
    normalized.length === 3
      ? normalized
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : normalized;

  if (!/^[0-9a-fA-F]{6}$/.test(fullHex)) {
    return fallback;
  }

  const r = Number.parseInt(fullHex.slice(0, 2), 16) / 255;
  const g = Number.parseInt(fullHex.slice(2, 4), 16) / 255;
  const b = Number.parseInt(fullHex.slice(4, 6), 16) / 255;
  return rgb(r, g, b);
}

async function fetchCrestBytes(src: string): Promise<Uint8Array | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) {
      return null;
    }
    const buffer = await response.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function sanitizePdfText(input: string): string {
  return input
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[—–]/g, "-")
    .split("")
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return (
        code === 10 ||
        (code >= 32 && code <= 126) ||
        (code >= 160 && code <= 255)
      );
    })
    .join("");
}

function wrapParagraphLines(
  rawText: string,
  font: PDFFont,
  fontSize: number,
  maxWidthPt: number,
): string[] {
  const safeText = sanitizePdfText(rawText);
  if (!safeText.trim()) {
    return ["-"];
  }

  const lines: string[] = [];
  const paragraphs = safeText.split("\n");

  for (const para of paragraphs) {
    const trimmedPara = para.trim();
    if (!trimmedPara) {
      lines.push("");
      continue;
    }

    const words = trimmedPara.split(/\s+/).filter(Boolean);
    let currentLine = "";
    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(candidate, fontSize);
      if (width <= maxWidthPt) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
        }
        if (font.widthOfTextAtSize(word, fontSize) > maxWidthPt) {
          let chunk = "";
          for (const ch of word) {
            const nextChunk = chunk + ch;
            if (font.widthOfTextAtSize(nextChunk, fontSize) <= maxWidthPt) {
              chunk = nextChunk;
            } else {
              if (chunk) {
                lines.push(chunk);
              }
              chunk = ch;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines.length > 0 ? lines : ["-"];
}

function drawCenteredText(
  page: PDFPage,
  text: string,
  yTopFromPageTop: number,
  font: PDFFont,
  fontSize: number,
  color: ReturnType<typeof rgb>,
): void {
  const safe = sanitizePdfText(text);
  const textWidth = font.widthOfTextAtSize(safe, fontSize);
  const x = (A4_WIDTH_PT - textWidth) / 2;
  const yBaseline = A4_HEIGHT_PT - yTopFromPageTop - fontSize;
  page.drawText(safe, {
    x,
    y: yBaseline,
    size: fontSize,
    font,
    color,
  });
}

function drawCellBox(
  page: PDFPage,
  params: {
    x: number;
    yTop: number;
    width: number;
    height: number;
    fillColor: ReturnType<typeof rgb>;
    borderColor: ReturnType<typeof rgb>;
    textColor: ReturnType<typeof rgb>;
    font: PDFFont;
    lines: string[];
  },
): void {
  const {
    x,
    yTop,
    width,
    height,
    fillColor,
    borderColor,
    textColor,
    font,
    lines,
  } = params;

  const rectYBottom = A4_HEIGHT_PT - yTop - height;

  page.drawRectangle({
    x,
    y: rectYBottom,
    width,
    height,
    color: fillColor,
    borderColor,
    borderWidth: 0.75,
  });

  lines.forEach((line, idx) => {
    if (!line) {
      return;
    }
    const lineY =
      A4_HEIGHT_PT -
      (yTop + CELL_PAD_Y_PT + idx * LINE_HEIGHT_BODY + FONT_SIZE_BODY);
    page.drawText(line, {
      x: x + CELL_PAD_X_PT,
      y: lineY,
      size: FONT_SIZE_BODY,
      font,
      color: textColor,
    });
  });
}

export async function exportRphToPdf(options: RphPdfOptions = {}): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const liveData = options.getLatestData?.();
  const data: RphExtendedExportData = {
    ...(options.data ?? {}),
    ...(liveData ?? {}),
  };
  const minggu = String(data.minggu ?? "X");
  const crestSrc = data.jataNegaraSrc ?? "/images/jata-negara.png";

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let embeddedCrest: PDFImage | null = null;
  const crestBytes = await fetchCrestBytes(crestSrc);
  if (crestBytes && crestBytes.byteLength > 0) {
    try {
      embeddedCrest = await pdfDoc.embedPng(crestBytes);
    } catch {
      embeddedCrest = null;
    }
  }

  const createA4Page = (): { page: PDFPage; cursorY: number } => {
    const page = pdfDoc.addPage([A4_WIDTH_PT, A4_HEIGHT_PT]);
    return { page, cursorY: MARGIN_TOP_PT };
  };

  let { page, cursorY } = createA4Page();

  if (embeddedCrest) {
    const crestWidth = 56;
    const crestHeight = 47;
    const crestX = (A4_WIDTH_PT - crestWidth) / 2;
    const crestYBaseline = A4_HEIGHT_PT - cursorY - crestHeight;
    page.drawImage(embeddedCrest, {
      x: crestX,
      y: crestYBaseline,
      width: crestWidth,
      height: crestHeight,
    });
    cursorY += crestHeight + 8;
  }

  drawCenteredText(
    page,
    "KEMENTERIAN PENDIDIKAN MALAYSIA",
    cursorY,
    fontBold,
    FONT_SIZE_TITLE,
    rgb(0.39, 0.455, 0.545),
  );
  cursorY += 16;

  drawCenteredText(
    page,
    `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
    cursorY,
    fontBold,
    FONT_SIZE_TITLE,
    rgb(0.059, 0.09, 0.165),
  );
  cursorY += 22;

  const combinedTema =
    data.temaBidangTajuk ??
    ([data.tema, data.tajuk]
      .filter((part) => Boolean(part && part.trim()))
      .join(" - ") ||
      "-");

  const rows: RphPdfRow[] = [
    {
      kind: "full",
      label: "Nama",
      value: data.nama ?? "-",
      minHeightPt: 26,
    },
    {
      kind: "pair",
      leftLabel: "Subjek",
      leftValue: data.subjek ?? "-",
      rightLabel: "Kelas",
      rightValue: data.kelas ?? "-",
      minHeightPt: 26,
    },
    {
      kind: "pair",
      leftLabel: "Hari",
      leftValue: data.hari ?? "-",
      rightLabel: "Tarikh",
      rightValue: data.tarikh ?? "-",
      minHeightPt: 26,
    },
    {
      kind: "pair",
      leftLabel: "Masa",
      leftValue: data.masa ?? "-",
      rightLabel: "Hingga",
      rightValue: data.hingga ?? "-",
      minHeightPt: 26,
    },
    {
      kind: "full",
      label: "Tema/Bidang/\nTajuk",
      value: combinedTema,
      minHeightPt: 38,
    },
    {
      kind: "full",
      label: "Standard\nKandungan",
      value: data.standardKandungan ?? "-",
      minHeightPt: 38,
    },
    {
      kind: "full",
      label: "Standard\nPembelajaran",
      value: data.standardPembelajaran ?? "-",
      minHeightPt: 38,
    },
    {
      kind: "full",
      label: "Objektif\nPembelajaran",
      value: data.objektifPembelajaran ?? data.objektif ?? "-",
      minHeightPt: 40,
    },
    {
      kind: "full",
      label: "Aktiviti PdPc",
      value: data.aktivitiPdpc ?? data.aktiviti ?? "-",
      minHeightPt: 84,
    },
    {
      kind: "full",
      label: "Refleksi",
      value: data.refleksi ?? "-",
      minHeightPt: 52,
    },
  ];

  const headerFill = parseHexToPdfRgb(
    options.headerColor ?? data.headerColor,
    rgb(0.863, 0.988, 0.906), // #dcfce7
  );
  const borderColor = rgb(0.796, 0.835, 0.882);
  const labelTextColor = rgb(0.059, 0.09, 0.165);
  const valueTextColor = rgb(0.059, 0.09, 0.165);
  const whiteFill = rgb(1, 1, 1);

  for (const row of rows) {
    if (row.kind === "full") {
      const labelLines = wrapParagraphLines(
        row.label,
        fontBold,
        FONT_SIZE_BODY,
        LEFT_LABEL_COL_PT - CELL_PAD_X_PT * 2,
      );
      const valueLines = wrapParagraphLines(
        row.value,
        fontRegular,
        FONT_SIZE_BODY,
        FULL_VALUE_COL_PT - CELL_PAD_X_PT * 2,
      );

      const maxLines = Math.max(labelLines.length, valueLines.length, 1);
      const rowHeight = Math.max(
        maxLines * LINE_HEIGHT_BODY + CELL_PAD_Y_PT * 2,
        row.minHeightPt ?? 0,
      );

      if (cursorY + rowHeight > A4_HEIGHT_PT - MARGIN_BOTTOM_PT) {
        ({ page, cursorY } = createA4Page());
      }

      drawCellBox(page, {
        x: MARGIN_X_PT,
        yTop: cursorY,
        width: LEFT_LABEL_COL_PT,
        height: rowHeight,
        fillColor: headerFill,
        borderColor,
        textColor: labelTextColor,
        font: fontBold,
        lines: labelLines,
      });

      drawCellBox(page, {
        x: MARGIN_X_PT + LEFT_LABEL_COL_PT,
        yTop: cursorY,
        width: FULL_VALUE_COL_PT,
        height: rowHeight,
        fillColor: whiteFill,
        borderColor,
        textColor: valueTextColor,
        font: fontRegular,
        lines: valueLines,
      });

      cursorY += rowHeight;
    } else {
      const leftLabelLines = wrapParagraphLines(
        row.leftLabel,
        fontBold,
        FONT_SIZE_BODY,
        LEFT_LABEL_COL_PT - CELL_PAD_X_PT * 2,
      );
      const leftValueLines = wrapParagraphLines(
        row.leftValue,
        fontRegular,
        FONT_SIZE_BODY,
        LEFT_HALF_VALUE_PT - CELL_PAD_X_PT * 2,
      );
      const rightLabelLines = wrapParagraphLines(
        row.rightLabel,
        fontBold,
        FONT_SIZE_BODY,
        RIGHT_LABEL_COL_PT - CELL_PAD_X_PT * 2,
      );
      const rightValueLines = wrapParagraphLines(
        row.rightValue,
        fontRegular,
        FONT_SIZE_BODY,
        RIGHT_HALF_VALUE_PT - CELL_PAD_X_PT * 2,
      );

      const maxLines = Math.max(
        leftLabelLines.length,
        leftValueLines.length,
        rightLabelLines.length,
        rightValueLines.length,
        1,
      );
      const rowHeight = Math.max(
        maxLines * LINE_HEIGHT_BODY + CELL_PAD_Y_PT * 2,
        row.minHeightPt ?? 0,
      );

      if (cursorY + rowHeight > A4_HEIGHT_PT - MARGIN_BOTTOM_PT) {
        ({ page, cursorY } = createA4Page());
      }

      const x1 = MARGIN_X_PT;
      const x2 = x1 + LEFT_LABEL_COL_PT;
      const x3 = x2 + LEFT_HALF_VALUE_PT;
      const x4 = x3 + RIGHT_LABEL_COL_PT;

      drawCellBox(page, {
        x: x1,
        yTop: cursorY,
        width: LEFT_LABEL_COL_PT,
        height: rowHeight,
        fillColor: headerFill,
        borderColor,
        textColor: labelTextColor,
        font: fontBold,
        lines: leftLabelLines,
      });

      drawCellBox(page, {
        x: x2,
        yTop: cursorY,
        width: LEFT_HALF_VALUE_PT,
        height: rowHeight,
        fillColor: whiteFill,
        borderColor,
        textColor: valueTextColor,
        font: fontRegular,
        lines: leftValueLines,
      });

      drawCellBox(page, {
        x: x3,
        yTop: cursorY,
        width: RIGHT_LABEL_COL_PT,
        height: rowHeight,
        fillColor: headerFill,
        borderColor,
        textColor: labelTextColor,
        font: fontBold,
        lines: rightLabelLines,
      });

      drawCellBox(page, {
        x: x4,
        yTop: cursorY,
        width: RIGHT_HALF_VALUE_PT,
        height: rowHeight,
        fillColor: whiteFill,
        borderColor,
        textColor: valueTextColor,
        font: fontRegular,
        lines: rightValueLines,
      });

      cursorY += rowHeight;
    }
  }

  const pdfBytes = await pdfDoc.save();
  const arrayBuffer = new ArrayBuffer(pdfBytes.byteLength);
  new Uint8Array(arrayBuffer).set(pdfBytes);
  const blob = new Blob([arrayBuffer], { type: "application/pdf" });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `rph-minggu-${minggu}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function RphFormExportPdf({
  data,
  options,
  disabled = false,
  label = "Export PDF",
  className = "",
}: RphFormExportPdfProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleClick = async (): Promise<void> => {
    if (isExporting || disabled) {
      return;
    }
    setIsExporting(true);
    try {
      const mergedOptions: RphPdfOptions = {
        data: data ?? options?.data,
        headerColor: options?.headerColor ?? data?.headerColor,
        ...(options?.getLatestData !== undefined
          ? { getLatestData: options.getLatestData }
          : {}),
      };
      await exportRphToPdf(mergedOptions);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      disabled={disabled || isExporting}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-secondary font-normal ${className}`.trim()}
    >
      {isExporting ? "Menjana PDF..." : label}
    </button>
  );
}

export default RphFormExportPdf;