'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { CheckCircle2, AlertCircle, Minimize, Sparkles, Download } from 'lucide-react';

const DEFAULT_JSON = `{
  "app": "MicroTools",
  "version": "1.0.0",
  "features": ["100% Client-Side", "Privasi Aman", "Super Cepat"],
  "stats": {
    "totalTools": 30,
    "cost": 0,
    "license": "MIT"
  }
}`;

export function JsonFormatter() {
  const [input, setInput] = useState(DEFAULT_JSON);
  const [indent, setIndent] = useState<number | 'tab'>(2);
  const [error, setError] = useState<string | null>(null);

  const formatJson = (spaces: number | 'tab') => {
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, spaces === 'tab' ? '\t' : spaces);
      setInput(formatted);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Sintaks JSON tidak valid');
    }
  };

  const minifyJson = () => {
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setInput(minified);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Sintaks JSON tidak valid');
    }
  };

  const validateJson = () => {
    try {
      JSON.parse(input);
      setError(null);
      alert('Sintaks JSON valid! Struktur data benar.');
    } catch (err: any) {
      setError(err.message || 'Sintaks JSON tidak valid');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([input], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => formatJson(2)}
            className="px-3 py-1.5 font-semibold rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors shadow-xs"
          >
            Format (2 Spasi)
          </button>
          <button
            onClick={() => formatJson(4)}
            className="px-3 py-1.5 font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100"
          >
            Format (4 Spasi)
          </button>
          <button
            onClick={minifyJson}
            className="px-3 py-1.5 font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 flex items-center gap-1"
          >
            <Minimize className="w-3.5 h-3.5" />
            Minify (1 Baris)
          </button>
          <button
            onClick={validateJson}
            className="px-3 py-1.5 font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 flex items-center gap-1"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-orange-500" />
            Validasi
          </button>
        </div>

        <div className="flex items-center gap-2">
          <CopyButton textToCopy={input} label="Salin JSON" />
          <button
            onClick={handleDownload}
            className="px-3 py-1.5 font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh .json
          </button>
        </div>
      </div>

      {/* Error alert if any */}
      {error && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>Error Sintaks: {error}</span>
        </div>
      )}

      {/* Editor Box */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 font-mono">
          <span>JSON Editor</span>
          <span className="text-[11px] text-orange-600 dark:text-orange-400 font-sans">
            ✓ Client-side only
          </span>
        </div>
        <textarea
          rows={14}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError(null);
          }}
          className="w-full p-4 font-mono text-xs sm:text-sm bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none resize-y"
          placeholder="Tempel data JSON di sini..."
        />
      </div>
    </div>
  );
}

