'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';

export function UrlEncoderDecoder() {
  const [input, setInput] = useState('https://example.com/search?q=micro tools indonesia&kategori=teks & kode');
  const [componentMode, setComponentMode] = useState(true);

  const encoded = React.useMemo(() => {
    try {
      return componentMode ? encodeURIComponent(input) : encodeURI(input);
    } catch {
      return 'Gagal encode';
    }
  }, [input, componentMode]);

  const decoded = React.useMemo(() => {
    try {
      return decodeURIComponent(input);
    } catch {
      return 'Gagal decode (format tidak valid)';
    }
  }, [input]);

  return (
    <div className="space-y-6">
      {/* Option */}
      <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-300">Metode Encode:</span>
        <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
          <input
            type="radio"
            name="encMode"
            checked={componentMode}
            onChange={() => setComponentMode(true)}
            className="text-orange-600 focus:ring-orange-500"
          />
          encodeURIComponent (Direkomendasikan untuk query parameter)
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
          <input
            type="radio"
            name="encMode"
            checked={!componentMode}
            onChange={() => setComponentMode(false)}
            className="text-orange-600 focus:ring-orange-500"
          />
          encodeURI (Untuk keseluruhan URL)
        </label>
      </div>

      {/* Input */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          Masukkan URL atau Parameter Teks
        </label>
        <textarea
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik atau paste URL..."
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
        />
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Encoded */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              Hasil URL Encoded
            </span>
            <CopyButton textToCopy={encoded} label="Salin Encoded" />
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl font-mono text-xs break-all max-h-40 overflow-y-auto">
            {encoded}
          </div>
        </div>

        {/* Decoded */}
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              Hasil URL Decoded
            </span>
            <CopyButton textToCopy={decoded} label="Salin Decoded" />
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl font-mono text-xs break-all max-h-40 overflow-y-auto">
            {decoded}
          </div>
        </div>
      </div>
    </div>
  );
}

