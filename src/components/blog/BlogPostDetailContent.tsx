'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BlogPost, getLocalizedBlogPost } from '@/lib/blog-data';
import { useLanguage } from '@/lib/i18n';
import {
  Calendar,
  Clock,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Wrench,
  Tag,
} from 'lucide-react';

interface BlogPostDetailContentProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

export function BlogPostDetailContent({
  post,
  relatedPosts,
}: BlogPostDetailContentProps) {
  const { lang, t } = useLanguage();
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const localizedPost = getLocalizedBlogPost(post, lang);
  const localizedRelated = relatedPosts.map((p) => getLocalizedBlogPost(p, lang));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d14] text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Sticky Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none">
        <div
          className="h-full bg-orange-600 transition-[width] duration-75"
          style={{ width: `${readProgress}%` }}
        />
      </div>
      {/* Article Header & Breadcrumbs */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/40 backdrop-blur-md py-8 sm:py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          <nav className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-6">
            <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
              {t('blog.home')}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/blog" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
              {t('blog.title')}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-zinc-800 dark:text-zinc-200 font-medium truncate max-w-xs sm:max-w-md">
              {localizedPost.title}
            </span>
          </nav>

          {/* Category & Metadata */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300 border border-orange-200 dark:border-orange-900/40">
              {localizedPost.category}
            </span>
            <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                {localizedPost.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                {localizedPost.readTime}
              </span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight mb-6">
            {localizedPost.title}
          </h1>

          {/* Author bar */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                HT
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {localizedPost.author.name}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {localizedPost.author.role}
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-400 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t('blog.all_articles')}
            </Link>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main content col */}
          <main className="lg:col-span-8">
            {/* Lead paragraph */}
            <div className="text-base sm:text-lg font-medium leading-relaxed text-zinc-700 dark:text-zinc-300 p-5 rounded-2xl bg-orange-50/60 dark:bg-orange-950/20 border-l-4 border-orange-500 mb-8">
              {localizedPost.content.lead}
            </div>

            {/* Body Sections */}
            <div className="space-y-8">
              {localizedPost.content.sections.map((section, sIdx) => (
                <section key={sIdx} className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight pt-2">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      {p}
                    </p>
                  ))}

                  {/* Bullet list if any */}
                  {section.list && section.list.length > 0 && (
                    <ul className="space-y-2.5 my-4 bg-zinc-50 dark:bg-zinc-900/50 p-5 rounded-xl border border-zinc-200 dark:border-zinc-800">
                      {section.list.map((item, lIdx) => (
                        <li
                          key={lIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-normal"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Callout box if any */}
                  {section.callout && (
                    <div
                      className={`p-4 sm:p-5 rounded-xl border flex items-start gap-3 my-4 ${
                        section.callout.type === 'tip'
                          ? 'bg-emerald-50/70 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900/40 text-emerald-900 dark:text-emerald-200'
                          : section.callout.type === 'warning'
                          ? 'bg-amber-50/70 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900/40 text-amber-900 dark:text-amber-200'
                          : 'bg-blue-50/70 border-blue-200 dark:bg-blue-950/20 dark:border-blue-900/40 text-blue-900 dark:text-blue-200'
                      }`}
                    >
                      {section.callout.type === 'tip' ? (
                        <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : section.callout.type === 'warning' ? (
                        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="text-xs sm:text-sm font-bold mb-1">
                          {section.callout.title}
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                          {section.callout.text}
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Tags Section */}
            <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 mr-2">
                <Tag className="w-3.5 h-3.5" />
                {t('blog.related_topics')}
              </span>
              {localizedPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </main>

          {/* Sidebar Col */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Related Tool Card Widget */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent border border-orange-500/20 sticky top-24">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-2">
                <Wrench className="w-4 h-4" />
                {t('blog.related_tool')}
              </div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                {localizedPost.relatedTool.name}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed">
                {localizedPost.relatedTool.description}
              </p>
              <Link
                href={`/tools/${localizedPost.relatedTool.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs transition-colors shadow-sm"
              >
                {t('blog.open_tool')}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="mt-4 pt-4 border-t border-orange-500/15 text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                {t('blog.client_safe')}
              </div>
            </div>

            {/* Other Articles widget */}
            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-200 mb-4">
                {t('blog.other_articles')}
              </h4>
              <div className="space-y-4">
                {localizedRelated.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="group block space-y-1"
                  >
                    <div className="text-xs text-orange-600 dark:text-orange-400 font-semibold">
                      {r.category}
                    </div>
                    <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-2">
                      {r.title}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {r.readTime}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
