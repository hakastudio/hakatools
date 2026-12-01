'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';

export function HtmlEntityTool() {
  const [input, setInput] = useState('<div class="box">Welcome &amp; Thank You!</div>');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const output = React.useMemo(() => {
    if (!input) return '';
    if (mode === 'encode') {
      return input.replace(/[\u00A0-\u9999<>&"']/g, (i) => '&#' + i.charCodeAt(0) + ';');
    } else {
      const doc = new DOMParser().parseFromString(input, 'text/html');
      return doc.documentElement.textContent || '';
    }
  }, [input, mode]);

  return (
    <div className="space-y-6">
      {/* Mode Selector */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold text-slate-500">Action:</span>
        <button
          onClick={() => setMode('encode')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            mode === 'encode'
              ? 'bg-orange-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Encode (&lt;, &gt;, &amp;)
        </button>
        <button
          onClick={() => setMode('decode')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
            mode === 'decode'
              ? 'bg-orange-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Decode (&amp;lt; → &lt;)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            {mode === 'encode' ? 'Text / Raw HTML Characters' : 'HTML Entities'}
          </label>
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
            placeholder="Type here..."
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Converted Output
            </label>
            <CopyButton textToCopy={output} label="Copy Output" />
          </div>
          <textarea
            rows={8}
            readOnly
            value={output}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

