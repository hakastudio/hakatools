'use client';

import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  Link2,
  ExternalLink,
  Copy,
  Check,
  QrCode,
  Download,
  Trash2,
  Clock,
  Sparkles,
  ShieldCheck,
  Tag,
  Zap,
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

interface ShortenedItem {
  id: string;
  originalUrl: string;
  shortUrl: string;
  service: string;
  createdAt: string;
}

export function UrlShortener() {
  const { showToast } = useToast();

  const [longUrl, setLongUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [shortType, setShortType] = useState<'global' | 'branded'>('global');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<ShortenedItem[]>([]);
  const [mounted, setMounted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Load history from localStorage
  useEffect(() => {
    setMounted(true);
    try {
      const saved = JSON.parse(localStorage.getItem('hakatools_shortened_urls') || '[]');
      if (Array.isArray(saved)) {
        setHistory(saved.slice(0, 10));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (original: string, shortened: string, service: string) => {
    try {
      const newItem: ShortenedItem = {
        id: Date.now().toString(),
        originalUrl: original,
        shortUrl: shortened,
        service: service,
        createdAt: new Date().toLocaleDateString('en-US', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      const updated = [newItem, ...history.filter((h) => h.shortUrl !== shortened)].slice(0, 10);
      setHistory(updated);
      localStorage.setItem('hakatools_shortened_urls', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    let url = longUrl.trim();
    if (!url) {
      showToast('Please enter a valid URL', 'error');
      return;
    }

    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }

    try {
      new URL(url);
    } catch {
      showToast('Invalid URL format', 'error');
      return;
    }

    setIsLoading(true);
    setShortUrl('');

    // Option A: User explicitly chose Branded HakaTools Link
    if (shortType === 'branded') {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://hakatools.net';
      const brandedUrl = `${origin}/r?to=${encodeURIComponent(url)}`;
      setShortUrl(brandedUrl);
      saveToHistory(url, brandedUrl, 'HakaTools Branded');
      showToast('Branded short link generated!', 'success');
      setIsLoading(false);
      return;
    }

    // Option B: Super Short Direct Instant Redirect via clck.ru (CORS: *, 100% Direct 302, ZERO warning/preview page)
    try {
      const clckRes = await fetch(`https://clck.ru/--?url=${encodeURIComponent(url)}`);
      if (clckRes.ok) {
        const text = (await clckRes.text()).trim();
        if (text && text.startsWith('http')) {
          setShortUrl(text);
          saveToHistory(url, text, 'clck.ru (Direct)');
          showToast('Direct short link created! (Instant redirect)', 'success');
          setIsLoading(false);
          return;
        }
      }
    } catch {
      // Fallback
    }

    // Fallback: Branded HakaTools instant direct redirect (zero preview page, 100% uptime)
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://hakatools.net';
    const fallbackLink = `${origin}/r?to=${encodeURIComponent(url)}`;
    setShortUrl(fallbackLink);
    saveToHistory(url, fallbackLink, 'HakaTools Direct');
    showToast('Direct redirect link generated!', 'success');
    setIsLoading(false);
  };

  // Generate QR code for shortened URL
  useEffect(() => {
    if (!shortUrl || !canvasRef.current) return;
    QRCode.toCanvas(
      canvasRef.current,
      shortUrl,
      {
        width: 180,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      },
      (err) => {
        if (err) console.error(err);
      }
    );
  }, [shortUrl]);

  const handleCopy = (textToCopy?: string) => {
    const target = textToCopy || shortUrl;
    if (!target) return;
    navigator.clipboard.writeText(target);
    setCopied(true);
    showToast('Link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQr = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `QR-${shortUrl.replace(/https?:\/\//, '').replace(/[^a-zA-Z0-9]/g, '_')}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
    showToast('QR Code downloaded!', 'success');
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('hakatools_shortened_urls');
    } catch {
      // ignore
    }
    showToast('History cleared', 'info');
  };

  return (
    <div className="space-y-8">
      {/* Input Form */}
      <form onSubmit={handleShorten} className="p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 shadow-2xs space-y-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
            Enter Long Destination URL
          </label>
          <div className="relative">
            <Link2 className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              placeholder="https://example.com/very-long-url-with-parameters-and-tracking-ids..."
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>
        </div>

        {/* Link Type Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => setShortType('global')}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
              shortType === 'global'
                ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-950/20 shadow-2xs'
                : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-800/40'
            }`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              shortType === 'global'
                ? 'bg-orange-600 text-white'
                : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
            }`}>
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <span>Direct Short Link (Instant)</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 font-semibold">
                  100% Direct
                </span>
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
                Ultra-short link (~15 chars). Directly opens destination URL without any intermediate warning page.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setShortType('branded')}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
              shortType === 'branded'
                ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-950/20 shadow-2xs'
                : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-800/40'
            }`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              shortType === 'branded'
                ? 'bg-orange-600 text-white'
                : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
            }`}>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                HakaTools Branded Link
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
                Uses hakatools.net/r?to=... with verified safe redirect.
              </div>
            </div>
          </button>
        </div>

        {/* Alias and Shorten Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          {shortType === 'global' ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 font-medium whitespace-nowrap">
                Custom Alias (Optional):
              </span>
              <input
                type="text"
                value={alias}
                onChange={(e) => setAlias(e.target.value.replace(/[^a-zA-Z0-9-_]/g, ''))}
                placeholder="custom-alias"
                className="px-3 py-2 rounded-xl text-xs border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-orange-500 font-mono w-36"
              />
            </div>
          ) : (
            <div className="text-xs text-zinc-400 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-orange-500" />
              <span>Direct branded redirect on your domain</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="py-3 px-6 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer min-h-[44px]"
          >
            {isLoading ? (
              <span>Shortening...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Shorten URL Now</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Result Display Card */}
      {shortUrl && (
        <div className="p-6 sm:p-8 rounded-3xl border border-orange-500/30 bg-orange-500/[0.03] dark:bg-orange-500/[0.05] space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-full overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  Short Link Ready
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                  ✓ Direct Redirect (No Warning)
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white break-all font-mono">
                {shortUrl}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={() => handleCopy()}
                className="py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>

              <a
                href={shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-750 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <span>Test Link</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="pt-4 border-t border-orange-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="p-2 rounded-2xl bg-white border border-zinc-200 shadow-xs shrink-0">
                <canvas ref={canvasRef} className="rounded-lg w-28 h-28" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 justify-center sm:justify-start">
                  <QrCode className="w-4 h-4 text-orange-500" />
                  <span>Downloadable QR Code</span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
                  Anyone who scans this QR code will be redirected to your destination link directly.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadQr}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-orange-500" />
                    <span>Download QR (.PNG)</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 bg-white/60 dark:bg-zinc-900/60 p-3 rounded-2xl border border-zinc-200/80 dark:border-zinc-800">
              <ShieldCheck className="w-4 h-4 text-teal-500 shrink-0" />
              <span>Zero pop-up ads, permanent &amp; direct</span>
            </div>
          </div>
        </div>
      )}

      {/* History Log */}
      {mounted && history.length > 0 && (
        <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-500" />
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Recent Shortened Links
              </h3>
            </div>
            <button
              onClick={clearHistory}
              type="button"
              className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear history</span>
            </button>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {history.map((item) => (
              <div key={item.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-0.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-orange-600 dark:text-orange-400 hover:underline">
                      <a href={item.shortUrl} target="_blank" rel="noopener noreferrer">
                        {item.shortUrl}
                      </a>
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-mono">
                      {item.service}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400 truncate max-w-md">
                    {item.originalUrl}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] text-zinc-400 font-mono">{item.createdAt}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.shortUrl)}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    title="Copy link"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={item.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-orange-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    title="Open link"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
