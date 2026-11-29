'use client';

import React, { useState, useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';
import { Download, Copy, Check, RefreshCw, Barcode as BarcodeIcon, Settings2 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useToast } from '@/components/ui/Toast';

type BarcodeFormat = 'CODE128' | 'EAN13' | 'EAN8' | 'UPC' | 'CODE39' | 'ITF14' | 'pharmacode';

const PRESETS = [
  { label: 'Produk Retail (EAN-13)', format: 'EAN13' as BarcodeFormat, value: '8991234567891' },
  { label: 'Inventaris / Logistik (Code 128)', format: 'CODE128' as BarcodeFormat, value: 'HAKA-INV-2026' },
  { label: 'Kode Buku / Toko (Code 39)', format: 'CODE39' as BarcodeFormat, value: 'BOOK8829' },
  { label: 'EAN-8 Ringkas', format: 'EAN8' as BarcodeFormat, value: '96385074' },
];

export function BarcodeGenerator() {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [value, setValue] = useState('HAKA-2026-X8');
  const [format, setFormat] = useState<BarcodeFormat>('CODE128');
  const [lineColor, setLineColor] = useState('#0f172a');
  const [background, setBackground] = useState('#ffffff');
  const [width, setWidth] = useState(2);
  const [height, setHeight] = useState(80);
  const [displayValue, setDisplayValue] = useState(true);
  const [fontSize, setFontSize] = useState(15);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    setError(null);
    try {
      JsBarcode(svgRef.current, value.trim() || 'HAKA', {
        format,
        lineColor,
        background,
        width,
        height,
        displayValue,
        fontSize,
        font: 'monospace',
        margin: 12,
        valid: (valid) => {
          if (!valid) {
            setError(
              lang === 'en'
                ? `Invalid data for ${format}. Please check required digits/format.`
                : `Data tidak valid untuk format ${format}. Periksa jumlah angka atau format yang sesuai.`
            );
          }
        },
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    }
  }, [value, format, lineColor, background, width, height, displayValue, fontSize, lang]);

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `barcode-${format.toLowerCase()}-${Date.now()}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'en' ? 'Barcode SVG downloaded!' : 'Barcode SVG berhasil diunduh!');
  };

  const handleDownloadPng = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const URLObject = window.URL || window.webkitURL || window;
    const blobURL = URLObject.createObjectURL(svgBlob);

    img.onload = () => {
      // 2x retina multiplier for high-DPI crisp print quality
      const scale = 2;
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      if (ctx) {
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
      }
      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `barcode-${format.toLowerCase()}-${Date.now()}.png`;
      link.click();
      URLObject.revokeObjectURL(blobURL);
      showToast(lang === 'en' ? 'High-resolution PNG downloaded!' : 'Gambar Barcode PNG resolusi tinggi berhasil diunduh!');
    };
    img.src = blobURL;
  };

  const handleCopySvg = async () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    await navigator.clipboard.writeText(svgData);
    setCopied(true);
    showToast(lang === 'en' ? 'Barcode SVG XML copied!' : 'Kode SVG Barcode disalin ke clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Quick Format Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => {
              setFormat(p.format);
              setValue(p.value);
            }}
            className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-orange-500 hover:text-orange-500 transition-colors shadow-2xs"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                {lang === 'en' ? 'Barcode Value / Text' : 'Teks atau Nilai Barcode'}
              </label>
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Contoh: HAKA-2026-X8"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm font-mono border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
              <p className="text-[11px] text-zinc-400 mt-1">
                {format === 'EAN13'
                  ? 'Format EAN-13 memerlukan 12 atau 13 digit angka standar retail.'
                  : format === 'EAN8'
                  ? 'Format EAN-8 memerlukan 7 atau 8 digit angka.'
                  : format === 'UPC'
                  ? 'Format UPC-A memerlukan 11 atau 12 digit angka.'
                  : 'Code 128 mendukung angka, huruf alfabet besar/kecil, dan simbol.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  {lang === 'en' ? 'Barcode Symbology' : 'Standar Format'}
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as BarcodeFormat)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-orange-500"
                >
                  <option value="CODE128">Code 128 (Universal)</option>
                  <option value="EAN13">EAN-13 (Produk Supermarket)</option>
                  <option value="EAN8">EAN-8 (Kemasan Kecil)</option>
                  <option value="UPC">UPC-A (Standar USA/Global)</option>
                  <option value="CODE39">Code 39 (Gudang & Industri)</option>
                  <option value="ITF14">ITF-14 (Kardus Pengiriman)</option>
                  <option value="pharmacode">Pharmacode (Farmasi)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  {lang === 'en' ? 'Bar Height' : 'Tinggi Barcode (px)'}
                </label>
                <input
                  type="range"
                  min="40"
                  max="160"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
                <div className="text-[11px] text-zinc-500 text-right">{height} px</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {lang === 'en' ? 'Bar Width' : 'Ketebalan Garis'}
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWidth(w)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                        width === w
                          ? 'bg-orange-600 text-white shadow-2xs'
                          : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {lang === 'en' ? 'Show Human Text' : 'Teks Nilai Bawah'}
                </span>
                <input
                  type="checkbox"
                  checked={displayValue}
                  onChange={(e) => setDisplayValue(e.target.checked)}
                  className="w-4 h-4 rounded text-orange-600 focus:ring-orange-500 accent-orange-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                <input
                  type="color"
                  value={lineColor}
                  onChange={(e) => setLineColor(e.target.value)}
                  className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
                />
                <div className="text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                  {lang === 'en' ? 'Bar Color' : 'Warna Barcode'}
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                <input
                  type="color"
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
                />
                <div className="text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                  {lang === 'en' ? 'Background' : 'Latar Belakang'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview & Mobile Adaptive Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <BarcodeIcon className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                  Live Barcode Preview
                </span>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400">
                {format}
              </span>
            </div>

            {error ? (
              <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 text-xs">
                {error}
              </div>
            ) : (
              /* Mobile responsive wrapper with horizontal auto-scroll when barcode is very wide */
              <div
                ref={containerRef}
                className="w-full overflow-x-auto py-3 px-2 flex items-center justify-center bg-white rounded-xl border border-zinc-100 dark:border-zinc-800 min-h-[140px]"
                style={{ backgroundColor: background }}
              >
                <svg
                  ref={svgRef}
                  className="max-w-full h-auto block mx-auto transition-transform"
                />
              </div>
            )}

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={Boolean(error)}
                className="w-full py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <Download className="w-4 h-4" />
                {lang === 'en' ? 'Download High-Res PNG' : 'Unduh Gambar PNG'}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  disabled={Boolean(error)}
                  className="py-2 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  SVG Vector
                </button>
                <button
                  type="button"
                  onClick={handleCopySvg}
                  disabled={Boolean(error)}
                  className="py-2 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? (lang === 'en' ? 'Copied' : 'Tersalin') : (lang === 'en' ? 'Copy SVG' : 'Salin SVG')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
