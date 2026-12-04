'use client';

import React from 'react';
import Link from 'next/link';
import {
  Zap,
  ShieldCheck,
  ArrowRight,
  Lock,
  Star,
  Sparkles,
} from 'lucide-react';
import { TOOLS_LIST, CATEGORIES } from '@/lib/tools-data';
import { ToolCard } from '@/components/ui/ToolCard';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useLanguage } from '@/lib/i18n';

const SPOTLIGHT_SLUGS = [
  'compress-pdf',
  'sign-pdf',
  'resume-builder',
  'pdf-to-jpg',
  'qris-generator',
  'json-formatter',
];

export default function HomePage() {
  const { t } = useLanguage();
  const popularTools = TOOLS_LIST.filter(
    (item) => item.badge === 'Popular' || item.badge === 'Pro' || item.badge === 'Populer'
  ).slice(0, 8);

  const spotlightTools = SPOTLIGHT_SLUGS.map((slug) =>
    TOOLS_LIST.find((item) => item.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="space-y-24 pb-24">
      {/* Split Editorial Hero matching reference design */}
      <section className="relative pt-10 sm:pt-16 lg:pt-20 pb-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Typography & Pill CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill with Red Dot */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.1]">
              <span className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_8px_#dc2626] inline-block shrink-0" />
              <span>HakaTools v2.0 • {TOOLS_LIST.length}+ Free Tools • Zero Upload</span>
            </div>

            {/* Display Title with Silver-to-Crimson Gradient Tail */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.07]">
              All-in-One Browser
              <br />
              Micro-Tools,{' '}
              <span className="bg-gradient-to-r from-zinc-500 via-zinc-400 to-red-500 dark:from-zinc-100 dark:via-zinc-400 dark:to-red-500 bg-clip-text text-transparent">
                Fast &amp; Private.
              </span>
            </h1>

            {/* Description with High-Contrast Highlights */}
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Run <strong className="text-zinc-950 dark:text-white font-semibold">PDF Compression, E-Sign PDF &amp; ATS Resume Builder</strong>,{' '}
              convert images, format <strong className="text-zinc-950 dark:text-white font-semibold">JSON, QRIS &amp; Invoices</strong> directly inside your browser memory—no sign-ups, no watermarks, zero server uploads.
            </p>

            {/* Two Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/tools"
                className="px-6 py-3.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 font-bold text-xs sm:text-sm transition-all shadow-lg flex items-center gap-2 group"
              >
                <span>Explore {TOOLS_LIST.length}+ Tools</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/faq"
                className="px-6 py-3.5 rounded-full bg-zinc-100 dark:bg-white/[0.04] hover:bg-zinc-200/70 dark:hover:bg-white/[0.08] border border-zinc-200 dark:border-white/[0.14] text-zinc-900 dark:text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-red-500" />
                <span>{t('hero.cta_faq')}</span>
              </Link>
            </div>
          </div>

          {/* Right Column Showcase Card Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-zinc-200 dark:border-white/[0.12] bg-white/90 dark:bg-gradient-to-br dark:from-[#14141a] dark:via-[#0b0b0f] dark:to-[#060608] p-5 sm:p-6 shadow-2xl overflow-hidden">
              {/* Subtle Ambient Corner Glow */}
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />

              {/* Showcase Header Strip */}
              <div className="relative flex items-center justify-between gap-2 pb-4 border-b border-zinc-200/80 dark:border-white/[0.08]">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  Flagship Suite
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  100% Client-Side
                </span>
              </div>

              {/* Flagship Tools Quick Launcher */}
              <div className="relative grid grid-cols-2 gap-2.5 py-4">
                {spotlightTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${tool.slug}`}
                    className="group p-3 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.03] hover:border-red-500/45 dark:hover:bg-white/[0.06] transition-all flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-xl bg-zinc-200/70 dark:bg-white/[0.07] text-zinc-900 dark:text-white group-hover:text-red-500 flex items-center justify-center transition-colors">
                        <DynamicIcon name={tool.icon} className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-snug line-clamp-1">
                      {tool.englishName || tool.name}
                    </div>
                  </Link>
                ))}
              </div>

              {/* Compact Inline Metrics Bar */}
              <div className="relative pt-4 border-t border-zinc-200/80 dark:border-white/[0.08] grid grid-cols-4 gap-2 text-center">
                <div>
                  <div className="text-sm sm:text-base font-black text-zinc-950 dark:text-white">
                    {t('stat.tools_count')}
                  </div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400">Tools</div>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-red-500">0 ms</div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400">Latency</div>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-zinc-950 dark:text-white">100%</div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400">Local</div>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-red-500">Free</div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400">No Limit</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
              {t('home.categories_title')}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {t('home.categories_subtitle')}
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
          >
            {t('home.see_all')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const count = TOOLS_LIST.filter((item) => item.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/tools?category=${cat.id}`}
                className="group p-5 rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#0b0b0f] hover:border-red-500/40 dark:hover:border-red-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 group-hover:bg-red-500/15 group-hover:text-red-600 dark:group-hover:text-red-400 flex items-center justify-center mb-3 transition-colors">
                    <DynamicIcon name={cat.icon} className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-white group-hover:text-red-500 transition-colors">
                      {t('cat.' + cat.id)}
                    </h3>
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-500 dark:text-zinc-400">
                      {count}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {t('cat.' + cat.id + '_desc')}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-white/[0.06] text-[11px] font-semibold text-red-600 dark:text-red-400 flex items-center gap-1">
                  {t('home.open_category')}{' '}
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-red-500 fill-red-500" />
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
                {t('home.popular_title')}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {t('home.popular_subtitle')}
            </p>
          </div>
          <Link
            href="/tools"
            className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
          >
            {t('home.see_all')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              featured={tool.badge === 'Popular' || tool.badge === 'Populer'}
            />
          ))}
        </div>
      </section>

      {/* Zero-Upload Privacy Architecture Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-[#0b0b0f] p-8 sm:p-12 shadow-2xs">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
              {t('home.why_tag')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
              {t('home.why_title')}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('home.why_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-zinc-950 dark:text-white">
                {t('home.zero_tx_title')}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t('home.zero_tx_desc')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-zinc-950 dark:text-white">
                {t('home.instant_title')}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t('home.instant_desc')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-zinc-950 dark:text-white">
                {t('home.compliance_title')}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t('home.compliance_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
            {t('home.faq_preview_title')}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            {t('home.faq_preview_subtitle')}
          </p>
        </div>

        <div className="space-y-3">
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#0b0b0f] space-y-1.5">
            <h4 className="font-semibold text-sm text-zinc-900 dark:text-white">
              {t('home.faq_q1')}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('home.faq_a1')}
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#0b0b0f] space-y-1.5">
            <h4 className="font-semibold text-sm text-zinc-900 dark:text-white">
              {t('home.faq_q2')}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('home.faq_a2')}
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#0b0b0f] space-y-1.5">
            <h4 className="font-semibold text-sm text-zinc-900 dark:text-white">
              {t('home.faq_q3')}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('home.faq_a3')}
            </p>
          </div>
        </div>

        <div className="text-center pt-2">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.1] text-xs font-semibold text-zinc-900 dark:text-white hover:border-red-500/40 transition-colors"
          >
            {t('home.faq_see_all')} <ArrowRight className="w-3.5 h-3.5 text-red-500" />
          </Link>
        </div>
      </section>
    </div>
  );
}
