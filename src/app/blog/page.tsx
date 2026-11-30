import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/blog-data';
import { BlogIndexContent } from '@/components/blog/BlogIndexContent';

export const metadata: Metadata = {
  title: 'Blog & Panduan Produktivitas Digital — HakaTools.net',
  description:
    'Kumpulan artikel edukatif, panduan PDF, tips QRIS, optimasi performa web, dan keamanan data digital yang ditulis praktis dan mudah dipahami.',
  alternates: {
    canonical: 'https://hakatools.net/blog',
  },
  openGraph: {
    title: 'Blog & Panduan Produktivitas Digital — HakaTools.net',
    description:
      'Kumpulan artikel edukatif, panduan PDF, tips QRIS, optimasi performa web, dan keamanan data digital.',
    url: 'https://hakatools.net/blog',
    type: 'website',
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'HakaTools Blog & Guides',
    url: 'https://hakatools.net/blog',
    description: 'Panduan praktis seputar alat digital, konversi file, privasi data, dan produktivitas online.',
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
