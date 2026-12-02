'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Star, FolderKanban, History, ArrowRight } from 'lucide-react';
import { TOOLS_LIST, CATEGORIES } from '@/lib/tools-data';
import { ToolCard } from '@/components/ui/ToolCard';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useLanguage } from '@/lib/i18n';

const RECENT_STORAGE_KEY = 'hakatools_recent';

function ToolsCatalogContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const recents = JSON.parse(localStorage.getItem(RECENT_STORAGE_KEY) || '[]');
      if (Array.isArray(recents)) {
        setRecentIds(recents);
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync URL query params (?category=...&q=...) from Footer links or Google SearchAction
  useEffect(() => {
    const catParam = searchParams.get('category');
    const qParam = searchParams.get('q');

    if (catParam && CATEGORIES.some((c) => c.id === catParam)) {
      setSelectedCategory(catParam);
    } else if (!catParam) {
      setSelectedCategory('all');
    }

    if (qParam !== null) {
      setSearchQuery(qParam);
    }
  }, [searchParams]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    const params = new URLSearchParams(searchParams.toString());
    if (catId === 'all') {
      params.delete('category');
    } else {
      params.set('category', catId);
    }
    const qs = params.toString();
    router.replace(qs ? `/tools?${qs}` : '/tools', { scroll: false });
  };

  const recentTools = useMemo(() => {
    if (!mounted || recentIds.length === 0) return [];
    return recentIds
      .map((id) => TOOLS_LIST.find((tool) => tool.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .slice(0, 4);
  }, [recentIds, mounted]);

  const clearRecent = () => {
    setRecentIds([]);
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const filteredTools = useMemo(() => {
    let list = TOOLS_LIST;

    if (selectedCategory !== 'all') {
      list = list.filter((t) => t.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.englishName.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.toLowerCase().includes(q))
      );
    }

    if (favoritesOnly && mounted) {
      try {
        const favs: string[] = JSON.parse(localStorage.getItem('hakatools_favorites') || '[]');
        list = list.filter((t) => favs.includes(t.id));
      } catch {
        // ignore
      }
    }

    return list;
  }, [selectedCategory, searchQuery, favoritesOnly, mounted]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
          {t('tools.title')}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          {t('tools.subtitle')}
        </p>
      </div>

      {/* Recently Used Strip */}
      {recentTools.length > 0 && (
        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              <History className="w-3.5 h-3.5 text-orange-500" />
              Recently Used Tools
            </div>
            <button
              type="button"
              onClick={clearRecent}
              className="text-[11px] font-medium text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
            >
              Clear
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {recentTools.map((tool) => (
              <Link
                key={tool.id}
                href={`/tools/${tool.slug}`}
                className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-850/60 hover:border-orange-500/50 hover:bg-orange-50/40 dark:hover:bg-orange-950/20 transition-all group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                    <DynamicIcon name={tool.icon} className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate group-hover:text-orange-600 dark:group-hover:text-orange-400">
                    {tool.englishName || tool.name}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-orange-500 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xs">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('tools.search_placeholder')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
        </div>

        {/* Favorite toggle */}
        <button
          onClick={() => setFavoritesOnly(!favoritesOnly)}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
            favoritesOnly
              ? 'bg-amber-500 text-white border-amber-600 shadow-2xs'
              : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-750'
          }`}
        >
          <Star className={`w-4 h-4 ${favoritesOnly ? 'fill-white' : ''}`} />
          {favoritesOnly ? t('tools.showing_favorites') : t('tools.favorites_only')}
        </button>
      </div>

      {/* Category Tabs (Horizontal swipe on mobile, flex-wrap on desktop) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar">
        <button
          onClick={() => handleCategoryChange('all')}
          className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            selectedCategory === 'all'
              ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
              : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          {t('tools.all')} ({TOOLS_LIST.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = TOOLS_LIST.filter((t) => t.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-zinc-900 dark:bg-orange-600 text-white shadow-2xs'
                  : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <DynamicIcon name={cat.icon} className="w-3.5 h-3.5" />
              {t('cat.' + cat.id)} ({count})
            </button>
          );
        })}
      </div>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3">
          <FolderKanban className="w-10 h-10 mx-auto text-zinc-400" />
          <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">
            {t('tools.empty_title')}
          </h3>
          <p className="text-xs text-zinc-500">
            {t('tools.empty_desc')}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setFavoritesOnly(false);
              handleCategoryChange('all');
            }}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-orange-600 text-white hover:bg-orange-700 transition-colors"
          >
            {t('tools.reset_filter')}
          </button>
        </div>
      )}
    </div>
  );
}

export default function ToolsCatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-xs text-zinc-500">
          Loading tools catalog...
        </div>
      }
    >
      <ToolsCatalogContent />
    </Suspense>
  );
}
