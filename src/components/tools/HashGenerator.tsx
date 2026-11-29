'use client';

import React, { useState } from 'react';
import CryptoJS from 'crypto-js';
import { CopyButton } from '@/components/ui/CopyButton';

export function HashGenerator() {
  const [input, setInput] = useState('MicroTools2026');

  const hashes = React.useMemo(() => {
    if (!input) {
      return { md5: '', sha1: '', sha256: '', sha512: '' };
    }
    return {
      md5: CryptoJS.MD5(input).toString(),
      sha1: CryptoJS.SHA1(input).toString(),
      sha256: CryptoJS.SHA256(input).toString(),
      sha512: CryptoJS.SHA512(input).toString(),
    };
  }, [input]);

  return (
    <div className="space-y-6">
      {/* Input */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          Teks yang Ingin Di-Hash
        </label>
        <textarea
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik teks di sini..."
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
        />
      </div>

      {/* Hash Results */}
      <div className="space-y-3">
        {/* MD5 */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              MD5 (128-bit)
            </span>
            <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 truncate select-all">
              {hashes.md5 || '-'}
            </div>
          </div>
          <CopyButton textToCopy={hashes.md5} label="Salin MD5" />
        </div>

        {/* SHA-1 */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              SHA-1 (160-bit)
            </span>
            <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 truncate select-all">
              {hashes.sha1 || '-'}
            </div>
          </div>
          <CopyButton textToCopy={hashes.sha1} label="Salin SHA-1" />
        </div>

        {/* SHA-256 */}
        <div className="p-4 rounded-xl border border-orange-200 dark:border-orange-900/60 bg-white dark:bg-slate-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
              SHA-256 (256-bit Standar Keamanan)
            </span>
            <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 break-all select-all">
              {hashes.sha256 || '-'}
            </div>
          </div>
          <CopyButton textToCopy={hashes.sha256} label="Salin SHA-256" />
        </div>

        {/* SHA-512 */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              SHA-512 (512-bit)
            </span>
            <div className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200 break-all select-all">
              {hashes.sha512 || '-'}
            </div>
          </div>
          <CopyButton textToCopy={hashes.sha512} label="Salin SHA-512" />
        </div>
      </div>
    </div>
  );
}

