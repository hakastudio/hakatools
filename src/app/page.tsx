'use client';

import React from 'react';
import Link from 'next/link';
import {
  Wrench,
  Zap,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Search,
  CheckCircle2,
  Lock,
  Globe,
  Star,
  FileText,
  Code2,
  Cpu,
  Layers,
  FileCheck2,
  ChevronRight,
} from 'lucide-react';
import { TOOLS_LIST, CATEGORIES } from '@/lib/tools-data';
import { ToolCard } from '@/components/ui/ToolCard';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useLanguage } from '@/lib/i18n';

export default function HomePage() {
  const { lang, t } = useLanguage();
  const popularTools = TOOLS_LIST.filter((t) => t.badge === 'Popular' || t.badge === 'Pro' || t.badge === 'Populer').slice(0, 8);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Subtle Precision Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[340px] bg-orange-500/[0.04] dark:bg-orange-500/[0.07] blur-3xl rounded-full pointer-events-none -z-10" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 shadow-2xs mb-6">
          <span className="w-2 h-2 rounded-full bg-orange-500 inline-block animate-pulse" />
          <span className="font-medium">HakaTools v2.0</span>
          <span className="text-zinc-400 dark:text-zinc-600">•</span>
          <span>{t('hero.badge')}</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white max-w-4xl mx-auto leading-tight sm:leading-tight">
          {t('hero.title_pre')}{' '}
          <span className="text-orange-600 dark:text-orange-500">
            {t('hero.title_accent')}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {t('hero.subtitle')}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md mx-auto sm:max-w-none">
          <Link
            href="/tools"
            className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white font-semibold text-sm transition-all shadow-sm flex items-center justify-center gap-2 group min-h-[44px]"
          >
            <span>{t('hero.cta_catalog')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-orange-400 dark:text-white" />
          </Link>
          <Link
            href="/faq"
            className="px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold text-sm transition-colors shadow-2xs flex items-center justify-center min-h-[44px]"
          >
            {t('hero.cta_faq')}
          </Link>
        </div>

        {/* Metric Badges */}
        <div className="mt-12 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto text-left">
          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 shadow-2xs">
            <div className="text-2xl font-black text-zinc-900 dark:text-white">{t('stat.tools_count')}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium">{t('stat.tools_label')}</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 shadow-2xs">
            <div className="text-2xl font-black text-orange-600 dark:text-orange-500">{t('stat.latency_val')}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium">{t('stat.latency_label')}</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 shadow-2xs">
            <div className="text-2xl font-black text-zinc-900 dark:text-white">{t('stat.privacy_val')}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium">{t('stat.privacy_label')}</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 shadow-2xs">
            <div className="text-2xl font-black text-orange-600 dark:text-orange-500">{t('stat.free_val')}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium">{t('stat.free_label')}</div>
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
            className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
          >
            {t('home.see_all')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const count = TOOLS_LIST.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/tools?category=${cat.id}`}
                className="group p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-orange-500/50 dark:hover:border-orange-500/50 hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 group-hover:bg-orange-500/10 group-hover:text-orange-600 dark:group-hover:text-orange-400 flex items-center justify-center mb-3 transition-colors">
                    <DynamicIcon name={cat.icon} className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {t('cat.' + cat.id)}
                    </h3>
                    <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                      {count}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {t('cat.' + cat.id + '_desc')}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-[11px] font-semibold text-orange-600 dark:text-orange-400 flex items-center gap-1">
                  {t('home.open_category')} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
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
              <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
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
            className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
          >
            {t('home.see_all')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} featured={tool.badge === 'Popular' || tool.badge === 'Populer'} />
          ))}
        </div>
      </section>

      {/* Feature & Privacy Comparison Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-8 sm:p-12 shadow-2xs">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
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
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-zinc-950 dark:text-white">
                {t('home.zero_tx_title')}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t('home.zero_tx_desc')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-zinc-950 dark:text-white">
                {t('home.instant_title')}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t('home.instant_desc')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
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
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-1.5">
            <h4 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
              {t('home.faq_q1')}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('home.faq_a1')}
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-1.5">
            <h4 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
              {t('home.faq_q2')}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('home.faq_a2')}
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-1.5">
            <h4 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline"
          >
            {t('home.faq_see_all')} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
