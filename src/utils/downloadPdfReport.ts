import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface PdfTable {
  head: string[];
  body: (string | number)[][];
}

export interface PdfReportData {
  title: string;
  subtitle?: string;
  summary?: string[];
  tables: PdfTable[];
  filename: string;
}

export interface PdfPreview {
  url: string;
  filename: string;
  blob: Blob;
  revoke: () => void;
}

function buildDoc(data: PdfReportData) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(data.title, 14, 16);

  doc.setFontSize(10);
  let y = 23;
  doc.text(`Generado: ${new Date().toLocaleString()}`, 14, y);
  y += 6;

  if (data.subtitle) {
    doc.text(data.subtitle, 14, y);
    y += 6;
  }

  (data.summary ?? []).forEach((line) => {
    doc.text(line, 14, y);
    y += 6;
  });

  let startY = y + 2;
  data.tables.forEach((table, index) => {
    autoTable(doc, {
      startY,
      head: [table.head],
      body: table.body,
      styles: { fontSize: 8 },
      headStyles: { fillColor: index === 0 ? [41, 37, 24] : [217, 154, 18] },
    });

    const lastY =
      (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable
        ?.finalY ?? startY;
    startY = lastY + 8;
  });

  return doc;
}

/**
 * Genera el PDF y devuelve una URL temporal (blob) para previsualizarlo
 * dentro de la aplicación. Recuerda llamar a `revoke()` cuando ya no se use.
 */
export function createPdfPreview(data: PdfReportData): PdfPreview {
  const doc = buildDoc(data);
  const blob = doc.output('blob') as Blob;
  const url = URL.createObjectURL(blob);

  return {
    url,
    filename: data.filename,
    blob,
    revoke: () => URL.revokeObjectURL(url),
  };
}

export function downloadTablePdf(data: PdfReportData) {
  buildDoc(data).save(data.filename);
}
