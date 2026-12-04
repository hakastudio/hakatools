'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sun,
  Moon,
  Search,
  Menu,
  X,
  ShieldCheck,
  HelpCircle,
  FolderKanban,
  ExternalLink,
  Sparkles,
  BookOpen,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { TOOLS_LIST, CATEGORIES } from '@/lib/tools-data';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useLanguage } from '@/lib/i18n';

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }

    // Ctrl+K / Cmd+K shortcut listener
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 40);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const filteredTools = searchQuery.trim()
    ? TOOLS_LIST.filter(
        (tool) =>
          tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 7)
    : TOOLS_LIST.filter((tool) => tool.badge === 'Popular' || tool.badge === 'New').slice(0, 6);

  const navItems = [
    { href: '/', label: 'Home', active: pathname === '/' },
    { href: '/tools', label: 'Tools Catalog', active: pathname.startsWith('/tools') },
    { href: '/blog', label: 'Blog', active: pathname.startsWith('/blog') },
    { href: '/about', label: 'About', active: pathname === '/about' },
    { href: '/faq', label: 'FAQ', active: pathname === '/faq' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/85 dark:bg-[#050507]/85 border-b border-zinc-200/80 dark:border-white/[0.08] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Geometric Emblem + Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 transition-transform group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                d="M18 3L20.5 13L30 7.5L23.5 16L33 18L23.5 20L30 28.5L20.5 23L18 33L15.5 23L6 28.5L12.5 20L3 18L12.5 16L6 7.5L15.5 13L18 3Z"
                className="fill-zinc-950 dark:fill-white"
              />
              <circle cx="18" cy="18" r="4" className="fill-red-600" />
            </svg>
            <div className="leading-none">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white block">
                HakaTools
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                CLIENT-SIDE SUITE
              </span>
            </div>
          </Link>

          {/* Center Floating Pill Nav Rail (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.09]"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-full text-xs transition-all ${
                  item.active
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-semibold shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Pills */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(true);
                setTimeout(() => searchInputRef.current?.focus(), 40);
              }}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-zinc-100/80 dark:bg-white/[0.04] hover:border-zinc-300 dark:hover:border-white/25 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-zinc-400" />
              <span>Search Tools</span>
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-white/10 text-zinc-500 dark:text-zinc-400 font-mono">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/tools"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 text-xs font-bold transition-opacity shadow-sm"
            >
              <span>All Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle Light/Dark Mode"
              className="p-2 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-zinc-100/80 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
            >
              {mounted && isDark ? (
                <Sun className="w-4 h-4 text-zinc-200" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-800" />
              )}
            </button>

            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={() => {
                setIsSearchOpen(true);
                setTimeout(() => searchInputRef.current?.focus(), 40);
              }}
              aria-label="Search Tools"
              className="sm:hidden p-2 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-zinc-100/80 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-200"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="lg:hidden p-2 rounded-full border border-zinc-200 dark:border-white/[0.12] bg-zinc-100/80 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-200 transition-colors"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-[#050507]/95 backdrop-blur-xl px-4 pt-4 pb-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2 px-1">
                {t('nav.shortcuts')}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/tools?category=${cat.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.04] hover:border-red-500/40 border border-zinc-200/80 dark:border-white/[0.08] text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors"
                  >
                    <DynamicIcon name={cat.icon} className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span className="truncate">{t('cat.' + cat.id)}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-100 dark:border-white/10 grid grid-cols-2 gap-2 text-xs font-medium">
              <Link
                href="/tools"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-zinc-50 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-100 border border-zinc-200/60 dark:border-white/[0.08]"
              >
                <FolderKanban className="w-4 h-4 text-red-500 shrink-0" />
                <span>{t('nav.tools')}</span>
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-zinc-50 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-100 border border-zinc-200/60 dark:border-white/[0.08]"
              >
                <BookOpen className="w-4 h-4 text-red-500 shrink-0" />
                <span>{t('nav.blog')}</span>
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-zinc-50 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-100 border border-zinc-200/60 dark:border-white/[0.08]"
              >
                <Sparkles className="w-4 h-4 text-red-500 shrink-0" />
                <span>{t('nav.about')}</span>
              </Link>
              <Link
                href="/faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-zinc-50 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-100 border border-zinc-200/60 dark:border-white/[0.08]"
              >
                <HelpCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{t('nav.faq')}</span>
              </Link>
              <Link
                href="/privacy"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-zinc-50 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-100 border border-zinc-200/60 dark:border-white/[0.08]"
              >
                <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
                <span>{t('nav.privacy')}</span>
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-zinc-50 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-100 border border-zinc-200/60 dark:border-white/[0.08]"
              >
                <ExternalLink className="w-4 h-4 text-red-500 shrink-0" />
                <span>{t('nav.contact')}</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Command Search Palette Modal (Ctrl+K) */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0c0c10] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-white/10">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder={t('nav.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm text-zinc-950 dark:text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="text-[11px] px-2 py-0.5 rounded-md border border-zinc-200 dark:border-white/15 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="p-2 max-h-80 overflow-y-auto divide-y divide-zinc-100 dark:divide-white/[0.05]">
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                {searchQuery.trim() ? t('nav.search_results') : 'Quick Access Tools'}
              </div>
              {filteredTools.length > 0 ? (
                filteredTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${tool.slug}`}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
                        <Zap className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                          {tool.englishName || tool.name}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                          {tool.englishDescription || tool.description}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white shrink-0" />
                  </Link>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-zinc-500">
                  No matching tools found for &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
