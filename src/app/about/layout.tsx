import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About HakaTools.net — Privacy-First Online Micro-Tools',
  description:
    'Learn about HakaTools.net, our zero-upload client-side architecture, mission, and commitment to fast free browser tools.',
  alternates: { canonical: 'https://hakatools.net/about' },
  openGraph: {
    title: 'About HakaTools.net — Privacy-First Online Micro-Tools',
    description:
      'Learn about HakaTools.net, our zero-upload client-side architecture, mission, and commitment to fast free browser tools.',
    url: 'https://hakatools.net/about',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'About HakaTools.net' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About HakaTools.net — Privacy-First Online Micro-Tools',
    description: 'Learn about HakaTools.net and our zero-upload client-side architecture.',
    images: ['/og-image.png'],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
