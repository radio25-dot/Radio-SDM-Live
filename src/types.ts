export type ArticleCategory = 'Actualités' | 'Sport' | 'Casablanca' | 'Interviews';

export type FilterCategory = 'Tous' | ArticleCategory;

export type StreamState = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  content: string[];
  pullQuote?: string;
  author: string;
  publishedAt: string;
  readTimeMinutes: number;
  imageUrl?: string;
  imageCaption?: string;
  imageAlt?: string;
  seoDescription: string;
  keywords: string[];
  featured?: boolean;
  isCustom?: boolean;
  coverTone?: 'crimson' | 'slate' | 'stone';
}

export interface RadioProgram {
  id: string;
  timeRange: string;
  startHour: number;
  endHour: number;
  title: string;
  host: string;
  category: string;
  description: string;
}
