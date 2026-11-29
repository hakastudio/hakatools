'use client';

import React, { useState } from 'react';
import { Calendar } from 'lucide-react';

export function DateDiffCalculator() {
  const [startDate, setStartDate] = useState<string>('2024-01-01');
  const [endDate, setEndDate] = useState<string>('2026-11-28');

  React.useEffect(() => {
    setEndDate(new Date().toISOString().slice(0, 10));
  }, []);

  const diff = React.useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;

    const diffTime = Math.abs(end.getTime() - start.getTime());
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;

    // Approximate years & months
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return {
      totalDays,
      totalWeeks,
      totalHours,
      years: Math.abs(years),
      months: Math.abs(months),
      days: Math.abs(days),
    };
  }, [startDate, endDate]);

  return (
    <div className="space-y-6">
      {/* Date Pickers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Tanggal Awal (Start Date)
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Tanggal Akhir (End Date)
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold"
          />
        </div>
      </div>

      {diff && (
        <div className="space-y-4">
          {/* Main Duration Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-orange-50 to-cyan-50 dark:from-orange-950/40 dark:to-cyan-950/40 border border-orange-200 dark:border-orange-800 text-center space-y-1">
            <div className="text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
              Total Selisih Durasi
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {diff.years} Tahun, {diff.months} Bulan, {diff.days} Hari
            </div>
          </div>

          {/* Breakdown Stats */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xs">
              <div className="text-xl font-bold text-orange-600 dark:text-orange-400">
                {diff.totalDays.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500 mt-1">Total Hari</div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xs">
              <div className="text-xl font-bold text-orange-600 dark:text-orange-400">
                {diff.totalWeeks.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500 mt-1">Total Minggu</div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xs">
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {diff.totalHours.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500 mt-1">Total Jam</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

