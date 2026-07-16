import ExcelJS from "exceljs";
import { stringify } from "csv-stringify/sync";
import fs from "fs";
import os from "os";
import path from "path";
import { formatNPR } from "../../utils/formatters";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const PdfPrinter = require("pdfmake");

// ==========================
// CSV EXPORT
// ==========================

export function exportToCsv(
  data: any[],
  columns: { key: string; header: string }[],
): string {
  const records = data.map((row) => {
    const record: any = {};
    columns.forEach((col) => {
      record[col.header] = row[col.key];
    });
    return record;
  });

  return stringify(records, {
    header: true,
    columns: columns.map((c) => c.header),
  });
}

// ==========================
// EXCEL EXPORT
// ==========================

export async function exportToExcel(
  data: any[],
  columns: { key: string; header: string; width?: number }[],
  sheetName: string,
): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(sheetName);

  sheet.columns = columns.map((c) => ({
    header: c.header,
    key: c.key,
    width: c.width ?? 20,
  }));
  sheet.getRow(1).font = { bold: true };

  data.forEach((row) => sheet.addRow(row));

  const amountKey = columns.find(
    (c) => c.key === "amount" || c.key === "totalAmount",
  )?.key;
  if (amountKey) {
    const total = data.reduce(
      (sum, row) => sum + (Number(row[amountKey]) || 0),
      0,
    );
    const totalsRow: any = {};
    totalsRow[columns[0].key] = "TOTAL";
    totalsRow[amountKey] = total;
    const row = sheet.addRow(totalsRow);
    row.font = { bold: true };
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

// ==========================
// PDF EXPORT (pdfmake — Node server-side printer, standard fonts)
// ==========================

const fonts = {
  Helvetica: {
    normal: "Helvetica",
    bold: "Helvetica-Bold",
    italics: "Helvetica-Oblique",
    bolditalics: "Helvetica-BoldOblique",
  },
};

// Columns whose values should be treated as currency: right-aligned + NPR-formatted
const CURRENCY_KEYS = [
  "amount",
  "totalAmount",
  "income",
  "expense",
  "netProfit",
  "value",
];

function isCurrencyColumn(key: string): boolean {
  return CURRENCY_KEYS.includes(key);
}

export async function exportToPdf(
  title: string,
  columns: { key: string; header: string }[],
  data: any[],
  meta?: { from?: string; to?: string },
): Promise<Buffer> {
  const printer = new PdfPrinter(fonts);

  const headerRow = columns.map((c) => ({
    text: c.header,
    bold: true,
    fillColor: "#0F5132",
    color: "#ffffff",
    alignment: isCurrencyColumn(c.key) ? "right" : "left",
  }));

  const bodyRows = data.map((row, rowIndex) =>
    columns.map((c) => {
      const rawValue = row[c.key];
      const isCurrency = isCurrencyColumn(c.key);
      const displayValue = isCurrency
        ? `NPR ${formatNPR(Number(rawValue) || 0)}`
        : String(rawValue ?? "");

      return {
        text: displayValue,
        alignment: isCurrency ? "right" : "left",
        fillColor: rowIndex % 2 === 1 ? "#f4f6f5" : "#ffffff",
      };
    }),
  );

  const currencyCols = columns.filter((c) => isCurrencyColumn(c.key));
  let totalsRow: any[] | null = null;
  if (currencyCols.length > 0 && data.length > 0) {
    totalsRow = columns.map((c, idx) => {
      if (idx === 0) {
        return { text: "TOTAL", bold: true, fillColor: "#e5e9e7" };
      }
      if (isCurrencyColumn(c.key)) {
        const sum = data.reduce((s, row) => s + (Number(row[c.key]) || 0), 0);
        return {
          text: `NPR ${formatNPR(sum)}`,
          bold: true,
          alignment: "right",
          fillColor: "#e5e9e7",
        };
      }
      return { text: "", fillColor: "#e5e9e7" };
    });
  }

  const tableBody = [headerRow, ...bodyRows, ...(totalsRow ? [totalsRow] : [])];

  const generatedAt = new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const periodText =
    meta?.from || meta?.to
      ? `Report Period: ${meta.from ?? "—"}  to  ${meta.to ?? "—"}`
      : "Report Period: All Time";

  const docDefinition: any = {
    defaultStyle: { font: "Helvetica", fontSize: 9, lineHeight: 1.3 },
    content: [
      // Header block, centered
      {
        text: title,
        fontSize: 20,
        bold: true,
        color: "#0F5132",
        alignment: "center",
        margin: [0, 0, 0, 4],
      },
      {
        text: "Digital Pathshala",
        fontSize: 11,
        bold: true,
        color: "#333333",
        alignment: "center",
        margin: [0, 0, 0, 1],
      },
      {
        text: "Finance Management System",
        fontSize: 9,
        color: "#777777",
        alignment: "center",
        margin: [0, 0, 0, 14],
      },
      // Thin divider line
      {
        canvas: [
          {
            type: "line",
            x1: 0,
            y1: 0,
            x2: 535,
            y2: 0,
            lineWidth: 1,
            lineColor: "#0F5132",
          },
        ],
        margin: [0, 0, 0, 12],
      },
      // Meta info row
      {
        columns: [
          { text: periodText, fontSize: 9, italics: true, color: "#555555" },
          {
            text: `Generated: ${generatedAt}`,
            fontSize: 8,
            color: "#999999",
            alignment: "right",
          },
        ],
        margin: [0, 0, 0, 16],
      },
      // Table
      {
        table: {
          headerRows: 1,
          widths: columns.map(() => "*"),
          body: tableBody,
        },
        layout: {
          hLineWidth: (i: number, node: any) =>
            i === 0 || i === 1 || i === node.table.body.length ? 1 : 0.5,
          vLineWidth: () => 0,
          hLineColor: (i: number) =>
            i === 0 || i === 1 ? "#0F5132" : "#dddddd",
          paddingLeft: () => 10,
          paddingRight: () => 10,
          paddingTop: () => 7,
          paddingBottom: () => 7,
        },
      },
    ],
    footer: (currentPage: number, pageCount: number) => ({
      margin: [30, 10, 30, 0],
      columns: [
        {
          text: "Confidential — Internal Use Only",
          fontSize: 7,
          color: "#aaaaaa",
        },
        {
          text: `Page ${currentPage} of ${pageCount}`,
          fontSize: 7,
          color: "#aaaaaa",
          alignment: "right",
        },
      ],
    }),
    pageMargins: [40, 40, 40, 40],
  };

  const pdfDoc = printer.createPdfKitDocument(docDefinition);

  const tempFilePath = path.join(os.tmpdir(), `report-${Date.now()}.pdf`);
  const writeStream = fs.createWriteStream(tempFilePath);

  return new Promise((resolve, reject) => {
    pdfDoc.pipe(writeStream);
    pdfDoc.end();

    writeStream.on("finish", () => {
      const buffer = fs.readFileSync(tempFilePath);
      fs.unlinkSync(tempFilePath);
      resolve(buffer);
    });

    writeStream.on("error", reject);
  });
}
