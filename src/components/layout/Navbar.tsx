'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Wrench,
  Sun,
  Moon,
  Search,
  Menu,
  X,
  ShieldCheck,
  HelpCircle,
  FolderKanban,
  Star,
  ExternalLink,
  Command,
  Sparkles,
  Globe,
  BookOpen,
} from 'lucide-react';
import { TOOLS_LIST, CATEGORIES } from '@/lib/tools-data';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { useLanguage } from '@/lib/i18n';

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }

    // Ctrl+K / Cmd+K shortcut listener
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchOpen(true);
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
        (t) =>
          t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 6)
    : [];

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-[#090d14]/90 border-b border-zinc-200/80 dark:border-zinc-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="HAKATOOLS"
              className="h-6 sm:h-7 w-auto object-contain dark:invert transition-transform group-hover:scale-[1.02]"
            />
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
              .net
            </span>
          </Link>

          {/* Quick Search Bar (Desktop) */}
          <div className="hidden md:flex relative flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder={t('nav.search_placeholder')}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="w-full pl-9 pr-14 py-2 text-xs bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-zinc-400"
              />
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-0.5 text-[10px] text-zinc-400 bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-700 font-mono">
                <span>⌘</span>K
              </div>
            </div>

            {/* Instant Search Dropdown */}
            {isSearchOpen && filteredTools.length > 0 && (
              <div
                className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden z-50 p-2"
                onMouseLeave={() => setIsSearchOpen(false)}
              >
                <div className="text-[10px] font-semibold text-zinc-400 px-3 py-1 uppercase tracking-wider">
                  {t('nav.search_results')}
                </div>
                {filteredTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${tool.slug}`}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition-colors group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-xs shrink-0">
                      ⚡
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate group-hover:text-orange-600 dark:group-hover:text-orange-400">
                        {lang === 'en' ? tool.englishName : tool.name}
                      </div>
                      <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                        {lang === 'en' ? (tool.englishDescription || tool.description) : tool.description}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

            {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-1 font-medium text-xs text-zinc-600 dark:text-zinc-300">
            <Link
              href="/tools"
              className={`px-3 py-2 rounded-xl transition-colors hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                pathname.startsWith('/tools') ? 'text-orange-600 dark:text-orange-400 font-semibold bg-orange-50/50 dark:bg-orange-950/30' : ''
              }`}
            >
              {t('nav.tools')}
            </Link>
            <Link
              href="/blog"
              className={`px-3 py-2 rounded-xl transition-colors hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                pathname.startsWith('/blog') ? 'text-orange-600 dark:text-orange-400 font-semibold bg-orange-50/50 dark:bg-orange-950/30' : ''
              }`}
            >
              {t('nav.blog')}
            </Link>
            <Link
              href="/about"
              className={`px-3 py-2 rounded-xl transition-colors hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                pathname === '/about' ? 'text-orange-600 dark:text-orange-400 font-semibold bg-orange-50/50 dark:bg-orange-950/30' : ''
              }`}
            >
              {t('nav.about')}
            </Link>
            <Link
              href="/faq"
              className={`px-3 py-2 rounded-xl transition-colors hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                pathname === '/faq' ? 'text-orange-600 dark:text-orange-400 font-semibold bg-orange-50/50 dark:bg-orange-950/30' : ''
              }`}
            >
              {t('nav.faq')}
            </Link>
            <Link
              href="/privacy"
              className={`px-3 py-2 rounded-xl transition-colors hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                pathname === '/privacy' ? 'text-orange-600 dark:text-orange-400 font-semibold bg-orange-50/50 dark:bg-orange-950/30' : ''
              }`}
            >
              {t('nav.privacy')}
            </Link>
            <Link
              href="/contact"
              className={`px-3 py-2 rounded-xl transition-colors hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                pathname === '/contact' ? 'text-orange-600 dark:text-orange-400 font-semibold bg-orange-50/50 dark:bg-orange-950/30' : ''
              }`}
            >
              {t('nav.contact')}
            </Link>
          </nav>

          {/* Action Buttons: Language Switcher, Dark Mode & Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              aria-label="Ganti Bahasa / Switch Language"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-orange-500/40 text-xs font-semibold shadow-xs transition-colors"
              title={lang === 'id' ? 'Switch to English' : 'Ubah ke Bahasa Indonesia'}
            >
              <Globe className="w-3.5 h-3.5 text-orange-500" />
              <span>{lang === 'id' ? 'EN' : 'ID'}</span>
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle Mode Gelap/Terang"
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shadow-xs"
            >
              {mounted && isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-orange-600" />
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#090d14]/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-4 max-h-[85vh] overflow-y-auto">
            {/* Mobile Search */}
            <div className="relative w-full">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t('nav.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>

            {searchQuery && filteredTools.length > 0 && (
              <div className="space-y-1 bg-zinc-50 dark:bg-zinc-900/60 p-2 rounded-xl border border-zinc-200 dark:border-zinc-800">
                {filteredTools.map((t) => (
                  <Link
                    key={t.id}
                    href={`/tools/${t.slug}`}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center min-h-[40px] text-xs py-2 px-3 rounded-lg font-medium text-zinc-800 dark:text-zinc-200 hover:text-orange-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    {t.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Quick Categories Navigation on Mobile */}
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
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 hover:bg-orange-500/10 hover:text-orange-600 dark:hover:text-orange-400 border border-zinc-200/80 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-colors"
                  >
                    <DynamicIcon name={cat.icon} className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                    <span className="truncate">{t('cat.' + cat.id)}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Language Switcher Bar */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
                <Globe className="w-4 h-4 text-orange-500" />
                {t('nav.lang_label')}
              </span>
              <div className="flex items-center gap-1 bg-zinc-200/70 dark:bg-zinc-800 p-0.5 rounded-lg text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    lang === 'id' ? 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-2xs' : 'text-zinc-500'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    lang === 'en' ? 'bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 shadow-2xs' : 'text-zinc-500'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            {/* General Navigation Links */}
            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-2 gap-2 text-xs font-medium">
              <Link
                href="/tools"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
              >
                <FolderKanban className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{t('nav.tools')}</span>
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors font-medium text-orange-600 dark:text-orange-400"
              >
                <BookOpen className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{t('nav.blog')}</span>
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{t('nav.about')}</span>
              </Link>
              <Link
                href="/faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-teal-500 shrink-0" />
                <span>{t('nav.faq')}</span>
              </Link>
              <Link
                href="/privacy"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{t('nav.privacy')}</span>
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>{t('nav.contact')}</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

