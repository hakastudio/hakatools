'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Trash2 } from 'lucide-react';

export function LineSorter() {
  const [text, setText] = useState('Orange\nApple\nMango\nApple\nBanana\nWatermelon\nOrange');

  const lines = text.split('\n');
  const lineCount = text.length > 0 ? lines.length : 0;

  const handleRemoveDuplicates = () => {
    const unique = Array.from(new Set(lines));
    setText(unique.join('\n'));
  };

  const handleSortAZ = () => {
    const sorted = [...lines].sort((a, b) => a.localeCompare(b));
    setText(sorted.join('\n'));
  };

  const handleSortZA = () => {
    const sorted = [...lines].sort((a, b) => b.localeCompare(a));
    setText(sorted.join('\n'));
  };

  const handleSortLength = () => {
    const sorted = [...lines].sort((a, b) => a.length - b.length);
    setText(sorted.join('\n'));
  };

  const handleRemoveEmpty = () => {
    const filtered = lines.filter((l) => l.trim().length > 0);
    setText(filtered.join('\n'));
  };

  const handleTrimLines = () => {
    const trimmed = lines.map((l) => l.trim());
    setText(trimmed.join('\n'));
  };

  return (
    <div className="space-y-6">
      {/* Action Buttons Toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700">
        <button
          onClick={handleRemoveDuplicates}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-orange-600 text-white hover:bg-orange-500 transition-colors shadow-xs cursor-pointer"
        >
          Remove Duplicates
        </button>
        <button
          onClick={handleSortAZ}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          Sort A-Z
        </button>
        <button
          onClick={handleSortZA}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          Sort Z-A
        </button>
        <button
          onClick={handleSortLength}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          Sort by Length
        </button>
        <button
          onClick={handleRemoveEmpty}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          Remove Empty Lines
        </button>
        <button
          onClick={handleTrimLines}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          Trim Spaces
        </button>
      </div>

      {/* Textarea */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-700 text-xs text-zinc-500">
          <span>Total: {lineCount} Lines</span>
          <div className="flex items-center gap-2">
            <CopyButton textToCopy={text} label="Copy Lines" />
            <button
              onClick={() => setText('')}
              className="inline-flex items-center gap-1 text-rose-500 hover:underline text-xs cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>
        </div>
        <textarea
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your lines of data here..."
          className="w-full p-4 font-mono text-sm bg-transparent text-slate-800 dark:text-slate-200 focus:outline-none resize-y"
        />
      </div>
    </div>
  );
}
