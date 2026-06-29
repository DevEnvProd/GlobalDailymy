export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  content: string;
  summary: string;
  category: string;
  author: string;
  date: string; // ISO string format (e.g., 2026-06-28)
  coverImage: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
}
