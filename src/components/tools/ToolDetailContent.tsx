'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  HelpCircle,
  BookOpen,
  Lock,
  ChevronRight,
  Star,
  Share2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ToolItem } from '@/lib/types';
import { TOOLS_LIST } from '@/lib/tools-data';
import { ToolRenderer } from '@/components/tools/ToolRenderer';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { ToolCard } from '@/components/ui/ToolCard';
import { useLanguage } from '@/lib/i18n';
import { useToast } from '@/components/ui/Toast';
import {
  getLocalizedToolFeatures,
  getLocalizedToolHowToUse,
  getLocalizedToolFaqs,
} from '@/lib/tool-translations';

interface ToolDetailContentProps {
  tool: ToolItem;
}

export function ToolDetailContent({ tool }: ToolDetailContentProps) {
  const { lang, t } = useLanguage();
  const { showToast } = useToast();
  const [isFavorite, setIsFavorite] = useState(false);

  const features = getLocalizedToolFeatures(tool.id, tool.features, lang);
  const howToUse = getLocalizedToolHowToUse(tool.id, tool.howToUse, lang);
  const faqs = getLocalizedToolFaqs(tool.id, tool.faqs, lang);

  useEffect(() => {
    try {
      const favorites: string[] = JSON.parse(localStorage.getItem('hakatools_favorites') || '[]');
      setIsFavorite(favorites.includes(tool.id));

      const recent: string[] = JSON.parse(localStorage.getItem('hakatools_recent') || '[]');
      const nextRecent = [tool.id, ...recent.filter((id) => id !== tool.id)].slice(0, 8);
      localStorage.setItem('hakatools_recent', JSON.stringify(nextRecent));
    } catch {
      // ignore storage failures
    }
  }, [tool.id]);

  const toggleFavorite = () => {
    try {
      const favorites: string[] = JSON.parse(localStorage.getItem('hakatools_favorites') || '[]');
      const updated = favorites.includes(tool.id)
        ? favorites.filter((id) => id !== tool.id)
        : [...favorites, tool.id];
      localStorage.setItem('hakatools_favorites', JSON.stringify(updated));
      const nowFav = updated.includes(tool.id);
      setIsFavorite(nowFav);
      showToast(nowFav ? 'Added to favorites!' : 'Removed from favorites');
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://hakatools.net/tools/${tool.slug}`;
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: tool.englishName || tool.name,
          text: tool.englishDescription || tool.description,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // fallback to clipboard
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Tool link copied to clipboard!');
    } catch {
      showToast('Unable to copy link', 'error');
    }
  };

  const relatedTools = useMemo(() => {
    return TOOLS_LIST.filter((item) => item.category === tool.category && item.id !== tool.id).slice(0, 4);
  }, [tool.category, tool.id]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Breadcrumb & Navigation */}
      <nav className="flex items-center gap-2 text-xs text-zinc-500 font-medium overflow-x-auto whitespace-nowrap pb-1 no-scrollbar">
        <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors shrink-0">
          {t('detail.home')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
        <Link href="/tools" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors shrink-0">
          {t('detail.all_tools')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
        <Link
          href={`/tools?category=${tool.category}`}
          className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors shrink-0"
        >
          {t('cat.' + tool.category)}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
        <span className="text-zinc-800 dark:text-zinc-200 truncate">
          {tool.englishName || tool.name}
        </span>
      </nav>

      {/* Header Info */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-orange-600 dark:text-orange-400 flex items-center justify-center shadow-2xs border border-zinc-200 dark:border-zinc-700">
              <DynamicIcon name={tool.icon} className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                  {tool.englishName}
                </h1>
                {tool.badge && (
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase tracking-wider bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                    {tool.badge === 'Populer'
                      ? 'POPULAR'
                      : tool.badge === 'Baru'
                      ? 'NEW'
                      : tool.badge}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 mt-0.5 capitalize">
                {t('cat.' + tool.category)} Tool
              </p>
            </div>
          </div>

          {/* Quick Favorite & Share Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleFavorite}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                isFavorite
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                  : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-amber-400'
              }`}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{isFavorite ? 'Favorited' : 'Favorite'}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-orange-500 transition-colors flex items-center gap-1.5"
              aria-label="Share tool link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>

        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
          {tool.englishLongDescription || tool.englishDescription || tool.longDescription}
        </p>

        {/* Client-side guarantee banner */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-500/20 text-xs font-semibold">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>{t('detail.privacy_banner')}</span>
        </div>
      </div>

      {/* Interactive Tool Component Area */}
      <section className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 shadow-2xs">
        <React.Suspense fallback={<div className="p-12 text-center text-zinc-400">Loading tool...</div>}>
          <ToolRenderer slug={tool.slug} />
        </React.Suspense>
      </section>

      {/* Features & How To Use */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fitur Utama */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-orange-500" />
            {t('detail.features')}
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cara Menggunakan */}
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-orange-500" />
            {t('detail.how_to_use')}
          </h3>
          <ol className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 list-decimal list-inside">
            {howToUse.map((step, i) => (
              <li key={i} className="leading-relaxed">
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Specific Tool FAQs */}
      {faqs.length > 0 && (
        <section className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
          <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-orange-500" />
            {t('detail.faq_title')} {tool.englishName || tool.name}
          </h3>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="pt-3 first:pt-0 space-y-1">
                <h4 className="font-semibold text-sm text-zinc-800 dark:text-zinc-200">
                  {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Tools Section */}
      {relatedTools.length > 0 && (
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500" />
              Related {t('cat.' + tool.category)} Tools
            </h3>
            <Link
              href={`/tools?category=${tool.category}`}
              className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline inline-flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedTools.map((relTool) => (
              <ToolCard key={relTool.id} tool={relTool} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
