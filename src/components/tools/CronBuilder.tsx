'use client';

import React, { useState, useMemo } from 'react';
import { Clock, Copy, Check, Terminal } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

const PRESETS = [
  { label: 'Every Minute', cron: '* * * * *', desc: 'Runs every minute' },
  { label: 'Every 15 Minutes', cron: '*/15 * * * *', desc: 'Runs at 15-minute intervals' },
  { label: 'Every Hour (:00)', cron: '0 * * * *', desc: 'Runs at the top of every hour' },
  { label: 'Midnight (00:00)', cron: '0 0 * * *', desc: 'Runs daily at midnight (00:00)' },
  { label: 'Every Monday 09:00', cron: '0 9 * * 1', desc: 'Runs every Monday at 09:00 AM' },
  { label: '1st of Every Month', cron: '0 0 1 * *', desc: 'Runs at 00:00 on the 1st day of every month' },
];

export function CronBuilder() {
  const { showToast } = useToast();

  const [minute, setMinute] = useState('*/15');
  const [hour, setHour] = useState('*');
  const [dayOfMonth, setDayOfMonth] = useState('*');
  const [month, setMonth] = useState('*');
  const [dayOfWeek, setDayOfWeek] = useState('*');
  const [copied, setCopied] = useState(false);

  const cronExpression = `${minute} ${hour} ${dayOfMonth} ${month} ${dayOfWeek}`.trim();

  // Natural human translation generator
  const humanDescription = useMemo(() => {
    let desc = '';

    // Minute
    if (minute === '*') desc += 'Every minute';
    else if (minute.startsWith('*/')) desc += `Every ${minute.slice(2)} minutes`;
    else desc += `At minute ${minute}`;

    // Hour
    if (hour === '*') desc += ', every hour';
    else if (hour.startsWith('*/')) desc += `, every ${hour.slice(2)} hours`;
    else desc += `, at ${hour.padStart(2, '0')}:${minute.replace(/[^0-9]/g, '').padStart(2, '0') || '00'}`;

    // Day of Month
    if (dayOfMonth !== '*') {
      desc += `, on day ${dayOfMonth} of the month`;
    }

    // Month
    if (month !== '*') {
      const monthNames = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const mIdx = parseInt(month, 10);
      desc += `, in ${monthNames[mIdx] || `month ${month}`}`;
    }

    // Day of Week
    if (dayOfWeek !== '*') {
      const days: Record<string, string> = {
        '0': 'Sunday',
        '1': 'Monday',
        '2': 'Tuesday',
        '3': 'Wednesday',
        '4': 'Thursday',
        '5': 'Friday',
        '6': 'Saturday',
        '7': 'Sunday',
        '1-5': 'Monday through Friday (Weekdays)',
      };
      desc += `, only on ${days[dayOfWeek] || `weekday ${dayOfWeek}`}`;
    }

    return desc;
  }, [minute, hour, dayOfMonth, month, dayOfWeek]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cronExpression);
    setCopied(true);
    showToast('Cron expression copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const applyPreset = (cronStr: string) => {
    const parts = cronStr.split(' ');
    if (parts.length === 5) {
      setMinute(parts[0]);
      setHour(parts[1]);
      setDayOfMonth(parts[2]);
      setMonth(parts[3]);
      setDayOfWeek(parts[4]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p.cron)}
            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium hover:border-orange-500 hover:text-orange-600 transition-colors shadow-2xs"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Main Cron Syntax Display Box */}
      <div className="p-5 sm:p-6 rounded-3xl border border-orange-200 dark:border-orange-900/60 bg-gradient-to-r from-orange-50/60 to-amber-50/40 dark:from-zinc-900 dark:to-zinc-850 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-orange-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Cron Expression String
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy Expression'}
          </button>
        </div>

        <div className="text-2xl sm:text-3xl font-mono font-black text-zinc-900 dark:text-zinc-100 tracking-wider">
          {cronExpression}
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-zinc-800/80 border border-zinc-200/60 dark:border-zinc-700/60 text-xs font-semibold text-zinc-700 dark:text-zinc-200 flex items-start gap-2">
          <Clock className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
          <span>{humanDescription}</span>
        </div>
      </div>

      {/* 5 Field Form Columns */}
      <div className="p-4 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-5">
        <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
          Customize 5 Time Fields
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Minute */}
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 space-y-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
              1. Minute (0-59)
            </label>
            <input
              type="text"
              value={minute}
              onChange={(e) => setMinute(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-center"
            />
            <div className="flex flex-wrap gap-1">
              {['*', '*/5', '*/15', '0', '30'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMinute(opt)}
                  className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-orange-500"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Hour */}
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 space-y-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
              2. Hour (0-23)
            </label>
            <input
              type="text"
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-center"
            />
            <div className="flex flex-wrap gap-1">
              {['*', '*/2', '*/6', '0', '9', '12', '18'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setHour(opt)}
                  className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-orange-500"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Day of Month */}
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 space-y-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
              3. Day (1-31)
            </label>
            <input
              type="text"
              value={dayOfMonth}
              onChange={(e) => setDayOfMonth(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-center"
            />
            <div className="flex flex-wrap gap-1">
              {['*', '1', '15', 'L'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDayOfMonth(opt)}
                  className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-orange-500"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Month */}
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 space-y-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
              4. Month (1-12)
            </label>
            <input
              type="text"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-center"
            />
            <div className="flex flex-wrap gap-1">
              {['*', '1', '6', '12'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMonth(opt)}
                  className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-orange-500"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Day of Week */}
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 space-y-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
              5. Weekday (0-6 / Sun-Sat)
            </label>
            <input
              type="text"
              value={dayOfWeek}
              onChange={(e) => setDayOfWeek(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-center"
            />
            <div className="flex flex-wrap gap-1">
              {['*', '1-5', '0', '1', '5'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDayOfWeek(opt)}
                  className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-orange-500"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
