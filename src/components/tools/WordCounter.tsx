'use client';

import React, { useState, useMemo } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Trash2, FileText, Clock, Mic, AlignLeft } from 'lucide-react';

export function WordCounter() {
  const [text, setText] = useState('');

  const stats = useMemo(() => {
    const raw = text;
    const charsWithSpaces = raw.length;
    const charsWithoutSpaces = raw.replace(/\s+/g, '').length;

    const words = raw.trim().split(/\s+/).filter(Boolean);
    const wordCount = raw.trim() ? words.length : 0;

    const sentences = raw.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    const sentenceCount = sentences.length;

    const paragraphs = raw.split(/\n+/).filter((p) => p.trim().length > 0);
    const paragraphCount = paragraphs.length;

    // Average reading time: 200 wpm
    const readingMinutes = Math.ceil(wordCount / 200);
    // Average speaking time: 130 wpm
    const speakingMinutes = Math.ceil(wordCount / 130);

    // Keyword density
    const frequency: Record<string, number> = {};
    words.forEach((w) => {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/gi, '');
      if (clean.length > 2) {
        frequency[clean] = (frequency[clean] || 0) + 1;
      }
    });

    const topKeywords = Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      charsWithSpaces,
      charsWithoutSpaces,
      wordCount,
      sentenceCount,
      paragraphCount,
      readingMinutes,
      speakingMinutes,
      topKeywords,
    };
  }, [text]);

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-orange-600 dark:text-orange-400">
            {stats.wordCount.toLocaleString()}
          </div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">Kata</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-orange-600 dark:text-orange-400">
            {stats.charsWithSpaces.toLocaleString()}
          </div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">Karakter</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">
            {stats.sentenceCount}
          </div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">Kalimat</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-center">
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
            {stats.paragraphCount}
          </div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">Paragraf</div>
        </div>
      </div>

      {/* Main Textarea */}
      <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5 font-medium">
            <AlignLeft className="w-4 h-4 text-orange-500" />
            Input Teks
          </span>
          <div className="flex items-center gap-2">
            <CopyButton textToCopy={text} label="Salin Teks" />
            <button
              onClick={() => setText('')}
              disabled={!text}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Bersihkan
            </button>
          </div>
        </div>
        <textarea
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ketik atau tempel teks Anda di sini untuk mulai menghitung kata, karakter, dan waktu baca..."
          className="w-full p-4 bg-transparent text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none resize-y text-sm leading-relaxed"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Detail Karakter */}
        <div className="p-4 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 text-xs space-y-2">
          <div className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-slate-500" />
            Rincian Karakter
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">
            <span>Tanpa Spasi:</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
              {stats.charsWithoutSpaces.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between py-1 text-slate-600 dark:text-slate-400">
            <span>Rata-rata Huruf/Kata:</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
              {stats.wordCount > 0 ? (stats.charsWithoutSpaces / stats.wordCount).toFixed(1) : 0}
            </span>
          </div>
        </div>

        {/* Waktu Baca & Bicara */}
        <div className="p-4 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 text-xs space-y-2">
          <div className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-orange-500" />
            Estimasi Durasi
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">
            <span>Waktu Membaca:</span>
            <span className="font-semibold text-orange-600 dark:text-orange-400">
              ~{stats.readingMinutes} Menit
            </span>
          </div>
          <div className="flex justify-between py-1 text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Mic className="w-3.5 h-3.5" />
              Waktu Berbicara:
            </span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              ~{stats.speakingMinutes} Menit
            </span>
          </div>
        </div>

        {/* Densitas Kata */}
        <div className="p-4 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 text-xs space-y-2">
          <div className="font-semibold text-slate-700 dark:text-slate-300">
            Kata Paling Sering Muncul
          </div>
          {stats.topKeywords.length > 0 ? (
            <div className="space-y-1">
              {stats.topKeywords.map(([word, count]) => (
                <div key={word} className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                  <span className="font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                    {word}
                  </span>
                  <span>{count}x ({((count / stats.wordCount) * 100).toFixed(1)}%)</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 italic">Belum ada kata yang diinput</p>
          )}
        </div>
      </div>
    </div>
  );
}

