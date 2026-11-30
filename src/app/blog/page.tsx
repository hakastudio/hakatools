import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/blog-data';
import { BookOpen, Calendar, Clock, ChevronRight, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog & Panduan Produktivitas Digital — HakaTools.net',
  description:
    'Kumpulan artikel edukatif, panduan PDF, tips QRIS, optimasi performa web, dan keamanan data digital yang ditulis praktis dan mudah dipahami.',
  alternates: {
    canonical: 'https://hakatools.net/blog',
  },
  openGraph: {
    title: 'Blog & Panduan Produktivitas Digital — HakaTools.net',
    description:
      'Kumpulan artikel edukatif, panduan PDF, tips QRIS, optimasi performa web, dan keamanan data digital.',
    url: 'https://hakatools.net/blog',
    type: 'website',
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'HakaTools Blog & Guides',
    url: 'https://hakatools.net/blog',
    description: 'Panduan praktis seputar alat digital, konversi file, privasi data, dan produktivitas online.',
    publisher: {
      '@type': 'Organization',
      name: 'HakaTools.net',
      url: 'https://hakatools.net',
    },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `https://hakatools.net/blog/${post.slug}`,
      author: {
        '@type': 'Person',
        name: post.author.name,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-slate-50 dark:bg-[#090d14] text-zinc-900 dark:text-zinc-100 transition-colors">
        {/* Header Hero */}
        <div className="relative border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/40 backdrop-blur-md py-12 sm:py-16 px-4">
          <div className="max-w-5xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-6">
              <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                Beranda
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-zinc-800 dark:text-zinc-200 font-medium">Blog & Panduan</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              Artikel Edukatif & Riset Praktis
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4">
              Blog & Panduan <span className="text-orange-600 dark:text-orange-500">Produktivitas Digital</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Panduan mendalam yang ditulis oleh tim kami seputar pengolahan dokumen aman, integrasi QRIS, keamanan siber, dan optimasi alur kerja digital sehari-hari.
            </p>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          {/* Featured / Articles List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_POSTS.map((post, idx) => (
              <article
                key={post.slug}
                className={`group flex flex-col justify-between bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 hover:border-orange-500/50 dark:hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-200 ${
                  idx === 0 ? 'md:col-span-2 bg-gradient-to-br from-white to-orange-50/20 dark:from-zinc-900 dark:to-orange-950/10' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300">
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
                      className={`font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors leading-snug mb-3 ${
                        idx === 0 ? 'text-xl sm:text-2xl' : 'text-lg'
                      }`}
                    >
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between">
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
                    className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 dark:text-orange-400 group-hover:translate-x-0.5 transition-transform"
                  >
                    Baca Selengkapnya
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Banner: Privacy Guarantee */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent border border-orange-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-orange-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Coba 42+ Micro-Tools Gratis di Browser Anda
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Semua perkakas berjalan 100% di memori browser Anda tanpa perantara server luar.
                </p>
              </div>
            </div>
            <Link
              href="/tools"
              className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs transition-colors shrink-0 shadow-sm"
            >
              Jelajahi Semua Tools
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
