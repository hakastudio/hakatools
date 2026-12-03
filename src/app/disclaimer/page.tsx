import React from 'react';
import type { Metadata } from 'next';
import { AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Disclaimer & Limitation of Liability — HakaTools.net',
  description: 'Official legal notice, limitation of liability, and tool accuracy disclaimer for HakaTools.net.',
  alternates: { canonical: 'https://hakatools.net/disclaimer' },
  openGraph: {
    title: 'Disclaimer & Limitation of Liability — HakaTools.net',
    description: 'Official legal notice, limitation of liability, and tool accuracy disclaimer for HakaTools.net.',
    url: 'https://hakatools.net/disclaimer',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'HakaTools.net Disclaimer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Disclaimer & Limitation of Liability — HakaTools.net',
    description: 'Official legal notice, limitation of liability, and tool accuracy disclaimer for HakaTools.net.',
    images: ['/og-image.png'],
  },
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
          <AlertCircle className="w-3.5 h-3.5" />
          Legal Disclaimer &amp; Limitation of Liability
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Official Disclaimer
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Official Website: <strong>hakatools.net</strong> • Last updated: December 1, 2026
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            1. No Professional Advice (Legal, Financial, or Critical Engineering)
          </h2>
          <p>
            All content, calculators, generators, and file converters provided on <strong>HakaTools.net</strong> are offered strictly for general informational purposes and practical everyday productivity. Tools on this platform (such as discount calculators, invoice generators, IP subnet calculators, or document converters) <strong>do not constitute and cannot substitute certified professional advice</strong> in law, accounting, finance, taxation, or mission-critical network architecture.
          </p>
          <p>
            Before executing legally binding contracts, submitting official financial filings, or deploying critical infrastructure, you are encouraged to cross-verify outputs and consult qualified professionals.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            2. Conversion &amp; Output Accuracy
          </h2>
          <p>
            While the HakaTools.net engineering team strives to implement reliable algorithms and recognized industry standards (such as Web Cryptography API, jsPDF, pdf-lib, and HTML5 Canvas pixel manipulation):
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We do not guarantee that file conversions (such as JPG to PDF, Word to PDF, or SVG to PNG) will preserve 100% identical visual formatting across every third-party reader or operating system.</li>
            <li>Mathematical calculations and unit conversions are provided without absolute warranty against minor floating-point rounding discrepancies.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            3. Disclaimer of Liability for Data Loss
          </h2>
          <p>
            Because all processing executes strictly inside the user&apos;s browser (client-side):
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>HakaTools.net is not liable for browser freezes, memory crashes triggered by loading oversized files exceeding local device RAM capacity, or unsaved session data loss.</li>
            <li>Users remain solely responsible for maintaining backups of original files prior to compressing, merging, resizing, or modifying data on this platform.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            4. External Third-Party Links
          </h2>
          <p>
            HakaTools.net may reference or link to external documentation, third-party URL shortener providers, or technical specifications (such as Vercel, Cloudflare, or IETF RFC standards). We hold no legal control or responsibility over the content, uptime, or privacy practices of external websites.
          </p>
        </section>
      </div>
    </div>
  );
}
