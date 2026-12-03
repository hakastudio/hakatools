import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { TOOLS_LIST, getToolBySlug } from '@/lib/tools-data';
import { ToolDetailContent } from '@/components/tools/ToolDetailContent';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TOOLS_LIST.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: 'Tool Not Found — HakaTools.net',
    };
  }

  const toolTitle = `${tool.englishName} — HakaTools.net`;
  const toolDesc = tool.englishDescription || tool.description;
  const ogImageUrl = `/og/tools/${tool.slug}.png`;

  return {
    title: `${tool.englishName} — Free Online Tool | HakaTools.net`,
    description: toolDesc,
    keywords: tool.keywords,
    alternates: {
      canonical: `https://hakatools.net/tools/${tool.slug}`,
    },
    openGraph: {
      title: toolTitle,
      description: toolDesc,
      type: 'website',
      url: `https://hakatools.net/tools/${tool.slug}`,
      siteName: 'HakaTools.net',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: toolTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@hakatools',
      title: toolTitle,
      description: toolDesc,
      images: [ogImageUrl],
    },
  };
}

export default async function ToolDetailPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return <ToolDetailContent tool={tool} />;
}
