'use client';

import React, { useState, useMemo } from 'react';
import { HelpCircle, ChevronDown, Search, ShieldCheck, Zap, Globe, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

interface FaqItem {
  id: string;
  category: 'general' | 'privacy' | 'technical';
  qId: string;
  aId: string;
  qEn: string;
  aEn: string;
}

const FAQ_LIST: FaqItem[] = [
  // General / Umum
  {
    id: 'g1',
    category: 'general',
    qId: 'Apakah semua tool di HakaTools.net sepenuhnya gratis?',
    aId: 'Ya, 100% gratis selamanya. Tidak ada sistem langganan tersembunyi, tidak ada batasan kuota penggunaan harian, dan tidak memerlukan pendaftaran akun sama sekali.',
    qEn: 'Are all tools on HakaTools.net completely free?',
    aEn: 'Yes, 100% free forever. There are no hidden subscription tiers, no daily usage limits, and zero account registration required.',
  },
  {
    id: 'g2',
    category: 'general',
    qId: 'Siapa saja yang cocok menggunakan website ini?',
    aId: 'HakaTools.net dirancang untuk pengembang software, web developer, penulis konten, blogger, desainer grafis, staf administrasi kantor, mahasiswa, dan siapa saja yang membutuhkan utilitas online harian yang cepat tanpa iklan mengganggu.',
    qEn: 'Who is this platform designed for?',
    aEn: 'HakaTools.net is built for software engineers, web developers, content writers, bloggers, graphic designers, office teams, students, and anyone needing fast daily online utilities without intrusive pop-up ads.',
  },
  {
    id: 'g3',
    category: 'general',
    qId: 'Apakah saya perlu menginstal aplikasi atau ekstensi khusus?',
    aId: 'Tidak perlu. Anda cukup membuka HakaTools.net di browser apa pun (Google Chrome, Firefox, Safari, Edge, dll) di perangkat laptop, tablet, atau smartphone Anda.',
    qEn: 'Do I need to install any app or browser extension?',
    aEn: 'No installation is needed. Simply access HakaTools.net from any modern web browser (Google Chrome, Firefox, Safari, Edge, Brave, etc.) on your desktop, laptop, tablet, or smartphone.',
  },

  // Privacy & Security
  {
    id: 'p1',
    category: 'privacy',
    qId: 'Apakah data teks, kata sandi, atau gambar saya disimpan di server?',
    aId: 'Tidak sama sekali. Seluruh algoritma (mulai dari konversi JPG/Word ke PDF, QRIS generator, pemendek URL, kompresi gambar, formatting JSON, hingga generator password) berjalan 100% di browser Anda (Client-Side JavaScript). Data Anda tidak pernah dikirimkan melalui internet ke server mana pun.',
    qEn: 'Are my text, passwords, or uploaded files saved on your servers?',
    aEn: 'Never. All utilities (JPG/Word to PDF converters, QRIS builder, image compression, JSON formatting, hash generators, etc.) run 100% inside your browser using client-side JavaScript. Your data never leaves your local device.',
  },
  {
    id: 'p2',
    category: 'privacy',
    qId: 'Apakah aman memeriksa token JWT atau data sensitif di sini?',
    aId: 'Sangat aman. Karena tidak ada transmisi ke backend, token rahasia dan payload Anda hanya dibaca di memori RAM browser lokal Anda saat ini dan langsung hilang saat tab ditutup.',
    qEn: 'Is it safe to decode private JWT tokens or sensitive developer keys here?',
    aEn: 'Completely safe. Because there are no backend transmissions, secret tokens and payloads are parsed exclusively inside your local browser memory and discarded immediately when the tab is closed.',
  },
  {
    id: 'p3',
    category: 'privacy',
    qId: 'Bagaimana dengan foto pribadi yang saya konversi ke PDF atau kompresi?',
    aId: 'Foto Anda diproses murni menggunakan HTML5 Canvas API dan pustaka pemroses file langsung di memori perangkat Anda. Konversi terjadi secara lokal tanpa proses upload.',
    qEn: 'What about personal photos converted to PDF or compressed?',
    aEn: 'Your photos and documents are processed locally using the HTML5 Canvas API and JavaScript engine directly inside your device memory. Conversion happens strictly offline without file uploads.',
  },

  // Technical & Browser
  {
    id: 't1',
    category: 'technical',
    qId: 'Browser apa saja yang didukung oleh HakaTools.net?',
    aId: 'Semua peramban modern yang mendukung ECMAScript 6+ dan HTML5: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Opera, Brave, dan browser mobile di Android/iOS.',
    qEn: 'Which web browsers are supported?',
    aEn: 'All modern standards-compliant web browsers supporting ECMAScript 6+ and HTML5: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Brave, Opera, and mobile browsers on iOS/Android.',
  },
  {
    id: 't2',
    category: 'technical',
    qId: 'Apakah website ini bisa digunakan saat koneksi internet lambat?',
    aId: 'Ya! Karena setelah aset halaman pertama kali dimuat, seluruh komputasi dan manipulasi data tidak membutuhkan koneksi internet sama sekali untuk memproses input Anda.',
    qEn: 'Can I use these tools with a slow or intermittent internet connection?',
    aEn: 'Yes! Once the webpage assets are cached on first load, all data computations, conversions, and formatting work completely offline inside your browser.',
  },
  {
    id: 't3',
    category: 'technical',
    qId: 'Bagaimana cara kerja QRIS Generator di HakaTools.net?',
    aId: 'QRIS Generator mengikuti spesifikasi resmi EMVCo Merchant-Presented Mode dan menghitung checksum 16-bit CRC16-CCITT secara lokal, sehingga dapat dipindai oleh semua aplikasi e-wallet dan perbankan di Indonesia.',
    qEn: 'How does the QRIS Generator work?',
    aEn: 'The QRIS Generator formats EMVCo-standard payloads and calculates the 16-bit CRC16-CCITT checksum locally, producing compliant QRIS codes scannable by all Indonesian mobile banking and e-wallet applications.',
  },
];

export default function FaqPage() {
  const { lang } = useLanguage();
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ g1: true, p1: true });

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaq = useMemo(() => {
    return FAQ_LIST.filter((item) => {
      const matchCat = selectedCat === 'all' || item.category === selectedCat;
      const q = lang === 'en' ? item.qEn : item.qId;
      const a = lang === 'en' ? item.aEn : item.aId;
      const matchSearch =
        !search.trim() ||
        q.toLowerCase().includes(search.toLowerCase()) ||
        a.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCat, search, lang]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
          <HelpCircle className="w-3.5 h-3.5" />
          {lang === 'en' ? 'Help Center & FAQ' : 'Pusat Bantuan & Tanya Jawab'}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
          {lang === 'en' ? 'Frequently Asked Questions (FAQ)' : 'Pertanyaan yang Sering Diajukan (FAQ)'}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          {lang === 'en'
            ? 'Find quick answers regarding client-side privacy, tool usage guides, performance, and browser compatibility.'
            : 'Temukan jawaban seputar privasi client-side tanpa server, panduan penggunaan tools, performa, dan kompatibilitas peramban.'}
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            lang === 'en'
              ? 'Search questions (e.g. privacy, PDF, free, QRIS)...'
              : 'Ketik kata kunci pertanyaan Anda (misal: privasi, pdf, gratis, qris)...'
          }
          className="w-full pl-10 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 shadow-2xs"
        />
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setSelectedCat('all')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedCat === 'all'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          {lang === 'en' ? 'All Questions' : 'Semua Pertanyaan'}
        </button>
        <button
          onClick={() => setSelectedCat('general')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedCat === 'general'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          {lang === 'en' ? 'General' : 'Umum'}
        </button>
        <button
          onClick={() => setSelectedCat('privacy')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedCat === 'privacy'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          {lang === 'en' ? 'Privacy & Security' : 'Privasi & Keamanan'}
        </button>
        <button
          onClick={() => setSelectedCat('technical')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedCat === 'technical'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          {lang === 'en' ? 'Technical & Browser' : 'Teknis & Browser'}
        </button>
      </div>

      {/* Accordion FAQ List */}
      <div className="space-y-3">
        {filteredFaq.map((item) => {
          const isOpen = !!openIds[item.id];
          const question = lang === 'en' ? item.qEn : item.qId;
          const answer = lang === 'en' ? item.aEn : item.aId;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden shadow-2xs transition-colors"
            >
              <button
                onClick={() => toggleAccordion(item.id)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
              >
                <span>{question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-orange-600 dark:text-orange-400' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800/80 pt-3">
                  {answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
