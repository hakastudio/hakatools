import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Micro-Tools Catalog (49+ Free Online Utilities) — HakaTools.net',
  description:
    'Browse 49+ free browser-based PDF, image, developer, text, calculator, and security utilities with zero server uploads.',
  alternates: {
    canonical: 'https://hakatools.net/tools',
  },
  openGraph: {
    title: 'All Micro-Tools Catalog — HakaTools.net',
    description:
      'Browse 49+ free browser-based PDF, image, developer, text, calculator, and security utilities with zero server uploads.',
    url: 'https://hakatools.net/tools',
    siteName: 'HakaTools.net',
    type: 'website',
    images: [
      {
        url: '/og/tools.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'HakaTools.net — 49+ Free Micro-Tools Catalog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@hakatools',
    title: 'All Micro-Tools Catalog — HakaTools.net',
    description:
      'Browse 49+ free browser-based PDF, image, developer, text, calculator, and security utilities.',
    images: ['/og/tools.png'],
  },
};

export default function ToolsCatalogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
