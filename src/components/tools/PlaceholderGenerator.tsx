'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Download, Sparkles } from 'lucide-react';

export function PlaceholderGenerator() {
  const [width, setWidth] = useState(600);
  const [height, setHeight] = useState(400);
  const [text, setText] = useState('600 x 400');
  const [bgColor, setBgColor] = useState('#e2e8f0');
  const [textColor, setTextColor] = useState('#475569');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const drawPlaceholder = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    // Draw text
    const displayText = text.trim() || `${width} x ${height}`;
    const fontSize = Math.max(14, Math.min(width, height) / 10);
    ctx.fillStyle = textColor;
    ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayText, width / 2, height / 2);
  };

  useEffect(() => {
    drawPlaceholder();
  }, [width, height, text, bgColor, textColor]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `placeholder-${width}x${height}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Lebar (Piksel)
          </label>
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(Math.max(50, parseInt(e.target.value) || 50))}
            className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Tinggi (Piksel)
          </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(Math.max(50, parseInt(e.target.value) || 50))}
            className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Warna Latar:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-8 h-8 rounded border-0 cursor-pointer"
            />
            <span className="font-mono">{bgColor}</span>
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Warna Teks:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="w-8 h-8 rounded border-0 cursor-pointer"
            />
            <span className="font-mono">{textColor}</span>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
          Teks Kustom (Kosongkan untuk menampilkan dimensi)
        </label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`${width} x ${height}`}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
        />
      </div>

      {/* Preview & Download */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex flex-col items-center justify-center space-y-4 shadow-xs">
        <div className="max-w-full overflow-hidden flex items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
          <canvas ref={canvasRef} className="max-h-72 max-w-full rounded-lg shadow-xs" />
        </div>

        <button
          onClick={handleDownload}
          className="py-2.5 px-6 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-xs"
        >
          <Download className="w-4 h-4" />
          Unduh Gambar Placeholder PNG
        </button>
      </div>
    </div>
  );
}

