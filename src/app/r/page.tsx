'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink, ShieldCheck, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';

function RedirectContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [targetUrl, setTargetUrl] = useState<string>('');
  const [countdown, setCountdown] = useState<number>(1);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // 1. Check query param: ?to= or ?url=
    let raw = searchParams.get('to') || searchParams.get('url');

    // 2. Check hash fallback: #url=
    if (!raw && typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.substring(1);
      const match = hash.match(/url=([^&]+)/);
      if (match) {
        raw = decodeURIComponent(match[1]);
      } else if (hash.startsWith('http')) {
        raw = hash;
      }
    }

    if (!raw) {
      setError('Tautan tujuan tidak ditemukan / Destination URL not found');
      return;
    }

    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      // keep raw
    }

    if (!/^https?:\/\//i.test(decoded)) {
      decoded = 'https://' + decoded;
    }

    // Safety check: block javascript: or data: schemes
    try {
      const parsed = new URL(decoded);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        setError('Protokol URL tidak aman / Insecure URL protocol');
        return;
      }
      setTargetUrl(decoded);
      // Instant direct redirection with zero wait
      try {
        window.location.replace(decoded);
      } catch {
        // fallback to standard assign
        window.location.href = decoded;
      }
    } catch {
      setError('Format tautan tidak valid / Invalid URL format');
      return;
    }
  }, [searchParams]);

  useEffect(() => {
    if (!targetUrl) return;

    // Safety fallback in case browser delayed the immediate replace
    const timer = setTimeout(() => {
      window.location.replace(targetUrl);
    }, 400);

    return () => clearTimeout(timer);
  }, [targetUrl]);

  let hostname = '';
  try {
    if (targetUrl) {
      hostname = new URL(targetUrl).hostname;
    }
  } catch {
    // ignore
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 mx-auto flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-zinc-950 dark:text-white">Tautan Tidak Ditemukan</h1>
          <p className="text-xs text-zinc-500 leading-relaxed">{error}</p>
          <div className="pt-2">
            <Link
              href="/tools/url-shortener"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs transition-colors"
            >
              Buat Tautan Baru di HakaTools
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg text-center space-y-6">
        {/* Logo / Icon */}
        <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 mx-auto flex items-center justify-center">
          <ExternalLink className="w-7 h-7 animate-pulse" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20">
            HakaTools Redirect
          </span>
          <h1 className="text-2xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
            Mengarahkan Anda ke Tujuan...
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Redirecting to destination safely in{' '}
            <span className="font-bold text-orange-600 dark:text-orange-400">{countdown}s</span>
          </p>
        </div>

        {targetUrl && (
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-left space-y-1">
            <div className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Domain Tujuan</div>
            <div className="font-mono font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate">
              {hostname || targetUrl}
            </div>
            <div className="text-[11px] text-zinc-400 truncate">{targetUrl}</div>
          </div>
        )}

        <div className="space-y-3">
          <a
            href={targetUrl || '#'}
            rel="noopener noreferrer"
            className="w-full py-3.5 px-6 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-orange-600/20 cursor-pointer"
          >
            <span>Lanjutkan Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
            <span>Tautan aman bebas pelacak iklan pop-up</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RedirectPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
      }
    >
      <RedirectContent />
    </Suspense>
  );
}
