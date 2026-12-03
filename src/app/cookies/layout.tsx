import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie & Local Storage Policy — HakaTools.net',
  description: 'How HakaTools.net uses strictly local browser storage without invasive tracking cookies.',
  alternates: { canonical: 'https://hakatools.net/cookies' },
  openGraph: {
    title: 'Cookie & Local Storage Policy — HakaTools.net',
    description: 'How HakaTools.net uses strictly local browser storage without invasive tracking cookies.',
    url: 'https://hakatools.net/cookies',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'HakaTools.net Cookie Policy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cookie & Local Storage Policy — HakaTools.net',
    description: 'How HakaTools.net uses browser storage.',
    images: ['/og-image.png'],
  },
};

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
