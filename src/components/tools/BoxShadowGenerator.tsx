'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';

export function BoxShadowGenerator() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(10);
  const [blur, setBlur] = useState(25);
  const [spread, setSpread] = useState(-5);
  const [opacity, setOpacity] = useState(0.15);
  const [color, setColor] = useState('#000000');
  const [isInset, setIsInset] = useState(false);

  // Convert hex + opacity to rgba
  const hexToRgba = (hex: string, alpha: number) => {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map((x) => x + x).join('');
    const num = parseInt(c, 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
  };

  const shadowCss = `${isInset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${hexToRgba(color, opacity)}`;

  const setPreset = (type: 'subtle' | 'card' | 'elevated' | 'glow') => {
    if (type === 'subtle') {
      setX(0); setY(2); setBlur(8); setSpread(0); setOpacity(0.08); setIsInset(false);
    } else if (type === 'card') {
      setX(0); setY(8); setBlur(20); setSpread(-4); setOpacity(0.12); setIsInset(false);
    } else if (type === 'elevated') {
      setX(0); setY(20); setBlur(35); setSpread(-10); setOpacity(0.25); setIsInset(false);
    } else if (type === 'glow') {
      setX(0); setY(0); setBlur(25); setSpread(4); setColor('#6366f1'); setOpacity(0.4); setIsInset(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 mr-2">Preset Cepat:</span>
        <button
          onClick={() => setPreset('subtle')}
          className="px-3 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-200"
        >
          Subtle Shadow
        </button>
        <button
          onClick={() => setPreset('card')}
          className="px-3 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-200"
        >
          Card Modern
        </button>
        <button
          onClick={() => setPreset('elevated')}
          className="px-3 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-200"
        >
          Elevated (Mengambang)
        </button>
        <button
          onClick={() => setPreset('glow')}
          className="px-3 py-1 text-xs rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 font-medium hover:bg-orange-100"
        >
          Neon Glow
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sliders Controls */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>Horizontal Offset (X)</span>
              <span>{x}px</span>
            </div>
            <input
              type="range"
              min={-50}
              max={50}
              value={x}
              onChange={(e) => setX(Number(e.target.value))}
              className="w-full accent-orange-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>Vertical Offset (Y)</span>
              <span>{y}px</span>
            </div>
            <input
              type="range"
              min={-50}
              max={50}
              value={y}
              onChange={(e) => setY(Number(e.target.value))}
              className="w-full accent-orange-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>Blur Radius</span>
              <span>{blur}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={blur}
              onChange={(e) => setBlur(Number(e.target.value))}
              className="w-full accent-orange-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>Spread Radius</span>
              <span>{spread}px</span>
            </div>
            <input
              type="range"
              min={-30}
              max={50}
              value={spread}
              onChange={(e) => setSpread(Number(e.target.value))}
              className="w-full accent-orange-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>Shadow Opacity</span>
              <span>{Math.round(opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full accent-orange-600"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
            <div className="flex items-center gap-2">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Warna:</label>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={isInset}
                onChange={(e) => setIsInset(e.target.checked)}
                className="rounded text-orange-600 focus:ring-orange-500"
              />
              Inset (Bayangan Dalam)
            </label>
          </div>
        </div>

        {/* Live Preview Box & Code */}
        <div className="space-y-4 flex flex-col justify-between">
          <div className="flex-1 min-h-[220px] rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-8">
            <div
              style={{ boxShadow: shadowCss }}
              className="w-44 h-44 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-center p-4 transition-all duration-100"
            >
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Pratinjau Elemen
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                CSS Snippet
              </span>
              <CopyButton textToCopy={`box-shadow: ${shadowCss};`} label="Salin CSS" />
            </div>
            <pre className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl font-mono text-xs text-orange-600 dark:text-orange-400 overflow-x-auto">
              box-shadow: {shadowCss};
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

