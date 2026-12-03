import { rgb } from 'pdf-lib';

let pdfjsPromise: Promise<typeof import('pdfjs-dist')> | null = null;

/** Lazily load pdfjs-dist on the client and bind the local Web Worker. */
export async function getPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((mod) => {
      mod.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      return mod;
    });
  }
  return pdfjsPromise;
}

/** Open a PDF buffer in PDF.js without detaching the caller's ArrayBuffer. */
export async function openPdfDocument(buffer: ArrayBuffer) {
  const pdfjs = await getPdfJs();
  const dataCopy = new Uint8Array(buffer.slice(0));
  return pdfjs.getDocument({ data: dataCopy }).promise;
}

export interface RenderedPageResult {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
  pointWidth: number;
  pointHeight: number;
}

/** Render a single 1-based page from an open PDF.js document into an image data URL. */
export async function renderOpenPage(
  pdfDoc: Awaited<ReturnType<typeof openPdfDocument>>,
  pageNumber: number,
  options: {
    scale?: number;
    mimeType?: 'image/jpeg' | 'image/png';
    quality?: number;
  } = {}
): Promise<RenderedPageResult> {
  const { scale = 1.2, mimeType = 'image/jpeg', quality = 0.9 } = options;
  const page = await pdfDoc.getPage(pageNumber);
  const baseViewport = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));

  const ctx = canvas.getContext('2d');
  if (ctx && mimeType === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  await page.render({ canvas, viewport }).promise;
  const dataUrl = canvas.toDataURL(mimeType, quality);

  return {
    pageNumber,
    dataUrl,
    width: canvas.width,
    height: canvas.height,
    pointWidth: baseViewport.width,
    pointHeight: baseViewport.height,
  };
}

/** Render a single 1-based page directly from a PDF ArrayBuffer. */
export async function renderPdfPageFromBuffer(
  buffer: ArrayBuffer,
  pageNumber: number,
  options?: {
    scale?: number;
    mimeType?: 'image/jpeg' | 'image/png';
    quality?: number;
  }
): Promise<RenderedPageResult> {
  const pdfDoc = await openPdfDocument(buffer);
  try {
    return await renderOpenPage(pdfDoc, pageNumber, options);
  } finally {
    await pdfDoc.cleanup();
  }
}

/** Convert a #RRGGBB hex string into a pdf-lib RGB color value. */
export function hexToPdfRgb(hex: string) {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return rgb(0.15, 0.15, 0.15);
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return rgb(isNaN(r) ? 0.15 : r, isNaN(g) ? 0.15 : g, isNaN(b) ? 0.15 : b);
}

/** Trigger browser download for a Blob. */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Trigger browser download for raw pdf-lib Uint8Array bytes. */
export function downloadPdfBytes(bytes: Uint8Array, filename: string) {
  const blob = new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' });
  downloadBlob(blob, filename);
}

/** Trigger browser download for a data URL image or file. */
export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/** Human-readable file size formatter. */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
