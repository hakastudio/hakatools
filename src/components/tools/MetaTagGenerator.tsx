'use client';

import React, { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Share2, Globe } from 'lucide-react';

export function MetaTagGenerator() {
  const [title, setTitle] = useState('HakaTools.net - Kumpulan Micro Tools Online Gratis & Terlengkap');
  const [description, setDescription] = useState('Koleksi puluhan micro tools cepat untuk manipulasi teks, format JSON, kompres gambar, QR code, dan generator kata sandi 100% aman.');
  const [url, setUrl] = useState('https://HakaTools.net');
  const [imageUrl, setImageUrl] = useState('https://HakaTools.net/og-image.jpg');

  const generatedHtml = `<!-- Primary Meta Tags -->
<title>${title}</title>
<meta name="title" content="${title}">
<meta name="description" content="${description}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${imageUrl}">

<!-- Twitter / X -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${url}">
<meta property="twitter:title" content="${title}">
<meta property="twitter:description" content="${description}">
<meta property="twitter:image" content="${imageUrl}">`;

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="space-y-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
        <div>
          <div className="flex justify-between font-semibold mb-1">
            <span>Judul Halaman (Meta Title)</span>
            <span className={title.length > 60 ? 'text-rose-500' : 'text-slate-400'}>
              {title.length}/60 Karakter
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold mb-1">
            <span>Deskripsi Halaman (Meta Description)</span>
            <span className={description.length > 160 ? 'text-rose-500' : 'text-slate-400'}>
              {description.length}/160 Karakter
            </span>
          </div>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">URL Canonical</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">URL Gambar Thumbnail (OG Image)</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Google SERP Preview */}
      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs space-y-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Pratinjau Hasil Pencarian Google (SERP)
        </span>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 space-y-1">
          <div className="text-xs text-slate-500 truncate">{url}</div>
          <div className="text-base font-semibold text-orange-600 hover:underline cursor-pointer truncate">
            {title}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      {/* Output Code Block */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
          <span>Kode HTML Meta Tag Siap Salin</span>
          <CopyButton textToCopy={generatedHtml} label="Salin Semua Tag HTML" />
        </div>
        <pre className="p-4 font-mono text-xs text-slate-800 dark:text-slate-200 overflow-x-auto max-h-64">
          {generatedHtml}
        </pre>
      </div>
    </div>
  );
}

