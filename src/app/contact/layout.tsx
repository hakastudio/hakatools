import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — HakaTools.net',
  description:
    'Contact the HakaTools.net team for feature requests, bug reports, security disclosures, or partnership inquiries.',
  alternates: { canonical: 'https://hakatools.net/contact' },
  openGraph: {
    title: 'Contact Us — HakaTools.net',
    description: 'Get in touch with HakaTools.net for feedback, bug reports, or tool suggestions.',
    url: 'https://hakatools.net/contact',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'Contact HakaTools.net' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us — HakaTools.net',
    description: 'Get in touch with HakaTools.net.',
    images: ['/og-image.png'],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
