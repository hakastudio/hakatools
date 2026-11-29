'use client';

import React, { useState } from 'react';
import * as Diff from 'diff';
import { GitCompare } from 'lucide-react';

export function TextDiffChecker() {
  const [original, setOriginal] = useState('Next.js adalah framework React untuk produksi dengan performa tinggi.');
  const [modified, setModified] = useState('Next.js adalah framework React modern untuk produksi dengan performa super cepat.');
  const [diffMode, setDiffMode] = useState<'words' | 'lines'>('words');

  const diffResult = React.useMemo(() => {
    if (diffMode === 'words') {
      return Diff.diffWords(original, modified);
    }
    return Diff.diffLines(original, modified);
  }, [original, modified, diffMode]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <GitCompare className="w-4 h-4 text-orange-500" />
          Mode Perbandingan:
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDiffMode('words')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              diffMode === 'words'
                ? 'bg-orange-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Berdasarkan Kata
          </button>
          <button
            onClick={() => setDiffMode('lines')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              diffMode === 'lines'
                ? 'bg-orange-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Berdasarkan Baris
          </button>
        </div>
      </div>

      {/* Inputs Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Teks Asli / Versi Lama (Original)
          </label>
          <textarea
            rows={6}
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            placeholder="Ketik teks asli..."
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Teks Revisi / Versi Baru (Modified)
          </label>
          <textarea
            rows={6}
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            placeholder="Ketik teks revisi baru..."
          />
        </div>
      </div>

      {/* Visual Diff View */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-500">
          <span>Highlight Perbedaan Visual</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-orange-600 dark:text-orange-400">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" /> Ditambahkan
            </span>
            <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Dihapus
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-6 text-sm leading-relaxed font-sans whitespace-pre-wrap">
          {diffResult.map((part, index) => {
            const color = part.added
              ? 'bg-orange-100 text-orange-900 dark:bg-orange-950/70 dark:text-orange-200 font-semibold px-1 rounded'
              : part.removed
              ? 'bg-rose-100 text-rose-900 line-through dark:bg-rose-950/70 dark:text-rose-200 px-1 rounded'
              : 'text-slate-800 dark:text-slate-200';
            return (
              <span key={index} className={color}>
                {part.value}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

