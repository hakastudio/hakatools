'use client';

import React from 'react';
import { Cookie, ShieldCheck, Check, Info, AlertTriangle, Mail } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function CookiesPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
          <Cookie className="w-3.5 h-3.5" />
          {t('cookie.title')}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white">
          {t('cookie.title')}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {t('cookie.subtitle')}
        </p>
        <p className="text-xs text-zinc-400">
          Domain: <strong>hakatools.net</strong> • {t('footer.rights').replace('All rights reserved.', 'Last updated: November 29, 2026').replace('Semua hak dilindungi.', 'Terakhir diperbarui: 29 November 2026')}
        </p>
      </div>

      <div className="space-y-8 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">

        {/* Section 1: No Tracking */}
        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              1. {t('cookie.section1_title')}
            </h2>
          </div>
          <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/60 text-xs text-orange-800 dark:text-orange-300 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <Check className="w-4 h-4 text-orange-600" />
              Zero Tracking Policy
            </div>
            <p>{t('cookie.section1_desc')}</p>
          </div>
        </section>

        {/* Section 2: Local Storage */}
        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              2. {t('cookie.section2_title')}
            </h2>
          </div>
          <p className="text-sm">{t('cookie.section2_desc')}</p>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 overflow-hidden text-xs">
            {[
              { key: 'theme', desc: t('cookie.storage_theme') },
              { key: 'hakatools_lang', desc: t('cookie.storage_lang') },
              { key: 'hakatools_favorites', desc: t('cookie.storage_favorites') },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 ${
                  i < 2 ? 'border-b border-zinc-100 dark:border-zinc-800' : ''
                }`}
              >
                <span className="font-mono font-bold text-orange-600 dark:text-orange-400 shrink-0">{item.key}</span>
                <span className="text-zinc-500 dark:text-zinc-400">{item.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Third-Party */}
        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              3. {t('cookie.section3_title')}
            </h2>
          </div>
          <p className="text-sm">{t('cookie.section3_desc')}</p>
        </section>

        {/* Section 4: Clear Storage */}
        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 flex items-center justify-center shrink-0">
              <Cookie className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              4. {t('cookie.section4_title')}
            </h2>
          </div>
          <p className="text-sm">{t('cookie.section4_desc')}</p>
          <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-xs font-mono text-zinc-700 dark:text-zinc-300">
            DevTools → Application → Local Storage → hakatools.net → Clear
          </div>
        </section>

        {/* Section 5: AdSense */}
        <section className="p-6 rounded-2xl border border-amber-200/60 dark:border-amber-800/60 bg-amber-50/50 dark:bg-amber-950/20 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              5. {t('cookie.section5_title')}
            </h2>
          </div>
          <p className="text-sm">{t('cookie.section5_desc')}</p>
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline"
          >
            google.com/settings/ads →
          </a>
        </section>

        {/* Contact */}
        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">{t('cookie.contact_title')}</h2>
          </div>
          <p className="text-sm">{t('cookie.contact_desc')}</p>
          <a
            href="mailto:privacy@hakatools.net"
            className="inline-flex items-center gap-1 text-sm font-semibold text-orange-600 dark:text-orange-400 hover:underline"
          >
            privacy@hakatools.net
          </a>
        </section>
      </div>
    </div>
  );
}
