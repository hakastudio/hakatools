'use client';

import React, { useState, useEffect } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Clock } from 'lucide-react';

export function TimestampConverter() {
  const [currentEpoch, setCurrentEpoch] = useState<number>(1770000000);
  const [inputEpoch, setInputEpoch] = useState<string>('1770000000');
  const [inputDate, setInputDate] = useState<string>('2026-11-28T12:00');

  useEffect(() => {
    const now = Math.floor(Date.now() / 1000);
    setCurrentEpoch(now);
    setInputEpoch(now.toString());
    setInputDate(new Date().toISOString().slice(0, 16));

    const timer = setInterval(() => {
      setCurrentEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const parsedDate = React.useMemo(() => {
    const num = Number(inputEpoch);
    if (isNaN(num) || num <= 0) return null;
    // Auto detect seconds (10 digits) vs milliseconds (13 digits)
    const ms = inputEpoch.length >= 13 ? num : num * 1000;
    const d = new Date(ms);
    return isNaN(d.getTime()) ? null : d;
  }, [inputEpoch]);

  const convertedDateToEpoch = React.useMemo(() => {
    const d = new Date(inputDate);
    return isNaN(d.getTime()) ? null : Math.floor(d.getTime() / 1000);
  }, [inputDate]);

  return (
    <div className="space-y-6">
      {/* Live Current Epoch Banner */}
      <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-xs text-orange-600 dark:text-orange-400 font-semibold uppercase tracking-wider">
              Unix Epoch Saat Ini (Detik)
            </div>
            <div className="font-mono text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {currentEpoch}
            </div>
          </div>
        </div>
        <CopyButton textToCopy={currentEpoch.toString()} label="Salin Timestamp Sekarang" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Epoch to Date */}
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-4">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Konversi Epoch ke Format Tanggal
          </h4>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Angka Timestamp (Detik atau Milidetik)
            </label>
            <input
              type="text"
              value={inputEpoch}
              onChange={(e) => setInputEpoch(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 font-mono text-sm"
            />
          </div>

          {parsedDate && (
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                <span className="text-slate-400">Waktu Lokal:</span>
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  {parsedDate.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'long' })}
                </div>
              </div>
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                <span className="text-slate-400">Waktu UTC (GMT):</span>
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  {parsedDate.toUTCString()}
                </div>
              </div>
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                <span className="text-slate-400">Format ISO 8601:</span>
                <div className="font-mono text-slate-900 dark:text-slate-100">
                  {parsedDate.toISOString()}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Date to Epoch */}
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-4">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Konversi Tanggal ke Epoch
          </h4>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Pilih Tanggal & Waktu
            </label>
            <input
              type="datetime-local"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm font-semibold"
            />
          </div>

          {convertedDateToEpoch && (
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Hasil Timestamp (Detik):</span>
                <CopyButton textToCopy={convertedDateToEpoch.toString()} label="Salin" />
              </div>
              <div className="font-mono text-xl font-bold text-orange-600 dark:text-orange-400">
                {convertedDateToEpoch}
              </div>
              <div className="text-slate-400">
                Milidetik: {convertedDateToEpoch * 1000}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

