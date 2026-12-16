CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Roles y permisos (un usuario tiene un rol; un rol tiene muchos permisos)
CREATE TABLE IF NOT EXISTS roles (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL UNIQUE,
  description text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS permissions (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code        text NOT NULL UNIQUE,
  description text NOT NULL
);

CREATE TABLE IF NOT EXISTS role_permissions (
  role_id       uuid NOT NULL REFERENCES roles (id) ON DELETE CASCADE,
  permission_id uuid NOT NULL REFERENCES permissions (id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);

INSERT INTO permissions (code, description) VALUES
  ('admin.access', 'Entrar al panel administrativo'),
  ('news.create', 'Crear noticias'),
  ('news.update', 'Editar noticias'),
  ('news.delete', 'Eliminar noticias'),
  ('gallery.create', 'Crear galerías'),
  ('gallery.update', 'Editar galerías'),
  ('gallery.delete', 'Eliminar galerías'),
  ('categories.create', 'Crear categorías'),
  ('users.manage', 'Gestionar usuarios, roles y permisos'),
  ('settings.manage', 'Cambiar la configuración y gestionar categorías')
ON CONFLICT DO NOTHING;

INSERT INTO roles (name, description) VALUES
  ('admin', 'Administrador'),
  ('editor', 'Editor de contenido')
ON CONFLICT DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p
WHERE r.name = 'admin'
   OR (r.name = 'editor' AND p.code NOT IN ('users.manage', 'news.delete', 'gallery.delete'))
ON CONFLICT DO NOTHING;

-- Usuarios del panel administrativo
CREATE TABLE IF NOT EXISTS users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email         text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  role_id       uuid NOT NULL REFERENCES roles (id) ON DELETE RESTRICT,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Neon no incluye almacenamiento de archivos: las imágenes viven aquí
-- y se sirven desde /api/images/<path>.
CREATE TABLE IF NOT EXISTS images (
  path         text PRIMARY KEY,
  content_type text NOT NULL,
  data         bytea NOT NULL,
  thumb_data   bytea,
  created_at   timestamptz NOT NULL DEFAULT now()
);

-- Categorías administrables (kind = 'news' | 'gallery')
CREATE TABLE IF NOT EXISTS categories (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind       text NOT NULL CHECK (kind IN ('news', 'gallery')),
  name       text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (kind, name)
);

CREATE TABLE IF NOT EXISTS news (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id       uuid NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
  title             text NOT NULL,
  short_description text NOT NULL,
  publication_date  date NOT NULL,
  author            text NOT NULL,
  content           text NOT NULL,
  image_path        text REFERENCES images (path) ON DELETE RESTRICT, -- opcional según la configuración
  created_by        uuid REFERENCES users (id) ON DELETE SET NULL,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS news_publication_date_idx ON news (publication_date DESC);
CREATE INDEX IF NOT EXISTS news_category_idx ON news (category_id);

CREATE TABLE IF NOT EXISTS galleries (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id       uuid NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
  title             text NOT NULL,
  short_description text NOT NULL,
  created_by        uuid REFERENCES users (id) ON DELETE SET NULL,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS galleries_created_at_idx ON galleries (created_at DESC);
CREATE INDEX IF NOT EXISTS galleries_category_idx ON galleries (category_id);

-- Hasta 10 imágenes por galería; la posición 1 es la portada.
CREATE TABLE IF NOT EXISTS gallery_images (
  gallery_id uuid NOT NULL REFERENCES galleries (id) ON DELETE CASCADE,
  position   smallint NOT NULL CHECK (position BETWEEN 1 AND 10),
  image_path text NOT NULL REFERENCES images (path) ON DELETE RESTRICT,
  PRIMARY KEY (gallery_id, position)
);

INSERT INTO categories (kind, name) VALUES
  ('news', 'Anuncios Oficiales'), ('news', 'Eventos'), ('news', 'Premios'),
  ('gallery', 'Investigaciones'), ('gallery', 'Seminarios'), ('gallery', 'Trabajos Académicos')
ON CONFLICT DO NOTHING;

-- Configuración simple (clave/valor)
CREATE TABLE IF NOT EXISTS settings (
  key        text PRIMARY KEY,
  value      jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO settings (key, value) VALUES
  ('news.image_required', 'true'),
  ('gallery.image_required', 'true')
ON CONFLICT DO NOTHING
