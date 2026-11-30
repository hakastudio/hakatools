'use client';

import React from 'react';
import Link from 'next/link';
import {
  Wrench,
  ShieldCheck,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { CATEGORIES } from '@/lib/tools-data';
import { useLanguage } from '@/lib/i18n';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = 2026;

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-[#090d14]/80 backdrop-blur-xs mt-20 transition-colors">
      {/* Top Banner: Privacy Highlight */}
      <div className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-zinc-900/60 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center justify-center sm:justify-start gap-1.5">
                {t('footer.privacy_guarantee')}
                <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 inline" />
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {t('footer.privacy_desc')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-orange-500 inline-block animate-pulse" />
            <span>{t('footer.active_tools')}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="HAKATOOLS"
                className="h-6 w-auto object-contain dark:invert"
              />
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                .net
              </span>
            </Link>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
              {t('footer.desc')}
            </p>
          </div>

          {/* Kategori Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-200 mb-3">
              {t('footer.category_title')}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/tools?category=${cat.id}`}
                    className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                  >
                    {t('cat.' + cat.id)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/tools"
                  className="font-semibold text-orange-600 dark:text-orange-400 hover:underline"
                >
                  {t('footer.see_all_tools')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Informasi & Legalitas */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-200 mb-3">
              {t('footer.legal_title')}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li>
                <Link href="/privacy" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  {t('footer.privacy_link')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  {t('footer.terms_link')}
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  {t('footer.cookies_link')}
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  {t('footer.disclaimer_link')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Dukungan & FAQ */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-200 mb-3">
              {t('nav.faq')} & {t('nav.contact')}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors font-medium text-orange-600 dark:text-orange-400">
                  {t('footer.blog_link')}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  {t('nav.faq')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  {t('footer.contact_link')}
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                >
                  {t('nav.tools')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>© {currentYear} HakaTools.net. {t('footer.rights')}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link href="/about" className="hover:underline">
              {t('nav.about')}
            </Link>
            <span>•</span>
            <Link href="/blog" className="hover:underline font-medium text-orange-600 dark:text-orange-400">
              {t('nav.blog')}
            </Link>
            <span>•</span>
            <Link href="/privacy" className="hover:underline">
              {t('nav.privacy')}
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:underline">
              {t('footer.terms_link')}
            </Link>
            <span>•</span>
            <Link href="/cookies" className="hover:underline">
              {t('footer.cookies_link')}
            </Link>
            <span>•</span>
            <Link href="/faq" className="hover:underline">
              {t('nav.faq')}
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:underline">
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

