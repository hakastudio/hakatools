import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ToastProvider } from '@/components/ui/Toast';
import { LanguageProvider } from '@/lib/i18n';
import { BackToTop } from '@/components/ui/BackToTop';
import { ContextMenuGuard } from '@/components/layout/ContextMenuGuard';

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
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#050507' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'HakaTools.net — Free Online Micro-Tools: JPG to PDF, QRIS Generator, Word Counter & More',
    template: '%s | HakaTools.net',
  },
  description:
    'HakaTools.net — 49+ free online micro-tools for developers, writers, and businesses. Compress PDF, PDF to JPG, Sign PDF, ATS Resume Builder, QRIS generator, JSON formatter. 100% client-side, zero server uploads.',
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
    'developer tools online',
    'free online tools',
    'online file converter',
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
      '49+ free client-side tools: Compress PDF, PDF to JPG, Sign PDF, ATS Resume Builder, QRIS generator, URL shortener, JSON formatter, and more. Zero server uploads.',
    url: 'https://hakatools.net',
    siteName: 'HakaTools.net',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'HakaTools.net — Free Online Micro-Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@hakatools',
    title: 'HakaTools.net — Free Online Micro-Tools',
    description: '49+ free micro tools: Compress PDF, PDF to JPG, Sign PDF, ATS Resume Builder, JSON — zero server uploads.',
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
    google: 'cK5mlejEd6abQo11cIDGCBFzFUKBTdFiPgz8Mkuf69o',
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
    description: '49+ free online micro-tools: Compress PDF, PDF to JPG, Sign PDF, ATS Resume Builder, QRIS generator, JSON formatter, and more. 100% client-side processing.',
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
    <html lang="en" className={`${fontSans.variable} dark`} suppressHydrationWarning>
      <head>
        {/* Initialize obsidian dark theme before paint unless explicitly set to light */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3599368269397782"
          crossOrigin="anonymous"
        />
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${fontSans.className} antialiased min-h-screen flex flex-col bg-[#fafafa] text-zinc-900 dark:bg-[#050507] dark:text-zinc-100 bg-obsidian-grid selection:bg-red-600 selection:text-white transition-colors duration-200 overflow-x-hidden`}
      >
        <LanguageProvider>
          <ToastProvider>
            <ContextMenuGuard />
            <Navbar />
            <main className="flex-1 w-full overflow-x-hidden">{children}</main>
            <Footer />
            <BackToTop />
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
