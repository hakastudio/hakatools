'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, ArrowRight } from 'lucide-react';
import { ToolItem } from '@/lib/types';
import { DynamicIcon } from './DynamicIcon';
import { useLanguage } from '@/lib/i18n';

interface ToolCardProps {
  tool: ToolItem;
  featured?: boolean;
}

export function ToolCard({ tool, featured = false }: ToolCardProps) {
  const { lang } = useLanguage();
  const [isFavorite, setIsFavorite] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const favorites = JSON.parse(localStorage.getItem('hakatools_favorites') || '[]');
      setIsFavorite(favorites.includes(tool.id));
    } catch {
      // ignore
    }
  }, [tool.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const favorites: string[] = JSON.parse(localStorage.getItem('hakatools_favorites') || '[]');
      let updated: string[];
      if (favorites.includes(tool.id)) {
        updated = favorites.filter((id) => id !== tool.id);
        setIsFavorite(false);
      } else {
        updated = [...favorites, tool.id];
        setIsFavorite(true);
      }
      localStorage.setItem('hakatools_favorites', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden ${
        featured
          ? 'bg-white dark:bg-[#0f1623] border-orange-500/30 dark:border-orange-500/30 shadow-xs hover:border-orange-500 hover:shadow-md hover:shadow-orange-500/5'
          : 'bg-white dark:bg-[#0f1623] border-zinc-200/90 dark:border-zinc-800 hover:border-orange-500/50 dark:hover:border-orange-500/40 hover:shadow-sm'
      }`}
    >
      <div className="p-5 sm:p-6">
        {/* Top Badges & Actions */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-200 group-hover:bg-orange-500/10 group-hover:text-orange-600 dark:group-hover:text-orange-400 flex items-center justify-center transition-colors">
              <DynamicIcon name={tool.icon} className="w-5 h-5" />
            </div>
            {tool.badge && (
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                  tool.badge === 'Populer'
                    ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border border-orange-200/80 dark:border-orange-800/80'
                    : tool.badge === 'Pro'
                    ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/80'
                    : 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/80'
                }`}
              >
                {lang === 'en'
                  ? tool.badge === 'Populer'
                    ? 'POPULAR'
                    : tool.badge === 'Baru'
                    ? 'NEW'
                    : tool.badge
                  : tool.badge}
              </span>
            )}
          </div>

          <button
            onClick={toggleFavorite}
            type="button"
            aria-label={mounted && isFavorite ? (lang === 'en' ? 'Remove from favorites' : 'Hapus dari favorit') : (lang === 'en' ? 'Add to favorites' : 'Tambahkan ke favorit')}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <Star
              className={`w-4 h-4 ${
                mounted && isFavorite ? 'fill-amber-400 text-amber-400' : 'text-zinc-400'
              }`}
            />
          </button>
        </div>

        {/* Title & Description */}
        <Link href={`/tools/${tool.slug}`} className="block focus:outline-none">
          <h3 className="font-bold text-base sm:text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors tracking-tight">
            {lang === 'en' ? tool.englishName : tool.name}
          </h3>
          {lang === 'id' ? (
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mb-2 font-mono">
              {tool.englishName}
            </p>
          ) : (
            <div className="h-1 mb-1" />
          )}
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {lang === 'en' ? (tool.englishDescription || tool.description) : tool.description}
          </p>
        </Link>
      </div>

      {/* Footer Link */}
      <div className="px-5 sm:px-6 py-3 bg-zinc-50/70 dark:bg-zinc-900/40 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
        <span className="capitalize text-[11px] tracking-wide text-zinc-500 dark:text-zinc-400">
          {lang === 'en'
            ? tool.category === 'text'
              ? 'Text'
              : tool.category === 'dev'
              ? 'Dev'
              : tool.category === 'media'
              ? 'Media'
              : tool.category === 'calc'
              ? 'Calc'
              : 'Security'
            : tool.category}
        </span>
        <Link
          href={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 font-semibold group-hover:translate-x-0.5 transition-transform"
        >
          {lang === 'en' ? 'Open Tool' : 'Gunakan Tool'} <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

