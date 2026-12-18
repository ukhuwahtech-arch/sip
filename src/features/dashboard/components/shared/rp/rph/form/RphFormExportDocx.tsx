// src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx
"use client";

import React, { useState } from "react";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  WidthType,
} from "docx";

export interface RphDocxData {
  minggu?: string | number | undefined;
  nama?: string | undefined;
  tarikh?: string | undefined;
  hari?: string | undefined;
  masa?: string | undefined;
  hingga?: string | undefined;
  kelas?: string | undefined;
  subjek?: string | undefined;
  tema?: string | undefined;
  tajuk?: string | undefined;
  temaBidangTajuk?: string | undefined;
  standardKandungan?: string | undefined;
  standardPembelajaran?: string | undefined;
  objektif?: string | undefined;
  objektifPembelajaran?: string | undefined;
  aktiviti?: string | undefined;
  aktivitiPdpc?: string | undefined;
  refleksi?: string | undefined;
  headerColor?: string | undefined;
  jataNegaraSrc?: string | undefined;
}

export interface RphFormExportDocxProps {
  data?: RphDocxData | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

// A4 = 11906 DXA width; 1080 DXA (0.75in) left/right margins => 9746 DXA content width
const TABLE_WIDTH_DXA = 9746;

// Synced with PDF & form colgroup proportions (~8.1em left label, ~8rem right label)
const LEFT_LABEL_DXA = 1866;
const RIGHT_LABEL_DXA = 1702;
const REMAINING_VALUE_DXA = TABLE_WIDTH_DXA - LEFT_LABEL_DXA - RIGHT_LABEL_DXA;
const LEFT_HALF_VALUE_DXA = Math.floor(REMAINING_VALUE_DXA * 0.52);
const RIGHT_HALF_VALUE_DXA = REMAINING_VALUE_DXA - LEFT_HALF_VALUE_DXA;
const FULL_VALUE_DXA = TABLE_WIDTH_DXA - LEFT_LABEL_DXA;

const TABLE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
  bottom: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
  left: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
  right: { style: BorderStyle.SINGLE, size: 6, color: "CBD5E1" },
};

const CELL_MARGINS = {
  top: 100,
  bottom: 100,
  left: 140,
  right: 140,
};

function normalizeHexColor(hex: string | undefined, fallback = "DCFCE7"): string {
  if (!hex) {
    return fallback;
  }
  const cleaned = hex.trim().replace(/^#/, "");
  const expanded =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;
  return /^[0-9a-fA-F]{6}$/.test(expanded) ? expanded.toUpperCase() : fallback;
}

function splitLinesToRuns(
  text: string,
  options: { bold?: boolean; color?: string; size?: number },
): Paragraph[] {
  const safe = text || "-";
  const lines = safe.replace(/\r\n/g, "\n").split("\n");
  return lines.map(
    (line) =>
      new Paragraph({
        spacing: { before: 0, after: 40, line: 260 },
        children: [
          new TextRun({
            text: line || " ",
            bold: options.bold ?? false,
            size: options.size ?? 21, // ~10.5pt (matches sm:text-sm / PDF body)
            color: options.color ?? "0F172A",
            font: "Poppins",
          }),
        ],
      }),
  );
}

async function loadImageBytes(src: string): Promise<Uint8Array | null> {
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

function buildLabelCell(
  label: string,
  widthDxa: number,
  headerHex: string,
  columnSpan = 1,
): TableCell {
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    ...(columnSpan > 1 ? { columnSpan } : {}),
    borders: TABLE_BORDERS,
    shading: { type: ShadingType.CLEAR, fill: headerHex, color: "auto" },
    margins: CELL_MARGINS,
    children: splitLinesToRuns(label, { bold: true, color: "0F172A", size: 21 }),
  });
}

function buildValueCell(
  value: string,
  widthDxa: number,
  columnSpan = 1,
): TableCell {
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    ...(columnSpan > 1 ? { columnSpan } : {}),
    borders: TABLE_BORDERS,
    shading: { type: ShadingType.CLEAR, fill: "FFFFFF", color: "auto" },
    margins: CELL_MARGINS,
    children: splitLinesToRuns(value, { bold: false, color: "0F172A", size: 21 }),
  });
}

