'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';

export function ColorConverter() {
  const [hex, setHex] = useState('#6366f1');

  // Convert Hex to RGB
  const hexToRgb = (h: string) => {
    let clean = h.replace('#', '');
    if (clean.length === 3) clean = clean.split('').map((x) => x + x).join('');
    if (clean.length !== 6) return { r: 99, g: 102, b: 241 };
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  };

  // Convert RGB to HSL
  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

  // Luminance & WCAG contrast calculation
  const luminance = (r: number, g: number, b: number) => {
    const a = [r, g, b].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  };

  const lum = luminance(rgb.r, rgb.g, rgb.b);
  const contrastWhite = (1.05 / (lum + 0.05)).toFixed(2);
  const contrastBlack = ((lum + 0.05) / 0.05).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Color picker and preview banner */}
      <div
        style={{ backgroundColor: hex }}
        className="h-32 rounded-2xl flex items-center justify-between p-6 shadow-md transition-colors duration-200"
      >
        <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-xs">
          <span className="font-mono font-bold text-sm text-slate-900 dark:text-slate-100">
            {hex.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-xs">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pilih Warna:</span>
          <input
            type="color"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            className="w-7 h-7 rounded border-0 cursor-pointer"
          />
        </div>
      </div>

      {/* Formats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* HEX */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">HEX</span>
            <CopyButton textToCopy={hex.toUpperCase()} label="Salin" />
          </div>
          <div className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-100">
            {hex.toUpperCase()}
          </div>
        </div>

        {/* RGB */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">RGB</span>
            <CopyButton textToCopy={rgbString} label="Salin" />
          </div>
          <div className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-100">
            {rgbString}
          </div>
        </div>

        {/* HSL */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">HSL</span>
            <CopyButton textToCopy={hslString} label="Salin" />
          </div>
          <div className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-100">
            {hslString}
          </div>
        </div>
      </div>

      {/* WCAG Accessibility Contrast Checker */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
        <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          Aksesibilitas Kontras Teks (WCAG)
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            style={{ backgroundColor: hex, color: '#ffffff' }}
            className="p-4 rounded-xl font-semibold text-sm flex items-center justify-between"
          >
            <span>Teks Putih di Latar Ini</span>
            <span className="text-xs font-mono bg-black/30 px-2 py-0.5 rounded">
              {contrastWhite}:1 {Number(contrastWhite) >= 4.5 ? '✓ Lolos AA' : '✕ Gagal'}
            </span>
          </div>

          <div
            style={{ backgroundColor: hex, color: '#000000' }}
            className="p-4 rounded-xl font-semibold text-sm flex items-center justify-between"
          >
            <span>Teks Hitam di Latar Ini</span>
            <span className="text-xs font-mono bg-white/30 px-2 py-0.5 rounded">
              {contrastBlack}:1 {Number(contrastBlack) >= 4.5 ? '✓ Lolos AA' : '✕ Gagal'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

