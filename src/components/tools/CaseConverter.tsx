'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Trash2 } from 'lucide-react';

export function CaseConverter() {
  const [text, setText] = useState('');

  const toSentenceCase = (str: string) => {
    return str
      .toLowerCase()
      .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
  };

  const toTitleCase = (str: string) => {
    return str
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const toCamelCase = (str: string) => {
    return str
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
        index === 0 ? word.toLowerCase() : word.toUpperCase()
      )
      .replace(/[\s\-_]+/g, '');
  };

  const toPascalCase = (str: string) => {
    return str
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => word.toUpperCase())
      .replace(/[\s\-_]+/g, '');
  };

  const toKebabCase = (str: string) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const toSnakeCase = (str: string) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
  };

  const toAlternatingCase = (str: string) => {
    return str
      .split('')
      .map((c, i) => (i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()))
      .join('');
  };

  return (
    <div className="space-y-6">
      {/* Input Textarea */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
          <span>Ketik Teks yang Ingin Diubah</span>
          <div className="flex items-center gap-2">
            <CopyButton textToCopy={text} label="Salin Teks" />
            <button
              onClick={() => setText('')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Bersihkan
            </button>
          </div>
        </div>
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Contoh: halo semua, selamat datang di panduan pemula..."
          className="w-full p-4 bg-transparent text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none resize-y text-sm leading-relaxed"
        />
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Pilih Format Konversi
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            onClick={() => setText(text.toUpperCase())}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            UPPERCASE
          </button>
          <button
            onClick={() => setText(text.toLowerCase())}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            lowercase
          </button>
          <button
            onClick={() => setText(toTitleCase(text))}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            Title Case
          </button>
          <button
            onClick={() => setText(toSentenceCase(text))}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            Sentence case
          </button>
          <button
            onClick={() => setText(toCamelCase(text))}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            camelCase
          </button>
          <button
            onClick={() => setText(toPascalCase(text))}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            PascalCase
          </button>
          <button
            onClick={() => setText(toKebabCase(text))}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            kebab-case
          </button>
          <button
            onClick={() => setText(toSnakeCase(text))}
            className="p-3 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-orange-50 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 border border-slate-200 dark:border-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-xs"
          >
            snake_case
          </button>
        </div>
      </div>
    </div>
  );
}

