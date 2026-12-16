// Consultas compartidas: unen las tablas relacionadas y devuelven la misma
// forma que usa la interfaz (categoría como nombre, imágenes como rutas).

export const NEWS_SELECT = `
  SELECT n.id, c.name AS category, n.title, n.short_description,
         to_char(n.publication_date, 'YYYY-MM-DD') AS publication_date,
         n.author, n.content, n.image_path, n.created_at, n.updated_at
  FROM news n
  JOIN categories c ON c.id = n.category_id`;

export const GALLERY_SELECT = `
  SELECT g.id, c.name AS category, g.title, g.short_description,
         (SELECT coalesce(json_agg(gi.image_path ORDER BY gi.position), '[]'::json)
          FROM gallery_images gi WHERE gi.gallery_id = g.id) AS image_paths,
         g.created_at, g.updated_at
  FROM galleries g
  JOIN categories c ON c.id = g.category_id`;
