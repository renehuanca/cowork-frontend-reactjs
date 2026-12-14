import { Download, X } from 'lucide-react';

export interface PdfPreviewState {
  url: string;
  filename: string;
}

interface PdfViewerModalProps {
  preview: PdfPreviewState | null;
  onClose: () => void;
}

export function PdfViewerModal({ preview, onClose }: PdfViewerModalProps) {
  if (!preview) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-viewer-title"
    >
      <div className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-ink/10 p-5">
          <div className="min-w-0">
            <h2 id="pdf-viewer-title" className="font-display text-xl">
              Vista previa del PDF
            </h2>
            <p className="mt-1 truncate text-sm text-ink/60">{preview.filename}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={preview.url}
              download={preview.filename}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-white transition-colors hover:opacity-90"
            >
              <Download size={16} /> Descargar
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 text-ink/60"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 bg-ink/5">
          <iframe
            key={preview.url}
            src={preview.url}
            title={`Vista previa de ${preview.filename}`}
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
