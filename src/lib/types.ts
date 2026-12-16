export type GalleryCategory = string;

export type NewsCategory = string;

export type Gallery = {
  id: string;
  category: GalleryCategory;
  title: string;
  short_description: string;
  /** Rutas ordenadas; la primera es la portada (máx. 10). */
  image_paths: string[];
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
  /** Puede ser null si la configuración no exige imagen. */
  image_path: string | null;
  created_at: string;
  updated_at: string;
};
