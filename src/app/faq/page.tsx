'use client';

import React, { useState, useMemo } from 'react';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';

interface FaqItem {
  id: string;
  category: 'general' | 'privacy' | 'technical';
  q: string;
  a: string;
}

const FAQ_LIST: FaqItem[] = [
  // General
  {
    id: 'g1',
    category: 'general',
    q: 'Are all tools on HakaTools.net completely free?',
    a: 'Yes, 100% free forever. There are no hidden subscription tiers, no daily usage limits, and zero account registration required.',
  },
  {
    id: 'g2',
    category: 'general',
    q: 'Who is this platform designed for?',
    a: 'HakaTools.net is built for software engineers, web developers, content writers, bloggers, graphic designers, office teams, students, and anyone needing fast daily online utilities without intrusive pop-up ads.',
  },
  {
    id: 'g3',
    category: 'general',
    q: 'Do I need to install any app or browser extension?',
    a: 'No installation is needed. Simply access HakaTools.net from any modern web browser (Google Chrome, Firefox, Safari, Edge, Brave, etc.) on your desktop, laptop, tablet, or smartphone.',
  },

  // Privacy & Security
  {
    id: 'p1',
    category: 'privacy',
    q: 'Are my text, passwords, or uploaded files saved on your servers?',
    a: 'Never. All utilities (JPG/Word to PDF converters, PDF merger, QRIS builder, image compression, JSON formatting, hash generators, etc.) run 100% inside your browser using client-side JavaScript. Your data never leaves your local device.',
  },
  {
    id: 'p2',
    category: 'privacy',
    q: 'Is it safe to decode private JWT tokens or sensitive developer keys here?',
    a: 'Completely safe. Because there are no backend transmissions, secret tokens and payloads are parsed exclusively inside your local browser memory and discarded immediately when the tab is closed.',
  },
  {
    id: 'p3',
    category: 'privacy',
    q: 'What about personal photos converted to PDF or compressed?',
    a: 'Your photos and documents are processed locally using the HTML5 Canvas API and JavaScript engine directly inside your device memory. Conversion happens strictly locally without file uploads.',
  },

  // Technical & Browser
  {
    id: 't1',
    category: 'technical',
    q: 'Which web browsers are supported?',
    a: 'All modern standards-compliant web browsers supporting ECMAScript 6+ and HTML5: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Brave, Opera, and mobile browsers on iOS/Android.',
  },
  {
    id: 't2',
    category: 'technical',
    q: 'Can I use these tools with a slow or intermittent internet connection?',
    a: 'Yes! Once the webpage assets are cached on first load, all data computations, conversions, and formatting work completely offline inside your browser.',
  },
  {
    id: 't3',
    category: 'technical',
    q: 'How does the QRIS Generator work?',
    a: 'The QRIS Generator formats EMVCo-standard payloads and calculates the 16-bit CRC16-CCITT checksum locally, producing compliant QRIS codes scannable by mobile banking and e-wallet applications.',
  },
];

export default function FaqPage() {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ g1: true, p1: true });

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaq = useMemo(() => {
    return FAQ_LIST.filter((item) => {
      const matchCat = selectedCat === 'all' || item.category === selectedCat;
      const matchSearch =
        !search.trim() ||
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCat, search]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
          <HelpCircle className="w-3.5 h-3.5" />
          Help Center &amp; FAQ
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
          Frequently Asked Questions (FAQ)
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Find quick answers regarding client-side privacy, tool usage guides, performance, and browser compatibility.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions (e.g. privacy, PDF, free, QRIS)..."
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
          All Questions
        </button>
        <button
          onClick={() => setSelectedCat('general')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedCat === 'general'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          General
        </button>
        <button
          onClick={() => setSelectedCat('privacy')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedCat === 'privacy'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          Privacy &amp; Security
        </button>
        <button
          onClick={() => setSelectedCat('technical')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedCat === 'technical'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          Technical &amp; Browser
        </button>
      </div>

      {/* Accordion FAQ List */}
      <div className="space-y-3">
        {filteredFaq.map((item) => {
          const isOpen = !!openIds[item.id];

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden shadow-2xs transition-colors"
            >
              <button
                onClick={() => toggleAccordion(item.id)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-orange-600 dark:text-orange-400' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800/80 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
