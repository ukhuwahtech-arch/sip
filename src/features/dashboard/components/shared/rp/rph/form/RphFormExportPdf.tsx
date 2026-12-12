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

export interface RphPdfOptions {
  data?: RphDocxData | undefined;
}

export interface RphFormExportPdfProps {
  data?: RphDocxData | undefined;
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
const LABEL_COL_PT = 145;
const VALUE_COL_PT = TABLE_WIDTH_PT - LABEL_COL_PT;
const CELL_PAD_X_PT = 8;
const CELL_PAD_Y_PT = 6;
const FONT_SIZE_TITLE = 11;
const FONT_SIZE_BODY = 9.5;
const LINE_HEIGHT_BODY = 13;

interface RphRowSpec {
  label: string;
  value: string;
  labelFill: ReturnType<typeof rgb>;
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
  // StandardFonts in pdf-lib use WinAnsi; replace newlines cleanly and strip unsupported non-WinAnsi chars
  return input
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("")
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 10 || (code >= 32 && code <= 126) || (code >= 160 && code <= 255);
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
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }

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
        // Handle single long tokens that exceed column width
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

export async function exportRphToPdf(options: RphPdfOptions = {}): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const data = options.data ?? {};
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
    const crestWidth = 54;
    const crestHeight = 45;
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
    rgb(0.06, 0.09, 0.16),
  );
  cursorY += 16;

  drawCenteredText(
    page,
    `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
    cursorY,
    fontBold,
    FONT_SIZE_TITLE,
    rgb(0.12, 0.16, 0.23),
  );
  cursorY += 22;

  const rows: RphRowSpec[] = [
    {
      label: "Tarikh / Hari / Masa",
      value: `${data.tarikh ?? "-"} | ${data.hari ?? "-"} | ${data.masa ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Kelas / Subjek",
      value: `${data.kelas ?? "-"} — ${data.subjek ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Tema / Tajuk",
      value: `${data.tema ?? "-"} — ${data.tajuk ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Objektif",
      value: data.objektif ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
    {
      label: "Aktiviti PdPc",
      value: data.aktiviti ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
    {
      label: "Refleksi",
      value: data.refleksi ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
  ];

  const borderColor = rgb(0.796, 0.835, 0.882);
  const labelTextColor = rgb(0.118, 0.161, 0.231);
  const valueTextColor = rgb(0.059, 0.09, 0.165);
  const whiteFill = rgb(1, 1, 1);

  for (const row of rows) {
    const labelLines = wrapParagraphLines(
      row.label,
      fontBold,
      FONT_SIZE_BODY,
      LABEL_COL_PT - CELL_PAD_X_PT * 2,
    );
    const valueLines = wrapParagraphLines(
      row.value,
      fontRegular,
      FONT_SIZE_BODY,
      VALUE_COL_PT - CELL_PAD_X_PT * 2,
    );

    const maxLines = Math.max(labelLines.length, valueLines.length, 1);
    const rowHeight = maxLines * LINE_HEIGHT_BODY + CELL_PAD_Y_PT * 2;

    if (cursorY + rowHeight > A4_HEIGHT_PT - MARGIN_BOTTOM_PT) {
      ({ page, cursorY } = createA4Page());
    }

    const rectYBottom = A4_HEIGHT_PT - cursorY - rowHeight;

    // Label cell fill & border
    page.drawRectangle({
      x: MARGIN_X_PT,
      y: rectYBottom,
      width: LABEL_COL_PT,
      height: rowHeight,
      color: row.labelFill,
      borderColor,
      borderWidth: 0.75,
    });

    // Value cell fill & border
    page.drawRectangle({
      x: MARGIN_X_PT + LABEL_COL_PT,
      y: rectYBottom,
      width: VALUE_COL_PT,
      height: rowHeight,
      color: whiteFill,
      borderColor,
      borderWidth: 0.75,
    });

    // Draw label lines
    labelLines.forEach((line, idx) => {
      if (!line) {
        return;
      }
      const lineY =
        A4_HEIGHT_PT -
        (cursorY + CELL_PAD_Y_PT + idx * LINE_HEIGHT_BODY + FONT_SIZE_BODY);
      page.drawText(line, {
        x: MARGIN_X_PT + CELL_PAD_X_PT,
        y: lineY,
        size: FONT_SIZE_BODY,
        font: fontBold,
        color: labelTextColor,
      });
    });

    // Draw value lines
    valueLines.forEach((line, idx) => {
      if (!line) {
        return;
      }
      const lineY =
        A4_HEIGHT_PT -
        (cursorY + CELL_PAD_Y_PT + idx * LINE_HEIGHT_BODY + FONT_SIZE_BODY);
      page.drawText(line, {
        x: MARGIN_X_PT + LABEL_COL_PT + CELL_PAD_X_PT,
        y: lineY,
        size: FONT_SIZE_BODY,
        font: fontRegular,
        color: valueTextColor,
      });
    });

    cursorY += rowHeight;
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