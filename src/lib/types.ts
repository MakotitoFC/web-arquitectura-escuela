export type GalleryCategory = string;

export type NewsCategory = string;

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
