'use client';

import React, { useState } from 'react';
import { PDFDocument, StandardFonts, degrees } from 'pdf-lib';
import { Stamp, Download, Loader2, Trash2 } from 'lucide-react';
import { PdfDropzone } from './PdfDropzone';
import {
  renderPdfPageFromBuffer,
  hexToPdfRgb,
  downloadPdfBytes,
} from '@/lib/pdf-client';
import { useToast } from '@/components/ui/Toast';

type WatermarkLayout = 'diagonal' | 'tiled' | 'top' | 'bottom';

export function WatermarkPdfTool() {
  const { showToast } = useToast();

  const [fileName, setFileName] = useState('');
  const [pdfBuffer, setPdfBuffer] = useState<ArrayBuffer | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [previewUrl, setPreviewUrl] = useState('');

  const [text, setText] = useState('CONFIDENTIAL');
  const [layout, setLayout] = useState<WatermarkLayout>('diagonal');
  const [fontSize, setFontSize] = useState(44);
  const [opacity, setOpacity] = useState(25);
  const [rotation, setRotation] = useState(-35);
  const [color, setColor] = useState('#dc2626');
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
      showToast('Failed to load PDF document', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplyWatermark = async () => {
    if (!pdfBuffer) return;
    const watermarkText = text.trim();
    if (!watermarkText) {
      showToast('Please enter watermark text', 'error');
      return;
    }

    setIsProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(pdfBuffer.slice(0), { ignoreEncryption: true });
      const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const pdfColor = hexToPdfRgb(color);
      const alpha = Math.min(1, Math.max(0.05, opacity / 100));

      for (const page of pdfDoc.getPages()) {
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(watermarkText, fontSize);

        if (layout === 'tiled') {
          const tileSize = Math.max(18, Math.round(fontSize * 0.6));
          const stepX = Math.max(160, font.widthOfTextAtSize(watermarkText, tileSize) + 70);
          const stepY = 140;
          for (let y = 40; y < height; y += stepY) {
            for (let x = 20; x < width; x += stepX) {
              page.drawText(watermarkText, {
                x,
                y,
                size: tileSize,
                font,
                color: pdfColor,
                opacity: alpha,
                rotate: degrees(rotation),
              });
            }
          }
        } else if (layout === 'top') {
          page.drawText(watermarkText, {
            x: Math.max(24, (width - font.widthOfTextAtSize(watermarkText, Math.min(24, fontSize))) / 2),
            y: height - 42,
            size: Math.min(24, fontSize),
            font,
            color: pdfColor,
            opacity: alpha,
          });
        } else if (layout === 'bottom') {
          page.drawText(watermarkText, {
            x: Math.max(24, (width - font.widthOfTextAtSize(watermarkText, Math.min(24, fontSize))) / 2),
            y: 26,
            size: Math.min(24, fontSize),
            font,
            color: pdfColor,
            opacity: alpha,
          });
        } else {
          // Centered / Diagonal stamp
          const rad = (rotation * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const cx = width / 2;
          const cy = height / 2;
          page.drawText(watermarkText, {
            x: cx - (textWidth / 2) * cos + (fontSize / 3) * sin,
            y: cy - (textWidth / 2) * sin - (fontSize / 3) * cos,
            size: fontSize,
            font,
            color: pdfColor,
            opacity: alpha,
            rotate: degrees(rotation),
          });
        }
      }

      const bytes = await pdfDoc.save();
      downloadPdfBytes(bytes, `${fileName || 'document'}-watermarked.pdf`);
      showToast('Watermarked PDF downloaded!');
    } catch (err) {
      console.error(err);
      showToast('Failed to apply watermark', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-6 space-y-4 p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs">
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Watermark Text
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. CONFIDENTIAL or DRAFT"
              className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
              Stamp Layout
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {([
                { id: 'diagonal', label: 'Centered' },
                { id: 'tiled', label: 'Tiled Grid' },
                { id: 'top', label: 'Top Header' },
                { id: 'bottom', label: 'Bottom Footer' },
              ] as const).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLayout(opt.id)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    layout === opt.id
                      ? 'bg-orange-600 text-white'
                      : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-orange-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Font Size</span>
                <span className="font-bold text-orange-600">{fontSize}pt</span>
              </div>
              <input
                type="range"
                min="16"
                max="80"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">Opacity</span>
                <span className="font-bold text-orange-600">{opacity}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="95"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
            </div>

            {(layout === 'diagonal' || layout === 'tiled') && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">Rotation</span>
                  <span className="font-bold text-orange-600">{rotation}°</span>
                </div>
                <input
                  type="range"
                  min="-60"
                  max="60"
                  value={rotation}
                  onChange={(e) => setRotation(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Text Color
              </label>
              <div className="flex items-center gap-2">
                {['#dc2626', '#18181b', '#2563eb', '#059669'].map((presetHex) => (
                  <button
                    key={presetHex}
                    type="button"
                    onClick={() => setColor(presetHex)}
                    style={{ backgroundColor: presetHex }}
                    className={`w-7 h-7 rounded-lg border-2 ${
                      color === presetHex ? 'border-orange-500 scale-110' : 'border-transparent'
                    }`}
                    aria-label={`Color ${presetHex}`}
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
          </div>

          {pdfBuffer && (
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={handleApplyWatermark}
                disabled={isProcessing}
                className="flex-1 py-3 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Stamp className="w-4 h-4" />}
                Apply Watermark &amp; Download ({pageCount} Pages)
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

        {/* Upload / Live Page-1 Overlay Preview */}
        <div className="lg:col-span-6">
          {!previewUrl ? (
            <PdfDropzone
              onFileSelected={handleFile}
              isLoading={isProcessing}
              title="Upload PDF to preview & stamp watermark"
              subtitle="Live page-1 preview renders cleanly in your browser before exporting."
            />
          ) : (
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 space-y-2">
              <div className="flex justify-between items-center text-[11px] text-zinc-500">
                <span>Live Page 1 Watermark Preview</span>
                <span>{fileName}.pdf</span>
              </div>
              <div className="relative overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewUrl} alt="PDF Page 1 Preview" className="w-full h-auto block select-none" />
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
                  style={{ opacity: opacity / 100, color }}
                >
                  {layout === 'tiled' ? (
                    <div className="grid grid-cols-2 gap-10 rotate-0">
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <span
                          key={idx}
                          style={{
                            transform: `rotate(${-rotation}deg)`,
                            fontSize: `${Math.max(12, Math.round(fontSize * 0.45))}px`,
                          }}
                          className="font-extrabold tracking-wide whitespace-nowrap"
                        >
                          {text || 'WATERMARK'}
                        </span>
                      ))}
                    </div>
                  ) : layout === 'top' ? (
                    <span
                      className="absolute top-4 font-extrabold tracking-wide whitespace-nowrap"
                      style={{ fontSize: `${Math.min(18, Math.round(fontSize * 0.5))}px` }}
                    >
                      {text || 'WATERMARK'}
                    </span>
                  ) : layout === 'bottom' ? (
                    <span
                      className="absolute bottom-4 font-extrabold tracking-wide whitespace-nowrap"
                      style={{ fontSize: `${Math.min(18, Math.round(fontSize * 0.5))}px` }}
                    >
                      {text || 'WATERMARK'}
                    </span>
                  ) : (
                    <span
                      style={{
                        transform: `rotate(${-rotation}deg)`,
                        fontSize: `${Math.max(16, Math.round(fontSize * 0.65))}px`,
                      }}
                      className="font-extrabold tracking-wide whitespace-nowrap"
                    >
                      {text || 'WATERMARK'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
