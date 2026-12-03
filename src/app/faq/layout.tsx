import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ & Help Center — HakaTools.net',
  description:
    'Frequently asked questions about HakaTools.net client-side privacy, offline PDF conversions, QRIS codes, and free usage limits.',
  alternates: { canonical: 'https://hakatools.net/faq' },
  openGraph: {
    title: 'FAQ & Help Center — HakaTools.net',
    description:
      'Frequently asked questions about HakaTools.net client-side privacy, offline PDF conversions, and free tools.',
    url: 'https://hakatools.net/faq',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'HakaTools.net FAQ' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ & Help Center — HakaTools.net',
    description: 'Frequently asked questions about HakaTools.net.',
    images: ['/og-image.png'],
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
