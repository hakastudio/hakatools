'use client';

import React, { useState } from 'react';

export function AspectRatioCalculator() {
  const [ratioW, setRatioW] = useState(16);
  const [ratioH, setRatioH] = useState(9);
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);

  const setPreset = (w: number, h: number) => {
    setRatioW(w);
    setRatioH(h);
    setHeight(Math.round((width * h) / w));
  };

  const handleWidthChange = (val: number) => {
    setWidth(val);
    setHeight(Math.round((val * ratioH) / ratioW));
  };

  const handleHeightChange = (val: number) => {
    setHeight(val);
    setWidth(Math.round((val * ratioW) / ratioH));
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 mr-2">Popular Ratio Presets:</span>
        <button
          onClick={() => setPreset(16, 9)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            ratioW === 16 && ratioH === 9
              ? 'bg-orange-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          16:9 (Monitor / HD Video)
        </button>
        <button
          onClick={() => setPreset(9, 16)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            ratioW === 9 && ratioH === 16
              ? 'bg-orange-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          9:16 (TikTok / Reels)
        </button>
        <button
          onClick={() => setPreset(4, 3)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            ratioW === 4 && ratioH === 3
              ? 'bg-orange-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          4:3 (Standard Photo)
        </button>
        <button
          onClick={() => setPreset(1, 1)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            ratioW === 1 && ratioH === 1
              ? 'bg-orange-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          1:1 (Square / Feed)
        </button>
        <button
          onClick={() => setPreset(21, 9)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            ratioW === 21 && ratioH === 9
              ? 'bg-orange-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          21:9 (Ultrawide)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Dimensions Inputs */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Ratio Width (W)</label>
              <input
                type="number"
                value={ratioW}
                onChange={(e) => setRatioW(Math.max(1, Number(e.target.value)))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Ratio Height (H)</label>
              <input
                type="number"
                value={ratioH}
                onChange={(e) => setRatioH(Math.max(1, Number(e.target.value)))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-700 grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-orange-600 dark:text-orange-400 mb-1">
                New Width (Pixels)
              </label>
              <input
                type="number"
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-orange-300 dark:border-orange-800 bg-white dark:bg-slate-900 font-bold text-sm"
              />
            </div>
            <div>
              <label className="block font-semibold text-orange-600 dark:text-orange-400 mb-1">
                New Height (Pixels)
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-orange-300 dark:border-orange-800 bg-white dark:bg-slate-900 font-bold text-sm"
              />
            </div>
          </div>
        </div>

        {/* Visual Box Preview */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex flex-col items-center justify-center space-y-3 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">
            Proportion Preview ({ratioW}:{ratioH})
          </div>
          <div
            style={{
              aspectRatio: `${ratioW} / ${ratioH}`,
              maxHeight: '180px',
              maxWidth: '100%',
            }}
            className="w-48 bg-orange-500/10 border-2 border-orange-500 rounded-xl flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-xs"
          >
            {width} x {height}
          </div>
        </div>
      </div>
    </div>
  );
}

