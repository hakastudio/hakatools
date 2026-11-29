'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { RefreshCw, Sparkles } from 'lucide-react';

export function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [removeHyphens, setRemoveHyphens] = useState(false);

  const generateUuids = () => {
    const list: string[] = [];
    for (let i = 0; i < count; i++) {
      let id = crypto.randomUUID();
      if (removeHyphens) {
        id = id.replace(/-/g, '');
      }
      if (uppercase) {
        id = id.toUpperCase();
      }
      list.push(id);
    }
    return list;
  };

  const [uuids, setUuids] = useState<string[]>([
    'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
    'f1e2d3c4-b5a6-4f5e-8d9c-0b1a2f3e4d5c',
    '12345678-1234-4234-8234-123456789abc',
  ]);

  React.useEffect(() => {
    setUuids(generateUuids());
  }, []);

  const handleRefresh = () => {
    setUuids(generateUuids());
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <label className="font-semibold text-slate-700 dark:text-slate-300">
              Jumlah UUID:
            </label>
            <input
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
              className="w-16 p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center text-sm font-semibold"
            />
          </div>

          <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            Huruf Besar (UPPERCASE)
          </label>

          <label className="flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={removeHyphens}
              onChange={(e) => setRemoveHyphens(e.target.checked)}
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            Tanpa Tanda Hubung (-)
          </label>
        </div>

        <button
          onClick={handleRefresh}
          className="px-4 py-2 rounded-xl bg-orange-600 text-white font-semibold text-xs hover:bg-orange-700 transition-colors flex items-center gap-1.5 shadow-xs"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Generate Ulang
        </button>
      </div>

      {/* UUID List Display */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
          <span>Daftar {uuids.length} UUID v4 Unik</span>
          <CopyButton textToCopy={uuids.join('\n')} label="Salin Semua UUID" />
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
          {uuids.map((id, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-400 w-6">#{index + 1}</span>
                <span className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-medium">
                  {id}
                </span>
              </div>
              <CopyButton textToCopy={id} label="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

