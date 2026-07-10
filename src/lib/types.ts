export const GALLERY_CATEGORIES = [
  "Investigaciones",
  "Seminarios",
  "Trabajos Académicos",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export const NEWS_CATEGORIES = [
  "Anuncios Oficiales",
  "Eventos",
  "Premios",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export type Gallery = {
  id: string;
  category: GalleryCategory;
  title: string;
  short_description: string;
  image1_path: string;
  image2_path: string | null;
  image3_path: string | null;
  created_at: string;
  updated_at: string;
};

export type News = {
  id: string;
  category: NewsCategory;
  title: string;
  short_description: string;
  publication_date: string;
  author: string;
  content: string;
  image_path: string;
  created_at: string;
  updated_at: string;
};
