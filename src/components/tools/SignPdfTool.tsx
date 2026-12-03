'use client';

import React, { useState, useRef, useEffect } from 'react';
import { PDFDocument } from 'pdf-lib';
import { PenTool, Eraser, Upload, Download, Loader2, Trash2, Type } from 'lucide-react';
import { PdfDropzone } from './PdfDropzone';
import { openPdfDocument, renderOpenPage, downloadPdfBytes } from '@/lib/pdf-client';
import { useToast } from '@/components/ui/Toast';

type SignatureMode = 'draw' | 'type' | 'upload';

function renderTypedSignaturePng(name: string, inkColor: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 560;
  canvas.height = 180;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = inkColor;
  ctx.font = 'italic 64px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name.trim() || 'Signature', canvas.width / 2, canvas.height / 2);
  return canvas.toDataURL('image/png');
}

export function SignPdfTool() {
  const { showToast } = useToast();

  // Signature creation state
  const [sigMode, setSigMode] = useState<SignatureMode>('draw');
  const [inkColor, setInkColor] = useState('#111827');
  const [typedName, setTypedName] = useState('Jordan Rivera');
  const [signatureDataUrl, setSignatureDataUrl] = useState('');
  const [hasDrawn, setHasDrawn] = useState(false);

  const padRef = useRef<HTMLCanvasElement>(null);
  const uploadSigRef = useRef<HTMLInputElement>(null);
  const isDrawingRef = useRef(false);

  // PDF document & placement state
  const [fileName, setFileName] = useState('');
  const [pdfBuffer, setPdfBuffer] = useState<ArrayBuffer | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [targetPage, setTargetPage] = useState(1);
  const [pagePreviewUrl, setPagePreviewUrl] = useState('');
  const [xPercent, setXPercent] = useState(65);
  const [yPercent, setYPercent] = useState(82);
  const [widthPercent, setWidthPercent] = useState(24);
  const [isLoadingPage, setIsLoadingPage] = useState(false);
  const [isSigning, setIsSigning] = useState(false);

  useEffect(() => {
    if (sigMode === 'type') {
      setSignatureDataUrl(renderTypedSignaturePng(typedName, inkColor));
    }
  }, [sigMode, typedName, inkColor]);

  const getPadCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = padRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = padRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPadCoords(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
    setHasDrawn(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !padRef.current) return;
    const ctx = padRef.current.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPadCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onPointerUp = () => {
    if (!isDrawingRef.current || !padRef.current) return;
    isDrawingRef.current = false;
    setSignatureDataUrl(padRef.current.toDataURL('image/png'));
  };

  const clearPad = () => {
    const canvas = padRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasDrawn(false);
    if (sigMode === 'draw') setSignatureDataUrl('');
  };

  const handleSigUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSignatureDataUrl(reader.result);
        showToast('Signature image loaded!');
      }
    };
    reader.readAsDataURL(file);
  };

  const renderPreviewPage = async (buffer: ArrayBuffer, pageNum: number) => {
    setIsLoadingPage(true);
    try {
      const pdfDoc = await openPdfDocument(buffer);
      const rendered = await renderOpenPage(pdfDoc, pageNum, { scale: 0.95 });
      await pdfDoc.cleanup();
      setPagePreviewUrl(rendered.dataUrl);
    } catch (err) {
      console.error(err);
      showToast('Failed to render selected PDF page', 'error');
    } finally {
      setIsLoadingPage(false);
    }
  };

  const handlePdfSelected = async (file: File) => {
    setIsLoadingPage(true);
    try {
      const buffer = await file.arrayBuffer();
      const doc = await PDFDocument.load(buffer.slice(0), { ignoreEncryption: true });
      const total = doc.getPageCount();
      setPdfBuffer(buffer);
      setFileName(file.name.replace(/\.pdf$/i, ''));
      setPageCount(total);
      setTargetPage(1);
      await renderPreviewPage(buffer, 1);
      showToast(`Loaded ${file.name} (${total} pages)`);
    } catch (err) {
      console.error(err);
      showToast('Failed to load PDF file', 'error');
      setIsLoadingPage(false);
    }
  };

  const handleTargetPageChange = async (nextPage: number) => {
    const clamped = Math.min(pageCount, Math.max(1, nextPage));
    setTargetPage(clamped);
    if (pdfBuffer) {
      await renderPreviewPage(pdfBuffer, clamped);
    }
  };

  const handleSignPdf = async () => {
    if (!pdfBuffer) {
      showToast('Please upload a PDF document first', 'error');
      return;
    }
    const activeSig =
      sigMode === 'type' ? renderTypedSignaturePng(typedName, inkColor) : signatureDataUrl;

    if (!activeSig) {
      showToast('Please draw, type, or upload a signature first', 'error');
      return;
    }

    setIsSigning(true);
    try {
      const pdfDoc = await PDFDocument.load(pdfBuffer.slice(0), { ignoreEncryption: true });
      const isJpg = activeSig.startsWith('data:image/jpeg') || activeSig.startsWith('data:image/jpg');
      const sigBytes = await fetch(activeSig).then((r) => r.arrayBuffer());
      const embeddedImage = isJpg ? await pdfDoc.embedJpg(sigBytes) : await pdfDoc.embedPng(sigBytes);

      const page = pdfDoc.getPage(Math.min(pdfDoc.getPageCount() - 1, Math.max(0, targetPage - 1)));
      const { width: pageW, height: pageH } = page.getSize();

      const sigDrawW = (widthPercent / 100) * pageW;
      const sigDrawH = (embeddedImage.height / embeddedImage.width) * sigDrawW;

      // Convert top-left screen % (xPercent center, yPercent from top) into PDF bottom-left coordinates
      const centerX = (xPercent / 100) * pageW;
      const centerYFromTop = (yPercent / 100) * pageH;
      const drawX = Math.min(pageW - sigDrawW, Math.max(0, centerX - sigDrawW / 2));
      const drawY = Math.min(pageH - sigDrawH, Math.max(0, pageH - centerYFromTop - sigDrawH / 2));

      page.drawImage(embeddedImage, {
        x: drawX,
        y: drawY,
        width: sigDrawW,
        height: sigDrawH,
      });

      const bytes = await pdfDoc.save();
      downloadPdfBytes(bytes, `${fileName || 'document'}-signed.pdf`);
      showToast('Signed PDF downloaded cleanly!');
    } catch (err) {
      console.error(err);
      showToast('Failed to embed signature into PDF', 'error');
    } finally {
      setIsSigning(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Signature Builder + Placement */}
        <div className="lg:col-span-6 space-y-5">
          {/* Step 1: Signature Maker */}
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600 flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5" />
                1. Create Signature
              </h4>
              <div className="flex items-center gap-1.5">
                {['#111827', '#1e3a8a', '#0f766e'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setInkColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-5 h-5 rounded-full border-2 ${
                      inkColor === c ? 'border-orange-500 scale-110' : 'border-transparent'
                    }`}
                    aria-label={`Ink ${c}`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-850">
              {([
                { id: 'draw', label: 'Draw', icon: PenTool },
                { id: 'type', label: 'Type', icon: Type },
                { id: 'upload', label: 'Upload Image', icon: Upload },
              ] as const).map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSigMode(tab.id)}
                    className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      sigMode === tab.id
                        ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-2xs'
                        : 'text-zinc-500'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {sigMode === 'draw' && (
              <div className="space-y-2">
                <div className="relative rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white overflow-hidden">
                  <canvas
                    ref={padRef}
                    width={560}
                    height={180}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    className="w-full h-36 touch-none cursor-crosshair block"
                  />
                  {!hasDrawn && (
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-zinc-400">
                      Sign here using mouse or touch
                    </span>
                  )}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={clearPad}
                    className="text-xs font-semibold text-zinc-500 hover:text-red-500 flex items-center gap-1"
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    Clear Pad
                  </button>
                </div>
              </div>
            )}

            {sigMode === 'type' && (
              <div className="space-y-2">
                <input
                  type="text"
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                  placeholder="Type your signature name..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                />
                {signatureDataUrl && (
                  <div className="p-2 rounded-xl border border-zinc-200 bg-white flex justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={signatureDataUrl} alt="Typed signature preview" className="h-20 object-contain" />
                  </div>
                )}
              </div>
            )}

            {sigMode === 'upload' && (
              <div className="space-y-2">
                <input
                  ref={uploadSigRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleSigUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => uploadSigRef.current?.click()}
                  className="w-full py-5 rounded-xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-orange-500 text-xs font-semibold text-zinc-600 dark:text-zinc-300 flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4 text-orange-500" />
                  Select Transparent PNG or JPG Signature
                </button>
                {signatureDataUrl && (
                  <div className="p-2 rounded-xl border border-zinc-200 bg-white flex justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={signatureDataUrl} alt="Uploaded signature" className="h-20 object-contain" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Step 2: Placement Controls */}
          {pdfBuffer && (
            <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-xs uppercase tracking-wider text-orange-600">
                  2. Position &amp; Page
                </h4>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-zinc-500">Page:</span>
                  <input
                    type="number"
                    min="1"
                    max={pageCount}
                    value={targetPage}
                    onChange={(e) => handleTargetPageChange(Number(e.target.value))}
                    className="w-16 px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-center font-bold"
                  />
                  <span className="text-zinc-400">/ {pageCount}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setXPercent(75);
                    setYPercent(84);
                  }}
                  className="py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-semibold hover:border-orange-500"
                >
                  Bottom Right
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setXPercent(25);
                    setYPercent(84);
                  }}
                  className="py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-semibold hover:border-orange-500"
                >
                  Bottom Left
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setXPercent(50);
                    setYPercent(50);
                  }}
                  className="py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-semibold hover:border-orange-500"
                >
                  Center Page
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-600 dark:text-zinc-400">Horizontal X</span>
                    <span className="font-bold text-orange-600">{xPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={xPercent}
                    onChange={(e) => setXPercent(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-600 dark:text-zinc-400">Vertical Y</span>
                    <span className="font-bold text-orange-600">{yPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="92"
                    value={yPercent}
                    onChange={(e) => setYPercent(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-600 dark:text-zinc-400">Signature Width</span>
                    <span className="font-bold text-orange-600">{widthPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="50"
                    value={widthPercent}
                    onChange={(e) => setWidthPercent(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleSignPdf}
                  disabled={isSigning}
                  className="flex-1 py-3 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  {isSigning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  Sign &amp; Download PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPdfBuffer(null);
                    setPagePreviewUrl('');
                    setFileName('');
                    setPageCount(0);
                  }}
                  className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-zinc-400 hover:text-red-500"
                  aria-label="Remove PDF"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: PDF Upload + Interactive Signature Placement Preview */}
        <div className="lg:col-span-6">
          {!pagePreviewUrl ? (
            <PdfDropzone
              onFileSelected={handlePdfSelected}
              isLoading={isLoadingPage}
              title="Upload PDF document to sign"
              subtitle="Draw or type your signature on the left, position it visually, and export a signed PDF."
            />
          ) : (
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 space-y-2">
              <div className="flex justify-between items-center text-[11px] text-zinc-500">
                <span>
                  Signing Page {targetPage} of {pageCount}
                </span>
                <span>{fileName}.pdf</span>
              </div>
              <div className="relative rounded-xl border border-zinc-200 bg-white overflow-hidden shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pagePreviewUrl} alt="PDF Page Preview" className="w-full h-auto block select-none" />
                {signatureDataUrl && (
                  <div
                    style={{
                      left: `${xPercent}%`,
                      top: `${yPercent}%`,
                      width: `${widthPercent}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="pointer-events-none absolute border border-dashed border-orange-500 bg-orange-500/5 rounded p-0.5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={signatureDataUrl} alt="Signature Overlay" className="w-full h-auto block" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
