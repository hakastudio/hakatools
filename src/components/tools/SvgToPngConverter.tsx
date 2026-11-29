'use client';

import React, { useState, useRef } from 'react';
import { Upload, Download, Sparkles } from 'lucide-react';

const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <circle cx="50" cy="50" r="45" fill="#6366f1" />
  <path d="M30 50 L45 65 L70 35" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
</svg>`;

export function SvgToPngConverter() {
  const [svgCode, setSvgCode] = useState(SAMPLE_SVG);
  const [scale, setScale] = useState(2); // 1x, 2x, 4x
  const [pngUrl, setPngUrl] = useState<string>('');

  const convertSvgToPng = () => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgCode, 'image/svg+xml');
    const svgElem = doc.querySelector('svg');
    if (!svgElem) {
      alert('Sintaks SVG tidak valid');
      return;
    }

    const width = parseInt(svgElem.getAttribute('width') || '200') * scale;
    const height = parseInt(svgElem.getAttribute('height') || '200') * scale;

    const svgBlob = new Blob([svgCode], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        setPngUrl(canvas.toDataURL('image/png'));
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  React.useEffect(() => {
    convertSvgToPng();
  }, [svgCode, scale]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSvgCode(reader.result as string);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Upload button & Scale selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer hover:bg-slate-100">
          <Upload className="w-4 h-4 text-orange-500" />
          Pilih File .SVG
          <input type="file" accept=".svg" onChange={handleFileUpload} className="hidden" />
        </label>

        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Resolusi Output:</span>
          <button
            onClick={() => setScale(1)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold ${scale === 1 ? 'bg-orange-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
          >
            1x
          </button>
          <button
            onClick={() => setScale(2)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold ${scale === 2 ? 'bg-orange-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
          >
            2x HD
          </button>
          <button
            onClick={() => setScale(4)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold ${scale === 4 ? 'bg-orange-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
          >
            4x Ultra HD
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SVG Code Textarea */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500">
            Kode Markup SVG
          </div>
          <textarea
            rows={10}
            value={svgCode}
            onChange={(e) => setSvgCode(e.target.value)}
            className="w-full p-4 font-mono text-xs bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none"
          />
        </div>

        {/* Live Render & Download PNG */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex flex-col items-center justify-center space-y-4 shadow-xs">
          <div className="p-4 rounded-xl bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[size:20px_20px] dark:bg-slate-800 flex items-center justify-center min-h-[180px] w-full">
            {pngUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={pngUrl} alt="PNG Render" className="max-h-44 object-contain" />
            ) : null}
          </div>

          <a
            href={pngUrl}
            download="grafis.png"
            className="py-2.5 px-6 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4" />
            Unduh Gambar PNG Transparan
          </a>
        </div>
      </div>
    </div>
  );
}

