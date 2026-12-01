export type ToolCategory = 'text' | 'dev' | 'media' | 'calc' | 'security';

export interface CategoryInfo {
  id: ToolCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolItem {
  id: string;
  slug: string;
  name: string;
  englishName: string;
  description: string;
  englishDescription?: string;
  longDescription: string;
  englishLongDescription?: string;
  category: ToolCategory;
  icon: string;
  badge?: 'Popular' | 'New' | 'Favorite' | 'Pro' | 'Populer' | 'Baru' | 'Favorit';
  keywords: string[];
  features: string[];
  englishFeatures?: string[];
  howToUse: string[];
  englishHowToUse?: string[];
  faqs: ToolFaq[];
  englishFaqs?: ToolFaq[];
}

