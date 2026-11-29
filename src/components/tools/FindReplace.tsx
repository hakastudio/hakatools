'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Search } from 'lucide-react';

export function FindReplace() {
  const [text, setText] = useState('Google meluncurkan teknologi baru. Google selalu berkomitmen pada inovasi.');
  const [searchQuery, setSearchQuery] = useState('Google');
  const [replacement, setReplacement] = useState('DeepMind');
  const [matchCase, setMatchCase] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  const matchCount = React.useMemo(() => {
    if (!searchQuery) return 0;
    try {
      const flags = matchCase ? 'g' : 'gi';
      const pattern = useRegex ? searchQuery : searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(pattern, flags);
      const matches = text.match(regex);
      return matches ? matches.length : 0;
    } catch {
      return 0;
    }
  }, [text, searchQuery, matchCase, useRegex]);

  const handleReplaceAll = () => {
    if (!searchQuery) return;
    try {
      const flags = matchCase ? 'g' : 'gi';
      const pattern = useRegex ? searchQuery : searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(pattern, flags);
      setText(text.replace(regex, replacement));
    } catch (e: any) {
      alert('Regex error: ' + e.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls Grid */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Teks yang Dicari
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kata yang ingin diganti..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Ganti Dengan
            </label>
            <input
              type="text"
              value={replacement}
              onChange={(e) => setReplacement(e.target.value)}
              placeholder="Kata pengganti baru..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        {/* Filters and Replace button */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-700 dark:text-slate-300 font-medium">
              <input
                type="checkbox"
                checked={matchCase}
                onChange={(e) => setMatchCase(e.target.checked)}
                className="rounded text-orange-600 focus:ring-orange-500"
              />
              Peka Huruf Besar/Kecil (Match Case)
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-700 dark:text-slate-300 font-medium">
              <input
                type="checkbox"
                checked={useRegex}
                onChange={(e) => setUseRegex(e.target.checked)}
                className="rounded text-orange-600 focus:ring-orange-500"
              />
              Regular Expression (Regex)
            </label>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-500 font-medium">
              Ditemukan: <strong className="text-orange-600 dark:text-orange-400">{matchCount}</strong> kecocokan
            </span>
            <button
              onClick={handleReplaceAll}
              disabled={matchCount === 0}
              className="px-4 py-2 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700 disabled:opacity-40 transition-colors shadow-xs"
            >
              Ganti Semua
            </button>
          </div>
        </div>
      </div>

      {/* Text Area */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
          <span>Konten Teks</span>
          <CopyButton textToCopy={text} label="Salin Teks" />
        </div>
        <textarea
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-4 font-sans text-sm bg-transparent text-slate-800 dark:text-slate-200 focus:outline-none resize-y"
        />
      </div>
    </div>
  );
}

