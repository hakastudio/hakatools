import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ToastProvider } from '@/components/ui/Toast';
import { LanguageProvider } from '@/lib/i18n';
import { BackToTop } from '@/components/ui/BackToTop';

const fontSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#090d14' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'HakaTools.net — Free Online Micro-Tools: JPG to PDF, QRIS Generator, Word Counter & More',
    template: '%s | HakaTools.net',
  },
  description:
    'HakaTools.net — 34+ free online micro-tools for developers, writers, and businesses. JPG to PDF, Word to PDF, QRIS generator, URL shortener, JSON formatter, QR code, password generator. 100% client-side, zero server uploads.',
  keywords: [
    'hakatools',
    'hakatools.net',
    'micro tools online',
    'jpg to pdf',
    'image to pdf',
    'word to pdf',
    'qris generator',
    'url shortener',
    'word counter',
    'json formatter',
    'qr code generator',
    'image compressor',
    'password generator',
    'hash generator',
    'base64 encoder',
    'jwt decoder',
    'tools indonesia',
    'free online tools',
    'tools converter online',
  ],
  authors: [{ name: 'HakaTools Engineering Team', url: 'https://hakatools.net/about' }],
  creator: 'HakaTools.net',
  publisher: 'HakaTools.net',
  metadataBase: new URL('https://hakatools.net'),
  alternates: {
    canonical: 'https://hakatools.net',
  },
  openGraph: {
    title: 'HakaTools.net — Free Online Micro-Tools Suite',
    description:
      '34+ free client-side tools: JPG/Word to PDF, QRIS generator, URL shortener, JSON formatter, QR code, image compressor, and more. Zero server uploads.',
    url: 'https://hakatools.net',
    siteName: 'HakaTools.net',
    locale: 'id_ID',
    alternateLocale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HakaTools.net — Free Online Micro-Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@hakatools',
    title: 'HakaTools.net — Free Online Micro-Tools',
    description: '34+ free micro tools: JPG to PDF, QRIS, URL Shortener, JSON, QR Code — zero server uploads.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Replace with your actual Google Search Console verification code
    google: 'REPLACE_WITH_GOOGLE_SITE_VERIFICATION',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/favicon.svg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'HakaTools.net',
    url: 'https://hakatools.net',
    description: '34+ free online micro-tools: JPG to PDF, Word to PDF, QRIS generator, URL shortener, QR code, JSON formatter, and more. 100% client-side processing.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://hakatools.net/tools?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    publisher: {
      '@type': 'Organization',
      name: 'HakaTools.net',
      url: 'https://hakatools.net',
      logo: {
        '@type': 'ImageObject',
        url: 'https://hakatools.net/logo.png',
      },
    },
  };

  return (
    <html lang="id" className={fontSans.variable} suppressHydrationWarning>
      <head>
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${fontSans.className} antialiased min-h-screen flex flex-col bg-slate-50 text-zinc-900 dark:bg-[#090d14] dark:text-zinc-100 selection:bg-orange-500 selection:text-white transition-colors duration-200 overflow-x-hidden`}
      >
        <LanguageProvider>
          <ToastProvider>
            <Navbar />
            <main className="flex-1 w-full overflow-x-hidden">{children}</main>
            <Footer />
            <BackToTop />
          </ToastProvider>
        </LanguageProvider>

        {/* Google AdSense Auto Ads — Replace pub-XXXXXXXXXXXXXXXXX with your Publisher ID */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
