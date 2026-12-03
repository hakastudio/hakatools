'use client';

import React, { useState } from 'react';
import { PDFDocument, degrees } from 'pdf-lib';
import {
  RotateCw,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Copy,
  Trash2,
  Download,
  RefreshCw,
  Loader2,
  ArrowLeftRight,
} from 'lucide-react';
import { PdfDropzone } from './PdfDropzone';
import { openPdfDocument, renderOpenPage, downloadPdfBytes } from '@/lib/pdf-client';
import { useToast } from '@/components/ui/Toast';

interface PageCardItem {
  uid: string;
  sourcePageIndex: number; // 0-based original page index
  rotationDelta: number; // 0, 90, 180, 270
  thumbnailUrl: string;
}

export function OrganizeRotatePdfTool() {
  const { showToast } = useToast();

  const [fileName, setFileName] = useState('');
  const [pdfBuffer, setPdfBuffer] = useState<ArrayBuffer | null>(null);
  const [pages, setPages] = useState<PageCardItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleFile = async (file: File) => {
    setIsLoading(true);
    setPages([]);
    try {
      const buffer = await file.arrayBuffer();
      const pdfDoc = await openPdfDocument(buffer);
      const total = pdfDoc.numPages;
      const items: PageCardItem[] = [];

      for (let p = 1; p <= total; p++) {
        const rendered = await renderOpenPage(pdfDoc, p, {
          scale: 0.45,
          mimeType: 'image/jpeg',
          quality: 0.75,
        });
        items.push({
          uid: `${Date.now()}-${p}`,
          sourcePageIndex: p - 1,
          rotationDelta: 0,
          thumbnailUrl: rendered.dataUrl,
        });
      }

      await pdfDoc.cleanup();
      setPdfBuffer(buffer);
      setFileName(file.name.replace(/\.pdf$/i, ''));
      setPages(items);
      showToast(`Loaded ${items.length} pages ready to rotate or reorder`);
    } catch (err) {
      console.error(err);
      showToast('Failed to load PDF pages', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const rotatePage = (uid: string, delta: 90 | -90) => {
    setPages((prev) =>
      prev.map((p) =>
        p.uid === uid
          ? { ...p, rotationDelta: (p.rotationDelta + delta + 360) % 360 }
          : p
      )
    );
  };

  const rotateAll = (delta: 90 | -90) => {
    setPages((prev) =>
      prev.map((p) => ({
        ...p,
        rotationDelta: (p.rotationDelta + delta + 360) % 360,
      }))
    );
  };

  const movePage = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= pages.length) return;
    setPages((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const duplicatePage = (index: number) => {
    setPages((prev) => {
      const source = prev[index];
      const clone: PageCardItem = {
        ...source,
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      };
      const copy = [...prev];
      copy.splice(index + 1, 0, clone);
      return copy;
    });
  };

  const deletePage = (uid: string) => {
    if (pages.length <= 1) {
      showToast('At least one page must remain in the PDF', 'error');
      return;
    }
    setPages((prev) => prev.filter((p) => p.uid !== uid));
  };

  const reverseOrder = () => {
    setPages((prev) => [...prev].reverse());
  };

  const handleExport = async () => {
    if (!pdfBuffer || pages.length === 0) return;
    setIsSaving(true);
    try {
      const sourceDoc = await PDFDocument.load(pdfBuffer.slice(0), { ignoreEncryption: true });
      const outDoc = await PDFDocument.create();

      for (const item of pages) {
        const [copiedPage] = await outDoc.copyPages(sourceDoc, [item.sourcePageIndex]);
        if (item.rotationDelta !== 0) {
          const existingAngle = copiedPage.getRotation().angle;
          copiedPage.setRotation(degrees((existingAngle + item.rotationDelta) % 360));
        }
        outDoc.addPage(copiedPage);
      }

      const bytes = await outDoc.save();
      downloadPdfBytes(bytes, `${fileName || 'organized'}-edited.pdf`);
      showToast('Organized PDF saved cleanly!');
    } catch (err) {
      console.error(err);
      showToast('Failed to export organized PDF', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {pages.length === 0 ? (
        <PdfDropzone
          onFileSelected={handleFile}
          isLoading={isLoading}
          title="Click or drag a PDF file to rotate or organize pages"
          subtitle="Reorder pages, rotate individual or all pages, duplicate, or delete unwanted pages locally."
        />
      ) : (
        <>
          {/* Bulk Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
              {fileName}.pdf ({pages.length} active pages)
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => rotateAll(-90)}
                className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-orange-500 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Rotate All -90°
              </button>
              <button
                type="button"
                onClick={() => rotateAll(90)}
                className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-orange-500 flex items-center gap-1"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Rotate All +90°
              </button>
              <button
                type="button"
                onClick={reverseOrder}
                className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-orange-500 flex items-center gap-1"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Reverse Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setPages([]);
                  setPdfBuffer(null);
                  setFileName('');
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-zinc-500 hover:text-red-500 flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                New PDF
              </button>
              <button
                type="button"
                onClick={handleExport}
                disabled={isSaving}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                Save &amp; Download PDF
              </button>
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {pages.map((p, idx) => (
              <div
                key={p.uid}
                className="p-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xs flex flex-col justify-between space-y-2.5"
              >
                <div className="relative aspect-[3/4] rounded-xl bg-zinc-50 dark:bg-zinc-850 overflow-hidden flex items-center justify-center border border-zinc-100 dark:border-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.thumbnailUrl}
                    alt={`Page ${idx + 1}`}
                    style={{ transform: `rotate(${p.rotationDelta}deg)` }}
                    className="max-w-full max-h-full object-contain transition-transform duration-200"
                  />
                  <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md bg-zinc-900/80 text-white text-[10px] font-bold">
                    #{idx + 1}
                  </span>
                  {p.rotationDelta !== 0 && (
                    <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-orange-600 text-white text-[10px] font-bold">
                      {p.rotationDelta}°
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-5 gap-1 pt-0.5">
                  <button
                    type="button"
                    onClick={() => movePage(idx, -1)}
                    disabled={idx === 0}
                    title="Move left"
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-orange-500 disabled:opacity-30 flex justify-center"
                  >
                    <ArrowLeft className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rotatePage(p.uid, 90)}
                    title="Rotate +90°"
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-orange-500 flex justify-center"
                  >
                    <RotateCw className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicatePage(idx)}
                    title="Duplicate page"
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-orange-500 flex justify-center"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => movePage(idx, 1)}
                    disabled={idx === pages.length - 1}
                    title="Move right"
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-orange-500 disabled:opacity-30 flex justify-center"
                  >
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePage(p.uid)}
                    title="Delete page"
                    className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-red-500 hover:border-red-300 flex justify-center"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
