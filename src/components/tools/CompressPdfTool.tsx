'use client';

import React, { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { jsPDF } from 'jspdf';
import { Download, Loader2, Minimize2, FileText, Trash2, CheckCircle2 } from 'lucide-react';
import { PdfDropzone } from './PdfDropzone';
import {
  openPdfDocument,
  renderOpenPage,
  downloadBlob,
  downloadPdfBytes,
  formatFileSize,
} from '@/lib/pdf-client';
import { useToast } from '@/components/ui/Toast';

type CompressionPreset = 'lossless' | 'light' | 'balanced' | 'extreme';

const PRESET_CONFIG: Record<
  CompressionPreset,
  { label: string; desc: string; scale?: number; quality?: number }
> = {
  lossless: {
    label: 'Lossless Stream Trim',
    desc: 'Preserves 100% vector text & strips unused PDF objects/metadata.',
  },
  light: {
    label: 'Light (High Quality)',
    desc: '1.4x resolution & 85% JPEG compression — crisp readability.',
    scale: 1.4,
    quality: 0.85,
  },
  balanced: {
    label: 'Recommended (Balanced)',
    desc: '1.1x resolution & 68% JPEG compression — great size/quality ratio.',
    scale: 1.1,
    quality: 0.68,
  },
  extreme: {
    label: 'Strong Compression',
    desc: '0.85x resolution & 48% JPEG compression — smallest file size.',
    scale: 0.85,
    quality: 0.48,
  },
};

export function CompressPdfTool() {
  const { showToast } = useToast();

  const [fileInfo, setFileInfo] = useState<{ name: string; size: number; pages: number } | null>(null);
  const [pdfBuffer, setPdfBuffer] = useState<ArrayBuffer | null>(null);
  const [preset, setPreset] = useState<CompressionPreset>('balanced');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState('');
  const [result, setResult] = useState<{ size: number; url: string; filename: string } | null>(null);

  const handleFile = async (file: File) => {
    try {
      const buffer = await file.arrayBuffer();
      const doc = await PDFDocument.load(buffer.slice(0), { ignoreEncryption: true });
      setPdfBuffer(buffer);
      setFileInfo({
        name: file.name,
        size: file.size,
        pages: doc.getPageCount(),
      });
      setResult(null);
      showToast(`Loaded ${file.name} (${doc.getPageCount()} pages)`);
    } catch (err) {
      console.error(err);
      showToast('Failed to read PDF file', 'error');
    }
  };

  const handleCompress = async () => {
    if (!pdfBuffer || !fileInfo) return;
    setIsProcessing(true);
    setResult(null);

    const outName = fileInfo.name.replace(/\.pdf$/i, '') + '-compressed.pdf';

    try {
      if (preset === 'lossless') {
        setProgress('Repacking PDF object streams...');
        const srcDoc = await PDFDocument.load(pdfBuffer.slice(0), { ignoreEncryption: true });
        srcDoc.setTitle('');
        srcDoc.setSubject('');
        srcDoc.setKeywords([]);
        srcDoc.setProducer('HakaTools');
        const bytes = await srcDoc.save({ useObjectStreams: true });
        const blob = new Blob([bytes as unknown as BlobPart], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setResult({ size: blob.size, url, filename: outName });
        downloadPdfBytes(bytes, outName);
        showToast('Lossless PDF optimization finished!');
        return;
      }

      const cfg = PRESET_CONFIG[preset];
      const pdfDoc = await openPdfDocument(pdfBuffer);
      const total = pdfDoc.numPages;

      let outPdf: jsPDF | null = null;

      for (let p = 1; p <= total; p++) {
        setProgress(`Optimizing page ${p} of ${total}...`);
        const rendered = await renderOpenPage(pdfDoc, p, {
          scale: cfg.scale || 1.1,
          mimeType: 'image/jpeg',
          quality: cfg.quality || 0.68,
        });

        const wMm = (rendered.pointWidth * 25.4) / 72;
        const hMm = (rendered.pointHeight * 25.4) / 72;
        const orientation = wMm > hMm ? 'landscape' : 'portrait';

        if (!outPdf) {
          outPdf = new jsPDF({
            orientation,
            unit: 'mm',
            format: [wMm, hMm],
            compress: true,
          });
        } else {
          outPdf.addPage([wMm, hMm], orientation);
        }

        outPdf.addImage(rendered.dataUrl, 'JPEG', 0, 0, wMm, hMm, undefined, 'FAST');
      }

      await pdfDoc.cleanup();

      if (!outPdf) throw new Error('No pages rendered');
      const outBlob = outPdf.output('blob');
      const url = URL.createObjectURL(outBlob);
      setResult({ size: outBlob.size, url, filename: outName });
      downloadBlob(outBlob, outName);
      showToast('Compressed PDF downloaded!');
    } catch (err) {
      console.error(err);
      showToast('Failed to compress PDF', 'error');
    } finally {
      setIsProcessing(false);
      setProgress('');
    }
  };

  const savingsPct =
    fileInfo && result
      ? Math.round(((fileInfo.size - result.size) / fileInfo.size) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Compression Level Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {(Object.keys(PRESET_CONFIG) as CompressionPreset[]).map((key) => {
          const item = PRESET_CONFIG[key];
          const active = preset === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                active
                  ? 'border-orange-500 bg-orange-50/60 dark:bg-orange-950/20 shadow-2xs'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-orange-300'
              }`}
            >
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                {item.label}
              </div>
              <div className="text-[11px] text-zinc-500 mt-1 leading-snug">{item.desc}</div>
            </button>
          );
        })}
      </div>

      {!fileInfo ? (
        <PdfDropzone
          onFileSelected={handleFile}
          title="Click or drag a PDF file here to compress"
          subtitle="Shrink image-heavy or scanned PDFs directly in your browser without uploading files."
        />
      ) : (
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                  {fileInfo.name}
                </div>
                <div className="text-xs text-zinc-500">
                  Original Size: <strong>{formatFileSize(fileInfo.size)}</strong> • {fileInfo.pages} Pages
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFileInfo(null);
                setPdfBuffer(null);
                setResult(null);
              }}
              className="p-2 rounded-xl text-zinc-400 hover:text-red-500"
              aria-label="Remove file"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCompress}
            disabled={isProcessing}
            className="w-full py-3 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{progress || 'Compressing PDF...'}</span>
              </>
            ) : (
              <>
                <Minimize2 className="w-4 h-4" />
                <span>Compress &amp; Download PDF</span>
              </>
            )}
          </button>

          {result && (
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="text-xs">
                  <div className="font-bold text-emerald-900 dark:text-emerald-200">
                    New Size: {formatFileSize(result.size)}{' '}
                    {savingsPct > 0
                      ? `(${savingsPct}% smaller!)`
                      : '(Already compact / minimal reduction)'}
                  </div>
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    Before: {formatFileSize(fileInfo.size)}
                  </div>
                </div>
              </div>
              <a
                href={result.url}
                download={result.filename}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download Again
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
