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
  TableRow,
  TextRun,
  WidthType,
} from "docx";

export interface RphDocxData {
  minggu?: string | number | undefined;
  tarikh?: string | undefined;
  hari?: string | undefined;
  masa?: string | undefined;
  kelas?: string | undefined;
  subjek?: string | undefined;
  tema?: string | undefined;
  tajuk?: string | undefined;
  objektif?: string | undefined;
  aktiviti?: string | undefined;
  refleksi?: string | undefined;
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
const LABEL_COL_DXA = 2400;
const VALUE_COL_DXA = TABLE_WIDTH_DXA - LABEL_COL_DXA;

const TABLE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  left: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  right: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
};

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

function buildRow(label: string, value: string, labelHex = "F1F5F9"): TableRow {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: LABEL_COL_DXA, type: WidthType.DXA },
        borders: TABLE_BORDERS,
        shading: { type: ShadingType.CLEAR, fill: labelHex, color: "auto" },
        margins: { top: 90, bottom: 90, left: 140, right: 140 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: label,
                bold: true,
                size: 20,
                color: "1E293B",
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        width: { size: VALUE_COL_DXA, type: WidthType.DXA },
        borders: TABLE_BORDERS,
        shading: { type: ShadingType.CLEAR, fill: "FFFFFF", color: "auto" },
        margins: { top: 90, bottom: 90, left: 140, right: 140 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: value || "-",
                size: 20,
                color: "0F172A",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export async function exportRphToDocx(data: RphDocxData = {}): Promise<void> {
  const minggu = String(data.minggu ?? "X");
  const crestSrc = data.jataNegaraSrc ?? "/images/jata-negara.png";
  const crestBytes = await loadImageBytes(crestSrc);

  const headerParagraphs: Paragraph[] = [];

  if (crestBytes && crestBytes.byteLength > 0) {
    headerParagraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new ImageRun({
            type: "png",
            data: crestBytes,
            transformation: { width: 72, height: 60 },
          }),
        ],
      }),
    );
  }

  headerParagraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: "KEMENTERIAN PENDIDIKAN MALAYSIA",
          bold: true,
          size: 22,
          color: "0F172A",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160 },
      children: [
        new TextRun({
          text: `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
          bold: true,
          size: 22,
          color: "1E293B",
        }),
      ],
    }),
  );

  const table = new Table({
    width: { size: TABLE_WIDTH_DXA, type: WidthType.DXA },
    columnWidths: [LABEL_COL_DXA, VALUE_COL_DXA],
    rows: [
      buildRow(
        "Tarikh / Hari / Masa",
        `${data.tarikh ?? "-"} | ${data.hari ?? "-"} | ${data.masa ?? "-"}`,
        "F1F5F9",
      ),
      buildRow(
        "Kelas / Subjek",
        `${data.kelas ?? "-"} — ${data.subjek ?? "-"}`,
        "F1F5F9",
      ),
      buildRow(
        "Tema / Tajuk",
        `${data.tema ?? "-"} — ${data.tajuk ?? "-"}`,
        "F1F5F9",
      ),
      buildRow("Objektif", data.objektif ?? "", "E2E8F0"),
      buildRow("Aktiviti PdPc", data.aktiviti ?? "", "E2E8F0"),
      buildRow("Refleksi", data.refleksi ?? "", "E2E8F0"),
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