function buildFullRow(
  label: string,
  value: string,
  headerHex: string,
  minHeightDxa?: number,
): TableRow {
  return new TableRow({
    ...(minHeightDxa ? { height: { value: minHeightDxa, rule: "atLeast" as const } } : {}),
    cantSplit: true,
    children: [
      buildLabelCell(label, LEFT_LABEL_DXA, headerHex),
      buildValueCell(value, FULL_VALUE_DXA, 3),
    ],
  });
}

function buildPairRow(
  leftLabel: string,
  leftValue: string,
  rightLabel: string,
  rightValue: string,
  headerHex: string,
): TableRow {
  return new TableRow({
    height: { value: 440, rule: "atLeast" as const },
    cantSplit: true,
    children: [
      buildLabelCell(leftLabel, LEFT_LABEL_DXA, headerHex),
      buildValueCell(leftValue, LEFT_HALF_VALUE_DXA),
      buildLabelCell(rightLabel, RIGHT_LABEL_DXA, headerHex),
      buildValueCell(rightValue, RIGHT_HALF_VALUE_DXA),
    ],
  });
}

export async function exportRphToDocx(data: RphDocxData = {}): Promise<void> {
  const minggu = String(data.minggu ?? "X");
  const crestSrc = data.jataNegaraSrc ?? "/images/jata-negara.png";
  const crestBytes = await loadImageBytes(crestSrc);
  const headerHex = normalizeHexColor(data.headerColor, "DCFCE7");

  const headerParagraphs: Paragraph[] = [];

  if (crestBytes && crestBytes.byteLength > 0) {
    headerParagraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [
          new ImageRun({
            type: "png",
            data: crestBytes,
            transformation: { width: 84, height: 70 },
          }),
        ],
      }),
    );
  }

  headerParagraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: "KEMENTERIAN PENDIDIKAN MALAYSIA",
          bold: true,
          size: 23, // ~11.5pt
          color: "64748B",
          font: "Poppins",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
          bold: true,
          size: 23, // ~11.5pt
          color: "0F172A",
          font: "Poppins",
        }),
      ],
    }),
  );

  const combinedTema =
    data.temaBidangTajuk ??
    ([data.tema, data.tajuk]
      .filter((part) => Boolean(part && part.trim()))
      .join(" - ") ||
      "-");

  const objektifText = data.objektifPembelajaran ?? data.objektif ?? "-";
  const aktivitiText = data.aktivitiPdpc ?? data.aktiviti ?? "-";

  const table = new Table({
    width: { size: TABLE_WIDTH_DXA, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: [
      LEFT_LABEL_DXA,
      LEFT_HALF_VALUE_DXA,
      RIGHT_LABEL_DXA,
      RIGHT_HALF_VALUE_DXA,
    ],
    rows: [
      buildFullRow("Nama", data.nama ?? "-", headerHex),
      buildPairRow(
        "Subjek",
        data.subjek ?? "-",
        "Kelas",
        data.kelas ?? "-",
        headerHex,
      ),
      buildPairRow(
        "Hari",
        data.hari ?? "-",
        "Tarikh",
        data.tarikh ?? "-",
        headerHex,
      ),
      buildPairRow(
        "Masa",
        data.masa ?? "-",
        "Hingga",
        data.hingga ?? "-",
        headerHex,
      ),
      buildFullRow("Tema/Bidang/\nTajuk", combinedTema, headerHex, 680),
      buildFullRow(
        "Standard\nKandungan",
        data.standardKandungan ?? "-",
        headerHex,
        680,
      ),
      buildFullRow(
        "Standard\nPembelajaran",
        data.standardPembelajaran ?? "-",
        headerHex,
        680,
      ),
      buildFullRow("Objektif\nPembelajaran", objektifText, headerHex, 720),
      buildFullRow("Aktiviti PdPc", aktivitiText, headerHex, 1560),
      buildFullRow("Refleksi", data.refleksi ?? "-", headerHex, 960),
    ],
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
          },
        },
        children: [...headerParagraphs, table],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `rph-minggu-${minggu}.docx`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function RphFormExportDocx({
  data,
  disabled = false,
  label = "Export DOCX",
  className = "",
}: RphFormExportDocxProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleClick = async (): Promise<void> => {
    if (isExporting || disabled) {
      return;
    }
    setIsExporting(true);
    try {
      await exportRphToDocx(data);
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
      className={`uni-font-scope neu-button neu-button-primary font-normal ${className}`.trim()}
    >
      {isExporting ? "Menjana DOCX..." : label}
    </button>
  );
}

export default RphFormExportDocx;