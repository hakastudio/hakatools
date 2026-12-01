'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Link2 } from 'lucide-react';

export function SlugGenerator() {
  const [input, setInput] = useState('10 Tips to Learn Next.js and Tailwind Fast for Beginners!');
  const [separator, setSeparator] = useState<'-' | '_'>('-');
  const [keepNumbers, setKeepNumbers] = useState(true);

  const slug = React.useMemo(() => {
    let text = input.trim().toLowerCase();

    // Remove accents/diacritics
    text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (!keepNumbers) {
      text = text.replace(/[0-9]/g, '');
    }

    // Replace non-alphanumeric with separator
    text = text.replace(/[^a-z0-9]+/g, separator);

    // Trim separators from ends
    const regex = new RegExp(`^\\${separator}+|\\${separator}+$`, 'g');
    return text.replace(regex, '');
  }, [input, separator, keepNumbers]);

  return (
    <div className="space-y-6">
      {/* Input */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          Source Title or Text
        </label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type article title, product name, etc..."
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm"
        />
      </div>

      {/* Options */}
      <div className="flex flex-wrap items-center gap-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Word Separator:</span>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="sep"
              checked={separator === '-'}
              onChange={() => setSeparator('-')}
              className="text-orange-600 focus:ring-orange-500"
            />
            <span className="font-mono">Hyphen (-)</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="sep"
              checked={separator === '_'}
              onChange={() => setSeparator('_')}
              className="text-orange-600 focus:ring-orange-500"
            />
            <span className="font-mono">Underscore (_)</span>
          </label>
        </div>

        <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={keepNumbers}
            onChange={(e) => setKeepNumbers(e.target.checked)}
            className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
          />
          Keep Numbers (0-9)
        </label>
      </div>

      {/* Result Display */}
      <div className="rounded-2xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/50 dark:bg-orange-950/20 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-1.5">
            <Link2 className="w-4 h-4" />
            Generated URL Slug
          </span>
          <CopyButton textToCopy={slug} label="Copy Slug" />
        </div>
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm break-all text-slate-800 dark:text-slate-100">
          {slug || <span className="text-slate-400 italic">Enter a title above to see the slug</span>}
        </div>
        <p className="text-[11px] text-slate-500">
          Example URL: https://yourwebsite.com/blog/{slug || 'article-title'}
        </p>
      </div>
    </div>
  );
}

