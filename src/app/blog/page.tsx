import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/blog-data';
import { BlogIndexContent } from '@/components/blog/BlogIndexContent';

export const metadata: Metadata = {
  title: 'Blog & Digital Productivity Guides — HakaTools.net',
  description:
    'Educational articles, PDF handling guides, QRIS merchant tips, web performance optimization, and practical digital privacy tutorials.',
  alternates: {
    canonical: 'https://hakatools.net/blog',
  },
  openGraph: {
    title: 'Blog & Digital Productivity Guides — HakaTools.net',
    description:
      'Educational articles, PDF handling guides, QRIS merchant tips, web performance optimization, and practical digital privacy tutorials.',
    url: 'https://hakatools.net/blog',
    siteName: 'HakaTools.net',
    type: 'website',
    images: [
      {
        url: '/og/blog.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'HakaTools.net — Blog & Digital Productivity Guides',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@hakatools',
    title: 'Blog & Digital Productivity Guides — HakaTools.net',
    description:
      'Educational articles, PDF handling guides, QRIS merchant tips, web performance optimization, and practical digital privacy tutorials.',
    images: ['/og/blog.png'],
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'HakaTools Blog & Guides',
    url: 'https://hakatools.net/blog',
    description: 'Practical guides covering digital utilities, file conversions, data privacy, and online productivity.',
    publisher: {
      '@type': 'Organization',
      name: 'HakaTools.net',
      url: 'https://hakatools.net',
    },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `https://hakatools.net/blog/${post.slug}`,
      author: {
        '@type': 'Person',
        name: post.author.name,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogIndexContent />
    </>
  );
}
