'use client';

import React, { useState } from 'react';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { Hash, Download, Loader2, Trash2 } from 'lucide-react';
import { PdfDropzone } from './PdfDropzone';
import {
  renderPdfPageFromBuffer,
  hexToPdfRgb,
  downloadPdfBytes,
} from '@/lib/pdf-client';
import { useToast } from '@/components/ui/Toast';

type NumberPosition =
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'top-left'
  | 'top-center'
  | 'top-right';

type NumberFormat = 'n' | 'n-of-total' | 'page-n' | 'page-n-of-total';

function formatNumberLabel(fmt: NumberFormat, current: number, total: number): string {
  switch (fmt) {
    case 'n-of-total':
      return `${current} / ${total}`;
    case 'page-n':
      return `Page ${current}`;
    case 'page-n-of-total':
      return `Page ${current} of ${total}`;
    default:
      return `${current}`;
  }
}

export function PdfPageNumbersTool() {
  const { showToast } = useToast();

  const [fileName, setFileName] = useState('');
  const [pdfBuffer, setPdfBuffer] = useState<ArrayBuffer | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [previewUrl, setPreviewUrl] = useState('');

  const [position, setPosition] = useState<NumberPosition>('bottom-center');
  const [format, setFormat] = useState<NumberFormat>('page-n-of-total');
  const [startFromPage, setStartFromPage] = useState(1);
  const [firstNumber, setFirstNumber] = useState(1);
  const [fontSize, setFontSize] = useState(11);
  const [marginPt, setMarginPt] = useState(26);
  const [color, setColor] = useState('#3f3f46');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFile = async (file: File) => {
    setIsProcessing(true);
    try {
      const buffer = await file.arrayBuffer();
      const doc = await PDFDocument.load(buffer.slice(0), { ignoreEncryption: true });
      const rendered = await renderPdfPageFromBuffer(buffer, 1, { scale: 0.9 });
      setPdfBuffer(buffer);
      setFileName(file.name.replace(/\.pdf$/i, ''));
      setPageCount(doc.getPageCount());
      setPreviewUrl(rendered.dataUrl);
      showToast(`Loaded ${file.name} (${doc.getPageCount()} pages)`);
    } catch (err) {
      console.error(err);
      showToast('Failed to read PDF file', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplyNumbers = async () => {
    if (!pdfBuffer) return;
    setIsProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(pdfBuffer.slice(0), { ignoreEncryption: true });
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const pdfColor = hexToPdfRgb(color);
      const pages = pdfDoc.getPages();
      const totalDisplayed = Math.max(1, pages.length - (startFromPage - 1) + (firstNumber - 1));

      pages.forEach((page, idx) => {
        const oneBasedPage = idx + 1;
        if (oneBasedPage < startFromPage) return;

        const displayedNum = oneBasedPage - startFromPage + firstNumber;
        const label = formatNumberLabel(format, displayedNum, totalDisplayed);
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(label, fontSize);

        let x = (width - textWidth) / 2;
        if (position.endsWith('left')) x = marginPt;
        else if (position.endsWith('right')) x = Math.max(marginPt, width - marginPt - textWidth);

        const y = position.startsWith('top') ? Math.max(20, height - marginPt) : marginPt;

        page.drawText(label, {
          x,
          y,
          size: fontSize,
          font,
          color: pdfColor,
        });
      });

      const bytes = await pdfDoc.save();
      downloadPdfBytes(bytes, `${fileName || 'document'}-numbered.pdf`);
      showToast('Page numbers added and PDF downloaded!');
    } catch (err) {
      console.error(err);
      showToast('Failed to add page numbers', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const samplePreviewLabel = formatNumberLabel(
    format,
    firstNumber,
    Math.max(1, (pageCount || 10) - (startFromPage - 1) + (firstNumber - 1))
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4 p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs">
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Position on Page
            </label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { id: 'top-left', label: 'Top Left' },
                { id: 'top-center', label: 'Top Center' },
                { id: 'top-right', label: 'Top Right' },
                { id: 'bottom-left', label: 'Bottom Left' },
                { id: 'bottom-center', label: 'Bottom Center' },
                { id: 'bottom-right', label: 'Bottom Right' },
              ] as const).map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  onClick={() => setPosition(pos.id)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold transition-colors ${
                    position === pos.id
                      ? 'bg-orange-600 text-white'
                      : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-orange-400'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Numbering Format
            </label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as NumberFormat)}
              className="w-full px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
            >
              <option value="n">Number only (1, 2, 3...)</option>
              <option value="n-of-total">Fraction (1 / 10)</option>
              <option value="page-n">Page N (Page 1)</option>
              <option value="page-n-of-total">Page N of Total (Page 1 of 10)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                Apply From Page #
              </label>
              <input
                type="number"
                min="1"
                max={Math.max(1, pageCount || 999)}
                value={startFromPage}
                onChange={(e) => setStartFromPage(Math.max(1, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                First Displayed Number
              </label>
              <input
                type="number"
                min="1"
                value={firstNumber}
                onChange={(e) => setFirstNumber(Math.max(1, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Font Size</span>
                <span className="font-bold text-orange-600">{fontSize}pt</span>
              </div>
              <input
                type="range"
                min="8"
                max="20"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Edge Margin</span>
                <span className="font-bold text-orange-600">{marginPt}pt</span>
              </div>
              <input
                type="range"
                min="14"
                max="60"
                value={marginPt}
                onChange={(e) => setMarginPt(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Text Color
            </label>
            <div className="flex items-center gap-2">
              {['#3f3f46', '#000000', '#1e40af', '#ea580c'].map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setColor(hex)}
                  style={{ backgroundColor: hex }}
                  className={`w-7 h-7 rounded-lg border-2 ${
                    color === hex ? 'border-orange-500 scale-110' : 'border-transparent'
                  }`}
                  aria-label={`Color ${hex}`}
                />
              ))}
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
              />
            </div>
          </div>

          {pdfBuffer && (
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={handleApplyNumbers}
                disabled={isProcessing}
                className="flex-1 py-3 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Hash className="w-4 h-4" />}
                Add Page Numbers &amp; Download PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  setPdfBuffer(null);
                  setPreviewUrl('');
                  setFileName('');
                  setPageCount(0);
                }}
                className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-red-500"
                aria-label="Remove PDF"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          {!previewUrl ? (
            <PdfDropzone
              onFileSelected={handleFile}
              isLoading={isProcessing}
              title="Upload PDF to add page numbers"
              subtitle="Customize page number position, starting page, and formatting cleanly in-browser."
            />
          ) : (
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 space-y-2">
              <div className="flex justify-between items-center text-[11px] text-zinc-500">
                <span>Live Position Preview ({pageCount} pages)</span>
                <span>{startFromPage > 1 ? `Page 1 skipped (starts p.${startFromPage})` : samplePreviewLabel}</span>
              </div>
              <div className="relative rounded-xl border border-zinc-200 bg-white overflow-hidden shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewUrl} alt="PDF Page 1 Preview" className="w-full h-auto block" />
                {startFromPage <= 1 && (
                  <span
                    style={{ color }}
                    className={`pointer-events-none absolute font-medium px-2 py-0.5 rounded bg-orange-50/70 border border-orange-300/60 text-xs ${
                      position === 'top-left'
                        ? 'top-3 left-3'
                        : position === 'top-center'
                        ? 'top-3 left-1/2 -translate-x-1/2'
                        : position === 'top-right'
                        ? 'top-3 right-3'
                        : position === 'bottom-left'
                        ? 'bottom-3 left-3'
                        : position === 'bottom-right'
                        ? 'bottom-3 right-3'
                        : 'bottom-3 left-1/2 -translate-x-1/2'
                    }`}
                  >
                    {samplePreviewLabel}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
