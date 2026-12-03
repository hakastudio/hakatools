'use client';

import React, { useState } from 'react';
import { Download, Loader2, Trash2, RefreshCw, Image as ImageIcon } from 'lucide-react';
import { PdfDropzone } from './PdfDropzone';
import {
  openPdfDocument,
  renderOpenPage,
  downloadDataUrl,
  formatFileSize,
} from '@/lib/pdf-client';
import { useToast } from '@/components/ui/Toast';

interface RenderedPage {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
}

export function PdfToJpgConverter() {
  const { showToast } = useToast();

  const [fileName, setFileName] = useState('');
  const [pdfBuffer, setPdfBuffer] = useState<ArrayBuffer | null>(null);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png'>('image/jpeg');
  const [scale, setScale] = useState<number>(1.5);
  const [quality, setQuality] = useState<number>(90);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [isRendering, setIsRendering] = useState(false);
  const [progressText, setProgressText] = useState('');

  const renderPages = async (
    buffer: ArrayBuffer,
    targetFormat: 'image/jpeg' | 'image/png',
    targetScale: number,
    targetQuality: number
  ) => {
    setIsRendering(true);
    setPages([]);
    try {
      const pdfDoc = await openPdfDocument(buffer);
      const total = pdfDoc.numPages;
      const results: RenderedPage[] = [];

      for (let p = 1; p <= total; p++) {
        setProgressText(`Rendering page ${p} of ${total}...`);
        const rendered = await renderOpenPage(pdfDoc, p, {
          scale: targetScale,
          mimeType: targetFormat,
          quality: targetQuality / 100,
        });
        results.push({
          pageNumber: p,
          dataUrl: rendered.dataUrl,
          width: rendered.width,
          height: rendered.height,
        });
      }

      await pdfDoc.cleanup();
      setPages(results);
      showToast(`Converted ${results.length} PDF page(s) successfully!`);
    } catch (err) {
      console.error(err);
      showToast('Failed to render PDF pages. Ensure the PDF is not corrupted or password locked.', 'error');
    } finally {
      setIsRendering(false);
      setProgressText('');
    }
  };

  const handleFile = async (file: File) => {
    const buffer = await file.arrayBuffer();
    setFileName(file.name.replace(/\.pdf$/i, ''));
    setPdfBuffer(buffer);
    await renderPages(buffer, format, scale, quality);
  };

  const ext = format === 'image/png' ? 'png' : 'jpg';

  const downloadAll = () => {
    pages.forEach((p, idx) => {
      setTimeout(() => {
        downloadDataUrl(p.dataUrl, `${fileName || 'page'}-${p.pageNumber}.${ext}`);
      }, idx * 250);
    });
    showToast(`Downloading ${pages.length} ${ext.toUpperCase()} images...`);
  };

  const approxDataUrlSize = (dataUrl: string) => {
    const base64Len = dataUrl.split(',')[1]?.length || 0;
    return formatFileSize(Math.floor((base64Len * 3) / 4));
  };

  return (
    <div className="space-y-6">
      {/* Settings */}
      <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
            Output Image Format
          </label>
          <div className="grid grid-cols-2 gap-2">
            {([
              { id: 'image/jpeg', label: 'JPG' },
              { id: 'image/png', label: 'PNG' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFormat(opt.id)}
                className={`py-2 rounded-xl text-xs font-bold transition-colors ${
                  format === opt.id
                    ? 'bg-orange-600 text-white'
                    : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-orange-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
            Render Resolution
          </label>
          <select
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
          >
            <option value={1}>Standard (1.0x)</option>
            <option value={1.5}>Crisp HD (1.5x)</option>
            <option value={2}>Ultra High-Res (2.0x)</option>
          </select>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {format === 'image/jpeg' ? 'JPG Quality' : 'PNG Lossless'}
            </label>
            {format === 'image/jpeg' && (
              <span className="text-xs font-bold text-orange-600">{quality}%</span>
            )}
          </div>
          {format === 'image/jpeg' ? (
            <input
              type="range"
              min="40"
              max="100"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer"
            />
          ) : (
            <div className="text-[11px] text-zinc-500 pt-1.5">
              PNG outputs lossless RGB frames cleanly.
            </div>
          )}
        </div>
      </div>

      <PdfDropzone
        onFileSelected={handleFile}
        isLoading={isRendering}
        title="Click or drag a PDF file here to convert to JPG/PNG"
        subtitle={
          isRendering && progressText
            ? progressText
            : 'Every PDF page renders cleanly into crisp downloadable images in your browser.'
        }
      />

      {pdfBuffer && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-800 dark:text-zinc-200">
            <ImageIcon className="w-4 h-4 text-orange-500" />
            <span>
              {fileName}.pdf ({pages.length} page{pages.length === 1 ? '' : 's'})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isRendering}
              onClick={() => renderPages(pdfBuffer, format, scale, quality)}
              className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-orange-500 flex items-center gap-1.5 disabled:opacity-50"
            >
              {isRendering ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
              Re-render Pages
            </button>
            {pages.length > 0 && (
              <button
                type="button"
                onClick={downloadAll}
                className="px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" />
                Download All ({pages.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setPdfBuffer(null);
                setPages([]);
                setFileName('');
              }}
              className="p-1.5 rounded-xl text-zinc-400 hover:text-red-500"
              aria-label="Clear PDF"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {pages.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pages.map((p) => (
            <div
              key={p.pageNumber}
              className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs flex flex-col justify-between space-y-3"
            >
              <div className="rounded-xl overflow-hidden border border-zinc-100 dark:border-zinc-800 bg-zinc-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.dataUrl}
                  alt={`Page ${p.pageNumber}`}
                  className="w-full h-56 object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  Page {p.pageNumber}
                </span>
                <span>
                  {p.width}×{p.height}px • ~{approxDataUrlSize(p.dataUrl)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => downloadDataUrl(p.dataUrl, `${fileName || 'page'}-${p.pageNumber}.${ext}`)}
                className="w-full py-2 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/40 dark:hover:bg-orange-950/60 text-orange-600 dark:text-orange-400 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download {ext.toUpperCase()}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
