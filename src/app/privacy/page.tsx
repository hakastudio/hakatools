import React from 'react';
import type { Metadata } from 'next';
import { ShieldCheck, EyeOff, ServerOff, Database } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy — HakaTools.net',
  description:
    'Official Privacy Policy of HakaTools.net. We uphold GDPR and international personal data protection standards with a 100% Client-Side zero-retention architecture.',
  alternates: { canonical: 'https://hakatools.net/privacy' },
  openGraph: {
    title: 'Privacy Policy — HakaTools.net',
    description:
      'Official Privacy Policy of HakaTools.net with a 100% Client-Side zero-retention architecture.',
    url: 'https://hakatools.net/privacy',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'HakaTools.net Privacy Policy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy — HakaTools.net',
    description: 'Official Privacy Policy of HakaTools.net.',
    images: ['/og-image.png'],
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Banner */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
          <ShieldCheck className="w-3.5 h-3.5" />
          Global Privacy Standards &amp; GDPR Compliant
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Official Domain: <strong>hakatools.net</strong> • Last updated: December 1, 2026 • Effective Immediately
        </p>
      </div>

      {/* 3 Core Architectural Privacy Guarantees */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center">
            <ServerOff className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            Zero Server Uploads
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            All images (JPG to PDF), Word documents, PDFs, and confidential text are processed strictly inside your browser memory without ever uploading to the internet.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            Local Storage Only
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            UI preferences (dark mode or favorite tool bookmarks) are saved strictly inside your browser&apos;s local HTML5 LocalStorage on your own device.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <EyeOff className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
            No Behavioral Trackers
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            We do not deploy invasive cross-site behavioral tracking cookies or sell user browsing habits or document metadata to any third party.
          </p>
        </div>
      </div>

      {/* Full Legal Document */}
      <div className="prose dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-8">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            1. HakaTools.net Privacy Commitment
          </h2>
          <p>
            Welcome to <strong>HakaTools.net</strong> (&quot;we&quot;, &quot;our&quot;, &quot;service&quot;, or &quot;platform&quot;). We strongly believe personal privacy is a fundamental right. This Privacy Policy outlines our transparent data handling practices in alignment with the <em>General Data Protection Regulation (GDPR)</em> and global personal data protection principles.
          </p>
          <p>
            HakaTools.net is built on <strong>&quot;Privacy by Design and by Default&quot;</strong>: every utility is engineered with <em>Client-Side Computing</em> so your files, text, and sensitive tokens never pass through, get processed by, or reside on centralized servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            2. Data Classification &amp; Zero-Retention Processing
          </h2>
          <p>
            When using utilities on HakaTools.net, here is exactly how each category of data is handled:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Images &amp; Documents (JPG to PDF, Image Compressor, PDF Merger, Word to PDF):</strong> Files selected for conversion or editing are processed purely inside your browser memory using JavaScript Web APIs, WebAssembly, and HTML5 Canvas. Files are never transmitted over the network. Closing your browser tab permanently clears all processed data from memory.
            </li>
            <li>
              <strong>Text, Passwords &amp; JWT Tokens:</strong> Text inputs in our word counter, case converter, JWT decoder, or password generator run locally on your device CPU. We maintain zero copies, logs, or databases of your input strings.
            </li>
            <li>
              <strong>Standard CDN Technical Metadata:</strong> When loading webpages through your browser, our CDN and edge hosting providers (Cloudflare / Vercel) automatically handle standard HTTP routing metadata (public IP address, browser user-agent, HTTP status) strictly for content delivery and DDoS mitigation. This transient network data is never paired with personal identity profiles.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            3. Browser Local Storage &amp; Advertising Cookies
          </h2>
          <p>
            HakaTools.net uses local browser storage (<em>HTML5 LocalStorage</em>) strictly on your device to remember your interface settings:
          </p>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2 not-prose text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span className="font-mono font-bold text-orange-600 dark:text-orange-400">theme</span>
              <span className="text-slate-500">Remembers your preferred Dark or Light appearance mode.</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="font-mono font-bold text-orange-600 dark:text-orange-400">hakatools_favorites</span>
              <span className="text-slate-500">Stores the list of tool IDs you have bookmarked as favorites.</span>
            </div>
          </div>
          <p>
            HakaTools.net may display third-party advertisements via Google AdSense. Google may use cookies to serve relevant ads based on a user&apos;s prior visits to this website or other websites. Users may opt out of personalized advertising by visiting Google Ads Settings (<a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">https://www.google.com/settings/ads</a>).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            4. Your Privacy Rights
          </h2>
          <p>
            Under applicable data protection regulations, you retain complete control and the right to:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Clear or disable browser LocalStorage and cookies at any time through your browser settings.</li>
            <li>Use every utility anonymously without registering accounts or sharing email addresses, phone numbers, or personal credentials.</li>
            <li>Contact us directly with questions or requests regarding our privacy practices.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            5. Transport Security (SSL/TLS Encryption)
          </h2>
          <p>
            All communication between your browser and HakaTools.net is strictly encrypted using <strong>HTTPS (Transport Layer Security / TLS 1.3)</strong> with industry-standard SSL certificates to prevent Man-in-the-Middle (MitM) interception.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            6. Privacy Contact Information
          </h2>
          <p>
            If you have any questions, clarifications, or feedback regarding this Privacy Policy, please reach out to our compliance team at:
          </p>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 not-prose text-xs space-y-1">
            <div className="font-bold text-slate-900 dark:text-slate-100">HakaTools.net Privacy Compliance Team</div>
            <div className="text-slate-600 dark:text-slate-400">Email: <a href="mailto:privacy@hakatools.net" className="text-orange-600 hover:underline">privacy@hakatools.net</a> / <a href="mailto:support@hakatools.net" className="text-orange-600 hover:underline">support@hakatools.net</a></div>
            <div className="text-slate-600 dark:text-slate-400">Official Website: <a href="https://hakatools.net" className="text-orange-600 hover:underline">https://hakatools.net</a></div>
          </div>
        </section>
      </div>
    </div>
  );
}
