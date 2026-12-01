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

  return {
    title: `${tool.englishName} — Free Online Tool | HakaTools.net`,
    description: tool.englishDescription || tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: `${tool.englishName} — HakaTools.net`,
      description: tool.description,
      type: 'website',
      url: `https://hakatools.net/tools/${tool.slug}`,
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
