'use client';

import React, { useState } from 'react';
import { Palette, Copy, Check, Sparkles, RefreshCw, Layers } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useToast } from '@/components/ui/Toast';

const PRESETS = [
  { name: 'Haka Sunset', type: 'linear', angle: 135, c1: '#ea580c', c2: '#fb923c', c3: '#fde047' },
  { name: 'Cyber Neon', type: 'linear', angle: 90, c1: '#8b5cf6', c2: '#ec4899', c3: '#3b82f6' },
  { name: 'Emerald Aurora', type: 'linear', angle: 45, c1: '#059669', c2: '#10b981', c3: '#06b6d4' },
  { name: 'Deep Midnight', type: 'linear', angle: 180, c1: '#0f172a', c2: '#1e1b4b', c3: '#31104b' },
  { name: 'Frosted Glass', type: 'radial', angle: 0, c1: '#ffffff', c2: '#f1f5f9', c3: '#e2e8f0' },
];

export function CssGradientGenerator() {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [type, setType] = useState<'linear' | 'radial'>('linear');
  const [angle, setAngle] = useState(135);
  const [color1, setColor1] = useState('#ea580c');
  const [color2, setColor2] = useState('#fb923c');
  const [useThirdColor, setUseThirdColor] = useState(true);
  const [color3, setColor3] = useState('#fde047');

  // Glassmorphism controls
  const [enableGlass, setEnableGlass] = useState(false);
  const [glassBlur, setGlassBlur] = useState(16);
  const [glassOpacity, setGlassOpacity] = useState(25);
  const [glassBorder, setGlassBorder] = useState(30);

  const [copied, setCopied] = useState(false);

  const gradientCss =
    type === 'linear'
      ? `linear-gradient(${angle}deg, ${color1}, ${color2}${useThirdColor ? `, ${color3}` : ''})`
      : `radial-gradient(circle at center, ${color1}, ${color2}${useThirdColor ? `, ${color3}` : ''})`;

  const glassCss = enableGlass
    ? `
/* Glassmorphism Card Effect */
background: rgba(255, 255, 255, ${glassOpacity / 100});
backdrop-filter: blur(${glassBlur}px);
-webkit-backdrop-filter: blur(${glassBlur}px);
border: 1px solid rgba(255, 255, 255, ${glassBorder / 100});
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.15);
border-radius: 24px;`
    : '';

  const fullCssCode = `/* HakaTools CSS Gradient */
background: ${color1};
background-image: ${gradientCss};${glassCss}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullCssCode);
    setCopied(true);
    showToast(lang === 'en' ? 'CSS code copied to clipboard!' : 'Kode CSS berhasil disalin!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRandom = () => {
    const randomHex = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setColor1(randomHex());
    setColor2(randomHex());
    setColor3(randomHex());
    setAngle(Math.floor(Math.random() * 360));
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-zinc-500 mr-1">Preset:</span>
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setType(p.type as 'linear' | 'radial');
              setAngle(p.angle);
              setColor1(p.c1);
              setColor2(p.c2);
              setColor3(p.c3);
              setUseThirdColor(true);
            }}
            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium hover:border-orange-500 hover:text-orange-600 transition-colors shadow-2xs"
          >
            {p.name}
          </button>
        ))}
        <button
          type="button"
          onClick={handleRandom}
          className="px-3 py-1.5 rounded-xl border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/40 text-xs font-semibold text-orange-600 hover:bg-orange-100 flex items-center gap-1 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Acak Warna
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Tipe Gradasi
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setType('linear')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                      type === 'linear'
                        ? 'bg-orange-600 text-white shadow-2xs'
                        : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Linear
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('radial')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                      type === 'radial'
                        ? 'bg-orange-600 text-white shadow-2xs'
                        : 'border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Radial
                  </button>
                </div>
              </div>

              {type === 'linear' && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      Sudut Arah (Angle)
                    </label>
                    <span className="text-xs font-bold text-orange-600">{angle}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Color Pickers */}
            <div className="space-y-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Pilihan Titik Warna
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800">
                  <input
                    type="color"
                    value={color1}
                    onChange={(e) => setColor1(e.target.value)}
                    className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] text-zinc-400">Warna 1</div>
                    <div className="text-xs font-mono font-bold">{color1}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800">
                  <input
                    type="color"
                    value={color2}
                    onChange={(e) => setColor2(e.target.value)}
                    className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] text-zinc-400">Warna 2</div>
                    <div className="text-xs font-mono font-bold">{color2}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800">
                  <input
                    type="color"
                    value={color3}
                    disabled={!useThirdColor}
                    onChange={(e) => setColor3(e.target.value)}
                    className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent disabled:opacity-30"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-zinc-400">Warna 3</span>
                      <input
                        type="checkbox"
                        checked={useThirdColor}
                        onChange={(e) => setUseThirdColor(e.target.checked)}
                        className="w-3.5 h-3.5 accent-orange-600 rounded"
                      />
                    </div>
                    <div className="text-xs font-mono font-bold">
                      {useThirdColor ? color3 : 'Nonaktif'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glassmorphism Options */}
            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-orange-500" />
                  Efek Kaca Transparan (Glassmorphism Overlay)
                </span>
                <input
                  type="checkbox"
                  checked={enableGlass}
                  onChange={(e) => setEnableGlass(e.target.checked)}
                  className="w-4 h-4 rounded text-orange-600 accent-orange-600 cursor-pointer"
                />
              </div>

              {enableGlass && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span>Blur Efek</span>
                      <span className="font-bold">{glassBlur}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="40"
                      value={glassBlur}
                      onChange={(e) => setGlassBlur(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span>Transparansi</span>
                      <span className="font-bold">{glassOpacity}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="80"
                      value={glassOpacity}
                      onChange={(e) => setGlassOpacity(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span>Glow Border</span>
                      <span className="font-bold">{glassBorder}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="100"
                      value={glassBorder}
                      onChange={(e) => setGlassBorder(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Live Preview & CSS Output */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Live Interactive Preview
            </span>

            {/* Gradient Background Container */}
            <div
              className="w-full h-56 rounded-2xl p-4 flex items-center justify-center transition-all shadow-inner overflow-hidden"
              style={{ backgroundImage: gradientCss }}
            >
              {enableGlass ? (
                <div
                  className="p-4 sm:p-6 text-center max-w-[85%] text-zinc-900 shadow-lg"
                  style={{
                    background: `rgba(255, 255, 255, ${glassOpacity / 100})`,
                    backdropFilter: `blur(${glassBlur}px)`,
                    WebkitBackdropFilter: `blur(${glassBlur}px)`,
                    border: `1px solid rgba(255, 255, 255, ${glassBorder / 100})`,
                    borderRadius: '20px',
                  }}
                >
                  <div className="font-bold text-sm">Glassmorphism Card</div>
                  <p className="text-[11px] opacity-80 mt-1">
                    Efek frosted glass modern untuk website UI Anda.
                  </p>
                </div>
              ) : (
                <div className="p-3 px-4 rounded-xl bg-black/30 backdrop-blur-xs text-white text-xs font-bold">
                  {type === 'linear' ? `${angle}° Linear Gradient` : 'Radial Gradient'}
                </div>
              )}
            </div>

            {/* CSS Code Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  CSS Code Siap Pakai
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Tersalin!' : 'Salin Kode CSS'}
                </button>
              </div>

              <pre className="p-3 rounded-xl bg-zinc-900 text-zinc-100 text-[11px] font-mono overflow-x-auto leading-relaxed border border-zinc-800">
                {fullCssCode}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
