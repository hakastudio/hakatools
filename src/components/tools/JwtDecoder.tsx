'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Key, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';

const SAMPLE_JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkJ1ZGkgUHJhdGFtYSIsImFkbWluIjp0cnVlLCJpYXQiOjE1MTYyMzkwMjIsImV4cCI6MTk5OTk5OTk5OX0.4pz-KE-SOmIOA4fWf-L_38U-yXfC9V4a5k7W9x99_qM';

export function JwtDecoder() {
  const [token, setToken] = useState(SAMPLE_JWT);
  const [currentTime, setCurrentTime] = useState<number>(0);

  React.useEffect(() => {
    setCurrentTime(Date.now());
  }, []);

  const decodedData = React.useMemo(() => {
    if (!token.trim()) return null;
    const parts = token.trim().split('.');
    if (parts.length < 2) return { error: 'Format token tidak valid (harus terdiri dari 3 bagian dipisah titik)' };

    try {
      const decodePart = (str: string) => {
        let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        while (base64.length % 4) {
          base64 += '=';
        }
        return JSON.parse(decodeURIComponent(escape(atob(base64))));
      };

      const header = decodePart(parts[0]);
      const payload = decodePart(parts[1]);
      const signature = parts[2] || '';

      let isExpired = false;
      let expDate = null;
      let iatDate = null;

      if (payload.exp) {
        expDate = new Date(payload.exp * 1000);
        isExpired = currentTime > 0 ? expDate.getTime() < currentTime : false;
      }
      if (payload.iat) {
        iatDate = new Date(payload.iat * 1000);
      }

      return { header, payload, signature, isExpired, expDate, iatDate, error: null };
    } catch (e: any) {
      return { error: 'Gagal mendecode payload atau header: ' + e.message };
    }
  }, [token, currentTime]);

  return (
    <div className="space-y-6">
      {/* Input */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          Token JWT
        </label>
        <textarea
          rows={3}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Tempelkan token JWT di sini (header.payload.signature)..."
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-800 dark:text-slate-100 focus:outline-none"
        />
      </div>

      {decodedData?.error ? (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs">
          {decodedData.error}
        </div>
      ) : decodedData ? (
        <div className="space-y-4">
          {/* Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
            <div className="flex items-center gap-3">
              {decodedData.expDate && (
                <div className="flex items-center gap-1.5 font-semibold">
                  {decodedData.isExpired ? (
                    <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400">
                      <ShieldAlert className="w-4 h-4" /> Token Expired (Kedaluwarsa)
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-orange-600 dark:text-orange-400">
                      <CheckCircle2 className="w-4 h-4" /> Token Aktif (Valid)
                    </span>
                  )}
                </div>
              )}
            </div>
            {decodedData.expDate && (
              <div className="text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Kedaluwarsa: {decodedData.expDate.toLocaleString('id-ID')}
              </div>
            )}
          </div>

          {/* Decoded Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Header */}
            <div className="p-4 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                  Header: Algoritma & Jenis
                </span>
                <CopyButton textToCopy={JSON.stringify(decodedData.header, null, 2)} label="Salin Header" />
              </div>
              <pre className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl font-mono text-xs overflow-x-auto text-slate-800 dark:text-slate-200">
                {JSON.stringify(decodedData.header, null, 2)}
              </pre>
            </div>

            {/* Payload */}
            <div className="p-4 rounded-2xl border border-orange-200 dark:border-orange-900/60 bg-white dark:bg-slate-900 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                  Payload: Data & Klaim
                </span>
                <CopyButton textToCopy={JSON.stringify(decodedData.payload, null, 2)} label="Salin Payload" />
              </div>
              <pre className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl font-mono text-xs overflow-x-auto text-slate-800 dark:text-slate-200">
                {JSON.stringify(decodedData.payload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

