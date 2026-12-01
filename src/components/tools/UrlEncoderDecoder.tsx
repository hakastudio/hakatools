'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';

export function UrlEncoderDecoder() {
  const [input, setInput] = useState('https://example.com/search?q=micro tools online&category=text & code');
  const [componentMode, setComponentMode] = useState(true);

  const encoded = React.useMemo(() => {
    try {
      return componentMode ? encodeURIComponent(input) : encodeURI(input);
    } catch {
      return 'Encode failed';
    }
  }, [input, componentMode]);

  const decoded = React.useMemo(() => {
    try {
      return decodeURIComponent(input);
    } catch {
      return 'Decode failed (invalid format)';
    }
  }, [input]);

  return (
    <div className="space-y-6">
      {/* Option */}
      <div className="flex flex-wrap items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-300">Encode Method:</span>
        <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
          <input
            type="radio"
            name="encMode"
            checked={componentMode}
            onChange={() => setComponentMode(true)}
            className="text-orange-600 focus:ring-orange-500"
          />
          encodeURIComponent (Recommended for query parameters)
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
          <input
            type="radio"
            name="encMode"
            checked={!componentMode}
            onChange={() => setComponentMode(false)}
            className="text-orange-600 focus:ring-orange-500"
          />
          encodeURI (For full URL)
        </label>
      </div>

      {/* Input */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          Enter URL or Text Parameter
        </label>
        <textarea
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste URL..."
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
        />
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Encoded */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              URL Encoded Output
            </span>
            <CopyButton textToCopy={encoded} label="Copy Encoded" />
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl font-mono text-xs break-all max-h-40 overflow-y-auto">
            {encoded}
          </div>
        </div>

        {/* Decoded */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              URL Decoded Output
            </span>
            <CopyButton textToCopy={decoded} label="Copy Decoded" />
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl font-mono text-xs break-all max-h-40 overflow-y-auto">
            {decoded}
          </div>
        </div>
      </div>
    </div>
  );
}

