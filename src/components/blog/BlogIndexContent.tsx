'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { BLOG_POSTS, getLocalizedBlogPost } from '@/lib/blog-data';
import { BookOpen, Calendar, Clock, ChevronRight, ArrowRight, ShieldCheck, Search, FolderKanban } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export function BlogIndexContent() {
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const localizedPosts = useMemo(
    () => BLOG_POSTS.map((p) => getLocalizedBlogPost(p, lang)),
    [lang]
  );

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    localizedPosts.forEach((p) => {
      if (!map.has(p.categorySlug)) {
        map.set(p.categorySlug, p.category);
      }
    });
    return Array.from(map.entries()).map(([slug, label]) => ({ slug, label }));
  }, [localizedPosts]);

  const filteredPosts = useMemo(() => {
    return localizedPosts.filter((post) => {
      const matchesCat = selectedCategory === 'all' || post.categorySlug === selectedCategory;
      if (!matchesCat) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [localizedPosts, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Header Hero */}
      <div className="relative border-b border-zinc-200 dark:border-white/[0.08] bg-white/70 dark:bg-[#050507]/70 backdrop-blur-md py-12 sm:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-6">
            <Link href="/" className="hover:text-red-600 dark:hover:text-white transition-colors">
              {t('blog.home')}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-800 dark:text-zinc-200 font-medium">{t('blog.title')}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/25 mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            {t('blog.badge')}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white mb-4">
            {t('blog.title')}{' '}
            <span className="bg-gradient-to-r from-zinc-500 via-zinc-400 to-red-500 dark:from-zinc-200 dark:via-zinc-400 dark:to-red-500 bg-clip-text text-transparent">
              {t('blog.title_accent')}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            {t('blog.subtitle')}
          </p>
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, or keywords..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-[#0b0b0f] text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-2xs'
                  : 'bg-white dark:bg-[#0b0b0f] border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/25'
              }`}
            >
              All ({localizedPosts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat.slug
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-2xs'
                    : 'bg-white dark:bg-[#0b0b0f] border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-white/25'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured / Articles List */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map((post, idx) => (
              <article
                key={post.slug}
                className={`group flex flex-col justify-between bg-white dark:bg-[#0b0b0f] border border-zinc-200 dark:border-white/[0.09] rounded-2xl p-6 hover:border-red-500/45 dark:hover:border-red-500/45 transition-all duration-200 ${
                  idx === 0 && selectedCategory === 'all' && !searchQuery.trim()
                    ? 'md:col-span-2 bg-gradient-to-br from-white to-red-50/20 dark:from-[#0f0f15] dark:to-[#08080a]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/20">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-zinc-400" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-zinc-400" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2
                      className={`font-bold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors leading-snug mb-3 ${
                        idx === 0 && selectedCategory === 'all' && !searchQuery.trim()
                          ? 'text-xl sm:text-2xl'
                          : 'text-lg'
                      }`}
                    >
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between">
                  <div className="text-xs">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block">
                      {post.author.name}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {post.author.role}
                    </span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-white group-hover:translate-x-0.5 transition-transform"
                  >
                    {t('blog.read_more')}
                    <ArrowRight className="w-3.5 h-3.5 text-red-500" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#0b0b0f] space-y-3">
            <FolderKanban className="w-10 h-10 mx-auto text-zinc-400" />
            <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-200">
              No matching articles found
            </h3>
            <p className="text-xs text-zinc-500">
              Try a different keyword or reset the topic filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-5 py-2 text-xs font-bold rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Bottom Banner: Privacy Guarantee */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-red-500/10 via-zinc-900/5 to-transparent border border-red-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-red-600/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                {t('blog.cta_title')}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {t('blog.cta_desc')}
              </p>
            </div>
          </div>
          <Link
            href="/tools"
            className="px-5 py-2.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 font-bold text-xs transition-opacity shrink-0 shadow-sm"
          >
            {t('blog.cta_btn')}
          </Link>
        </div>
      </div>
    </div>
  );
}
