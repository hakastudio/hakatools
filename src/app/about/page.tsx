'use client';

import React from 'react';
import Link from 'next/link';
import {
  Lock,
  Zap,
  Heart,
  Globe,
  ShieldCheck,
  ArrowRight,
  Users,
  Wrench,
  Code2,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Lock,
      titleKey: 'about.val_privacy',
      descKey: 'about.val_privacy_desc',
      color: 'text-orange-600 dark:text-orange-400',
      bg: 'bg-orange-500/10',
    },
    {
      icon: Zap,
      titleKey: 'about.val_speed',
      descKey: 'about.val_speed_desc',
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      icon: Heart,
      titleKey: 'about.val_free',
      descKey: 'about.val_free_desc',
      color: 'text-rose-600 dark:text-rose-400',
      bg: 'bg-rose-500/10',
    },
    {
      icon: Globe,
      titleKey: 'about.val_open',
      descKey: 'about.val_open_desc',
      color: 'text-teal-600 dark:text-teal-400',
      bg: 'bg-teal-500/10',
    },
  ];

  const stats = [
    { value: '49+', labelKey: 'about.tools_label' },
    { value: '100%', labelKey: 'about.users_label' },
    { value: '0 ms', labelKey: 'stat.latency_label' },
    { value: '∞', labelKey: 'stat.free_label' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* Hero */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-500/20 text-xs font-semibold">
          <Wrench className="w-3.5 h-3.5" />
          HakaTools.net
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-tight">
          {t('about.title')}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {t('about.subtitle')}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 max-w-2xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 shadow-2xs text-center"
            >
              <div className="text-2xl font-black text-orange-600 dark:text-orange-500">{s.value}</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium">{t(s.labelKey)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">{t('about.mission_title')}</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{t('about.mission_desc')}</p>
        </div>

        <div className="p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-zinc-950 dark:text-white">{t('about.vision_title')}</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{t('about.vision_desc')}</p>
        </div>
      </section>

      {/* Why We Built This */}
      <section className="rounded-3xl border border-orange-500/20 bg-orange-500/5 dark:bg-orange-950/20 p-8 sm:p-12 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center">
            <Code2 className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-extrabold text-zinc-950 dark:text-white">{t('about.why_title')}</h2>
        </div>
        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-3xl">{t('about.why_desc')}</p>
      </section>

      {/* Values */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
            {t('about.values_title')}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 flex items-start gap-4 hover:border-orange-500/40 transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl ${v.bg} ${v.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{t(v.titleKey)}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">{t(v.descKey)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team */}
      <section className="p-8 sm:p-12 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4 text-center">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 flex items-center justify-center">
          <Users className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-zinc-950 dark:text-white">{t('about.team_title')}</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {t('about.team_desc')}
        </p>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm transition-colors shadow-sm"
          >
            {t('nav.tools')} <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 font-semibold text-sm transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            {t('nav.contact')}
          </Link>
        </div>
      </section>
    </div>
  );
}
