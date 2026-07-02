# Estructura del Proyecto — Facultad de Arquitectura y Urbanismo UNT

> Documentación de referencia para migración a WordPress como gestor de contenido.

---

## 0. Stack Tecnológico

### 0.1 Core

| Tecnología | Versión | Rol |
|-----------|---------|-----|
| Next.js | 16.0.10 | Framework React con App Router (server components, layouts anidados) |
| React | 19.2.3 | UI library |
| TypeScript | ^5 | Tipado estático |
| Node.js | >= 18 | Entorno de ejecución |

### 0.2 Estilos

| Tecnología | Versión | Rol |
|-----------|---------|-----|
| Tailwind CSS | ^4 | Utility-first CSS (sin archivo `tailwind.config`, usa sintaxis `@theme inline` en `globals.css`) |
| @tailwindcss/postcss | ^4 | Plugin de PostCSS para Tailwind v4 |
| tw-animate-css | ^1.4.0 | Animaciones Tailwind |
| class-variance-authority | ^0.7.1 | Variantes de componentes (`cva()`) |
| tailwind-merge | ^3.4.0 | Merge inteligente de clases Tailwind |
| clsx | ^2.1.1 | Condicionales de clases |

### 0.3 UI / Componentes

| Tecnología | Versión | Rol |
|-----------|---------|-----|
| shadcn/ui (New York) | — | Biblioteca de componentes headless sobre Radix UI |
| @radix-ui/* | ^1.x | 18 paquetes headless (accordion, dialog, dropdown, tabs, etc.) |
| lucide-react | ^0.561.0 | Iconos SVG |
| embla-carousel-react | ^8.6.0 | Carrusel con drag táctil |
| sonner | ^2.0.7 | Toast notifications |
| vaul | ^1.1.2 | Drawer mobile |

### 0.4 Formularios / Datos

| Tecnología | Versión | Rol |
|-----------|---------|-----|
| react-hook-form | ^7.68.0 | Manejo de formularios |
| @hookform/resolvers | ^5.2.2 | Validación con schema |
| zod | ^4.2.0 | Schema validation |
| date-fns | ^4.1.0 | Manipulación de fechas |
| react-day-picker | ^9.12.0 | Date picker |
| recharts | ^3.6.0 | Gráficos |

### 0.5 Herramientas

| Tecnología | Versión | Rol |
|-----------|---------|-----|
| cmdk | ^1.1.1 | Command palette / autocomplete |
| input-otp | ^1.4.2 | Input OTP |
| react-resizable-panels | ^3.0.6 | Paneles redimensionables |

### 0.6 Dev / Build

| Tecnología | Versión | Rol |
|-----------|---------|-----|
| pnpm | — | Package manager (lockfile `pnpm-lock.yaml`) |
| postcss | — | Procesador CSS para Tailwind |
| next-themes | ^0.4.6 | Tema claro/oscuro (presente en deps pero no usado activamente) |

### 0.7 Tipografía (Google Fonts)

| Fuente | Peso | Uso |
|--------|------|-----|
| Manrope | 400, 500, 600, 700 | Body text, UI |
| Libre Baskerville | 700 | Headings, títulos |

---

## 1. Estructura de Carpetas y Archivos

```
arqui/
├── .next/                          # Build output (generado, ignorado)
├── docs/
│   └── estructura-proyecto.md      # ← Este archivo
├── public/                         # Assets estáticos
│   ├── arqui-banner.jpeg
│   ├── arqui-logo.svg              # Logo FAU (header)
│   ├── arqui-logo-sf.svg           # Favicon
│   ├── banner.jpeg
│   ├── cronograma.jpg
│   ├── Horarios x ciclos 2026-I 15 abril 2026_page-0001.jpg
│   ├── Horarios x ciclos 2026-I 15 abril 2026_page-0002.jpg
│   ├── Horarios x ciclos 2026-I 15 abril 2026_page-0003.jpg
│   ├── Horarios x ciclos 2026-I 15 abril 2026_page-0004.jpg
│   ├── Horarios x ciclos 2026-I 15 abril 2026_page-0005.jpg
│   ├── Impacto (1).jpg  ..  (7).jpg
│   ├── logo-arqui-removebg.png
│   ├── unt-logo.svg                # Logo UNT (header)
│   ├── file.svg, globe.svg, next.svg, vercel.svg, window.svg  # Defaults Next.js
├── src/
│   ├── app/
│   │   ├── (landing)/              # Route group padre
│   │   │   ├── (1institucional)/   # Route group (solo organizativo)
│   │   │   │   ├── bienestar-tutoria/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── docentes/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── escuela/
│   │   │   │   │   ├── autoridades/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── instalaciones/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── presentacion/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── estudiantes/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── facultad/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── infraestructura/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── recursos-digitales/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── team/
│   │   │   │       └── page.tsx
│   │   │   ├── (2Estudios)/
│   │   │   │   ├── cronograma/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── horarios/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── movilidad/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── pregrado/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── tramites/
│   │   │   │       └── page.tsx
│   │   │   ├── (3Galeria)/
│   │   │   │   ├── investigaciones/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── seminarios/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── trabajos-academicos/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx          # (3Galeria) layout/landing
│   │   │   ├── (4Noticias)/
│   │   │   │   ├── anuncios-oficiales/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── eventos/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── premios/
│   │   │   │       └── page.tsx
│   │   │   ├── galeria/
│   │   │   │   └── page.tsx
│   │   │   └── noticias/
│   │   │       └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css              # Tailwind v4 theme + variables CSS
│   │   ├── layout.tsx               # Root layout (Header, Navbar, Footer, Toaster)
│   │   └── page.tsx                 # Homepage
│   ├── components/
│   │   ├── footer.tsx               # Footer institucional
│   │   ├── navbar/
│   │   │   └── index.tsx            # Navbar principal con dropdowns + mobile sheet
│   │   ├── team.tsx                 # Componente de tarjeta team (sin usar?)
│   │   └── ui/                      # shadcn/ui components (generados por CLI)
│   │       ├── accordion.tsx
│   │       ├── alert.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── aspect-ratio.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── breadcrumb.tsx
│   │       ├── button.tsx
│   │       ├── button-group.tsx
│   │       ├── calendar.tsx
│   │       ├── card.tsx
│   │       ├── carousel.tsx           # Carrusel Embla
│   │       ├── chart.tsx
│   │       ├── checkbox.tsx
│   │       ├── collapsible.tsx
│   │       ├── command.tsx
│   │       ├── context-menu.tsx
│   │       ├── dialog.tsx
│   │       ├── drawer.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── empty.tsx
│   │       ├── field.tsx
│   │       ├── form.tsx
│   │       ├── hover-card.tsx
│   │       ├── input.tsx
│   │       ├── input-group.tsx
│   │       ├── input-otp.tsx
│   │       ├── item.tsx
│   │       ├── kbd.tsx
│   │       ├── label.tsx
│   │       ├── menubar.tsx
│   │       ├── navigation-menu.tsx
│   │       ├── pagination.tsx
│   │       ├── popover.tsx
│   │       ├── progress.tsx
│   │       ├── radio-group.tsx
│   │       ├── resizable.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── shadcn-io/
│   │       │   └── navbar-02/
│   │       │       └── index.tsx     # Navbar alternativo (no usado)
│   │       ├── sheet.tsx
│   │       ├── sidebar.tsx
│   │       ├── skeleton.tsx
│   │       ├── slider.tsx
│   │       ├── sonner.tsx
│   │       ├── spinner.tsx
│   │       ├── switch.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx              # Radix tabs (no usado — pregrado usa custom)
│   │       ├── textarea.tsx
│   │       ├── toggle.tsx
│   │       ├── toggle-group.tsx
│   │       └── tooltip.tsx
│   ├── hooks/
│   │   └── use-mobile.ts             # Hook para detectar mobile
│   └── lib/
│       └── utils.ts                  # cn() utility (tailwind-merge + clsx)
├── components.json                    # shadcn/ui config
├── contenido-pagina-principal.md      # Contenido original (referencia)
├── next.config.ts                     # Next.js config
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs                 # PostCSS config (Tailwind v4)
├── tsconfig.json
└── README.md
```

---

## 3. Arquitectura del Layout

### Estructura global (layout.tsx)

```
html
├── body
│   ├── header (sticky top-0 z-50)
│   │   ├── Logo FAU + nombre escuela (izquierda)
│   │   ├── Logo UNT + nombre universidad (derecha)
│   │   └── Navbar02 (menú de navegación)
│   │
│   ├── div.content-wrapper
│   │   └── max-w-[calc(100vw-1.5rem)] → {children}
│   │
│   ├── Footer
│   └── Toaster (notificaciones)
```

**Clases del contenedor principal:**
```
mx-auto min-h-screen max-w-[calc(100vw-1.5rem)] px-2
sm:max-w-[calc(100vw-2rem)] sm:px-3
lg:max-w-[calc(100vw-2.5rem)] lg:px-4
```

### Patrón de página estándar

Cada página institucional sigue esta estructura:

```
main.w-full.bg-[#f5f3ee]
├── div.dark-header-strip (border-b border-black/10 bg-[#0d0d0d])
│   └── span.badge (rounded-[3px] border px-2.5 py-1 text-[9px] font-semibold uppercase)
│
├── section.banner (relative h-[24vh] min-h-[220px] overflow-hidden) [OPCIONAL]
│   └── Image fill + gradient overlay
│
└── section.content (mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12)
    ├── header
    │   ├── p (text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d94e5a]) → categoría
    │   ├── h1 (text-3xl font-bold uppercase md:text-4xl) → título
    │   └── div (h-0.5 w-10 bg-[#f2d785]) → línea decorativa gold
    └── contenido...
```

---

## 4. Sistema de Diseño (Design Tokens)

### 4.1 Paleta de Colores

| Token | Hex | CSS Variable | Uso |
|-------|-----|-------------|-----|
| Fondo | `#f5f3ee` | `--background` | Fondo principal, crema claro |
| Texto | `#0d0d0d` | `--foreground` | Texto principal, casi negro |
| Rojo acento | `#d94e5a` | `--primary` | CTAs, hover, subrayado activo, stats `+`, badges |
| Verde acento | `#8ebfa8` | `--accent` | Fondos de cards, bordes, chips |
| Dorado acento | `#f2d785` | `--cta-gold` | Líneas divisorias, decoración |
| Borde | `rgba(13,13,13,0.14)` | `--border` | Todos los bordes |
| Cards fondo blanco | `#ffffff` | — | Tarjetas, contenedores |
| Footer fondo | `#0d0d0d` | — | Footer, barras oscuras |
| Colores cards: `#2d4a3e`, `#3a4a2d`, `#2d3a4a`, `#324862`, `#5d3f45`, `#6d5a30`, `#4a3a2d` | | | Fondos de tarjetas decorativas |

### 4.2 Tipografía

| Rol | Fuente | Peso |
|-----|--------|------|
| Body | Manrope (sans-serif) | 400, 500, 600, 700 |
| Headings | Libre Baskerville (serif) | 700 |
| Hero | Georgia (serif) | normal (clase `.hero-font-reset`) |

### 4.3 Escala de Textos

| Elemento | Tamaño | Tracking | Case |
|----------|--------|----------|------|
| Hero título | `[2.4rem]` mobile / `[5.5rem]` md / `[6.2rem]` lg | `-0.04em` | normal |
| h1 | `2.25rem` / `3rem` (md) | — | uppercase |
| h2 | `1.5rem` | — | normal |
| Meta/texto pequeño | `[9px]` — `[11px]` | `0.12em` — `0.22em` | uppercase + bold |
| Párrafo | `[15px]` / `text-sm` | — | normal |

### 4.4 Patrones de Espaciado

- **Sección estándar:** `px-6 py-8 md:px-10 lg:px-10`
- **Contenedor interno:** `mx-auto w-full max-w-7xl px-6 md:px-12`
- **Gaps comunes:** `gap-4`, `gap-6`, `gap-8`, `gap-10`, `gap-12`
- **Grids comunes:** `md:grid-cols-2`, `md:grid-cols-3`, `md:grid-cols-4`

### 4.5 Tarjetas

```css
/* Estándar */
rounded-[1.5rem] border border-black/10 bg-white
shadow-[0_16px_36px_rgba(13,13,13,0.08)]

/* Hover */
hover:-translate-y-1
shadow-[0_22px_48px_rgba(13,13,13,0.14)]
```

### 4.6 Botones

```css
/* Botón primario (relleno negro) */
border border-black bg-black px-7 py-3
text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5f3ee]
transition-colors hover:bg-[#d94e5a] hover:border-[#d94e5a]

/* Botón secundario (borde solo) */
border border-black px-7 py-3
text-[11px] font-bold uppercase tracking-[0.14em] text-black
transition-colors hover:bg-black hover:text-[#f5f3ee]
```

---

## 5. Estructura de Navegación

### 7.1 Menú Principal (Navbar02)

```
Inicio              → /
Institucional (dropdown)
  ├── Facultad      → /facultad      [destacado en desktop]
  ├── Escuela       → /escuela
  ├── Docentes      → /docentes
  └── Estudiantes   → /estudiantes
Estudios (dropdown)
  ├── Pregrado      → /pregrado      [destacado en desktop]
  ├── Trámites      → /tramites
  ├── Horarios      → /horarios
  ├── Movilidad     → /movilidad
  └── Cronograma    → /cronograma
Galería             → /galeria
Noticias            → /noticias
```

### 7.2 Rutas del Footer

| Sección | Links |
|---------|-------|
| Institucional | Facultad (`/facultad`), Docentes (`/docentes`), Escuela (`/escuela`) |
| Académico | Pregrado (`/pregrado`), Horarios (`/horarios`), Cronograma (`/cronograma`) |
| Explorar | Noticias (`/noticias`), Galería (`/trabajos-academicos`), Investigación (`/investigaciones`) |
| Enlaces rápidos | Contacto (`#`), Intranet (`#`), Secretaría (`#`) |

---

## 6. Mapa de Rutas y Páginas

### 4.1 Páginas Completas

| Ruta | Descripción | Tipo de Contenido |
|------|-------------|-------------------|
| `/` | Homepage | Hero carrusel (3 slides), stats (4), noticias (4+1 destacada), programas (3), galería (4) |
| `/facultad` | Página institucional | Misión, Visión, Autoridades, Contacto |
| `/escuela` | Landing escuela | 3 cards: Presentación, Autoridades, Instalaciones |
| `/escuela/presentacion` | Presentación | Texto descriptivo, sidebar institucional |
| `/escuela/autoridades` | Autoridades | Lista de autoridades, horario, contacto, enlaces |
| `/escuela/instalaciones` | Instalaciones | 3 ambientes con galería de imágenes y anexos descargables |
| `/docentes` | Docentes | Grid de cards con modal detalle (bio, títulos, publicaciones, ORCID) |
| `/estudiantes` | Estudiantes | 6 cards de servicios |
| `/bienestar-tutoria` | Bienestar | 2 servicios: Psicología + Consejería |
| `/recursos-digitales` | Recursos Digitales | 5 enlaces a recursos externos |
| `/pregrado` | Pregrado | 4 tabs (Info, Temas Clave, Impacto, Perfil) + malla curricular completo (10 ciclos) |
| `/tramites` | Trámites | Información de contacto, teléfono con copiar, dirección |
| `/horarios` | Horarios | Selector de semestre + ciclo, imagen de horario con descarga |
| `/movilidad` | Movilidad | 2 cards informativas + carrusel de testimonios (auto-play) |
| `/cronograma` | Cronograma | Fechas académicas (Extraordinario, Sem1, Sem2) + imagen + link a Facebook |
| `/galeria` | Galería | Hero slider, filtro por categoría, búsqueda, grid cards con modal |
| `/investigaciones` | Investigaciones | Selector de año, cards con modal detalle + imágenes |
| `/seminarios` | Seminarios | Feed de eventos con tags, ubicación, galería |
| `/trabajos-academicos` | Trabajos Académicos | Banner + cards de navegación + 4 categorías con sub-items |
| `/noticias` | Noticias | Hero slider, filtro por categoría, búsqueda, grid cards con modal |

### 4.2 Páginas Placeholder (stub)

| Ruta | Estado |
|------|--------|
| `/infraestructura` | `<div>page</div>` |
| `/team` | Lorem Ipsum placeholder |
| `/anuncios-oficiales` | `<div>page</div>` |
| `/eventos` | `<div>page</div>` |
| `/premios` | `<div>page</div>` |

---

## 7. Modelos de Contenido para WordPress

Cada tabla representa un **Custom Post Type (CPT)** o un grupo de **ACF Fields**.

### 7.1 Hero Slides (Homepage)

```
CPT: hero_slide
Campos:
  - imagen (imagen)
  - titulo (texto)
  - descripcion (textarea)
  - orden (número)
```

### 7.2 Stats (Homepage)

```
CPT: stat (o ACF repeater en homepage)
Campos:
  - valor (texto, ej: "+2,400")
  - etiqueta (texto, ej: "Estudiantes matriculados")
  - orden (número)
```

### 7.3 Programas Académicos (Homepage)

```
CPT: programa
Campos:
  - numero (texto, ej: "01")
  - titulo (texto)
  - descripcion (textarea)
  - color_acento (selector de color)
  - enlace (url)
  - texto_enlace (texto, ej: "Ver malla curricular →")
```

### 7.4 Categorías de Galería (Homepage)

```
CPT: categoria_galeria
Campos:
  - titulo (texto)
  - forma_svg (selector: house/circle/window/triangle)
  - degradado (selector de gradiente)
  - enlace (url)
```

### 7.5 Noticias

```
CPT: noticia
Taxonomía: categoria_noticia (Anuncios Oficiales, Eventos, Premios)
Campos:
  - titulo (texto)
  - fecha (date)
  - descripcion (textarea)
  - imagen_destacada (imagen)
  - contenido (editor WYSIWYG)
  - galeria_imagenes (galería) [opcional]
```

### 7.6 Páginas Institucionales

Cada página puede ser una **Page** de WordPress con ACF:

#### Facultad
```
ACF:
  - mision (textarea)
  - vision (textarea)
  - autoridades (texto)
  - contacto (texto)
  - banner (imagen)
```

#### Escuela / Presentación
```
ACF:
  - descripcion_1 (textarea)
  - descripcion_2 (textarea)
  - sidebar_titulo (texto)
  - sidebar_descripcion (textarea)
```

#### Escuela / Autoridades
```
CPT: autoridad
Campos:
  - rol (texto)
  - nombre (texto)
  - email (email)
  - telefono (texto)
```

#### Escuela / Instalaciones
```
CPT: instalacion
Campos:
  - titulo (texto)
  - introduccion (textarea)
  - descripcion_completa (textarea)
  - galeria (galería de imágenes)
  - anexos (repeater: nombre, archivo, tamaño)
```

### 7.7 Docentes

```
CPT: docente
Campos:
  - nombre (texto)
  - grado (texto, ej: "Dr.")
  - cargo (texto)
  - tipo (selector: principal/asociado/auxiliar)
  - correo (email)
  - imagen (imagen)
  - biografia (textarea)
  - titulos (repeater: título)
  - publicaciones (repeater: título, url)
  - orcid (url)
```

### 7.8 Estudiantes — Servicios

```
CPT: servicio_estudiantil
Campos:
  - titulo (texto)
  - descripcion (textarea)
  - enlace (url)
  - enlace_externo (boolean)
  - orden (número)
```

### 7.9 Recursos Digitales

```
CPT: recurso_digital
Campos:
  - titulo (texto)
  - descripcion (textarea)
  - url (url)
  - orden (número)
```

### 7.10 Pregrado — Malla Curricular

```
CPT: nivel (término de taxonomía: 1-10)
CPT: curso
Taxonomía: tipo_curso (General, Específico, Especialidad, Electivo)
Campos:
  - nombre (texto)
  - codigo (texto)
  - creditos (número)
  - nivel (relación con nivel)
  - tipo (taxonomía tipo_curso)
```

### 7.11 Horarios

```
CPT: horario
Campos:
  - semestre (texto, ej: "2026-1")
  - ciclo (texto, ej: "Primer Ciclo")
  - titulo (texto)
  - imagen (imagen)
  - activo (boolean)
```

### 7.12 Movilidad — Testimonios

```
CPT: testimonio
Campos:
  - nombre (texto)
  - universidad (texto)
  - pais (texto)
  - comentario (textarea)
  - foto (imagen)
  - orden (número)
```

### 7.13 Cronograma Académico

```
CPT: cronograma
Campos:
  - año (número)
  - imagen (imagen)
  - enlace_publicacion (url)
  - extraordinario_matriculas (texto)
  - extraordinario_inicio (texto)
  - extraordinario_fin (texto)
  - semestre1_matriculas (texto)
  - semestre1_inicio (texto)
  - semestre1_fin (texto)
  - semestre2_matriculas (texto)
  - semestre2_inicio (texto)
  - semestre2_fin (texto)
```

### 7.14 Galería

```
CPT: item_galeria
Taxonomía: categoria_galeria (Investigaciones, Seminarios, Trabajos Académicos)
Campos:
  - titulo (texto)
  - fecha (date)
  - descripcion (textarea)
  - imagenes (galería)
```

### 7.15 Investigaciones

```
CPT: investigacion
Campos:
  - titulo (texto)
  - autor (texto)
  - año (número)
  - fecha (date)
  - portada (imagen)
  - resumen (textarea)
  - imagenes (galería)
  - normas (repeater: nombre, archivo)
```

### 7.16 Seminarios

```
CPT: seminario
Campos:
  - titulo (texto)
  - fecha (date)
  - ubicacion (texto)
  - portada (imagen)
  - reseña (textarea)
  - galeria (galería)
  - tags (taxonomía)
```

### 7.17 Trabajos Académicos

```
CPT: trabajo_academico
Taxonomía: categoria_trabajo
Campos:
  - titulo (texto)
  - descripcion (textarea)
  - items (repeater: nombre, descripción)
```

---

## 8. Assets / Imágenes

Ubicación actual: `/public/`

| Archivo | Uso |
|---------|-----|
| `arqui-banner.jpeg` | Banner principal, slides hero, banners de páginas |
| `arqui-logo.svg` | Logo FAU en header |
| `arqui-logo-sf.svg` | Favicon |
| `banner.jpeg` | Slide hero, seminarios hero |
| `cronograma.jpg` | Imagen del cronograma académico |
| `Horarios x ciclos ...` (5 archivos) | Imágenes de horarios por ciclo |
| `Impacto (1-7).jpg` | Fotos decorativas en varias páginas |
| `logo-arqui-removebg.png` | Icono en cards de escuela |
| `unt-logo.svg` | Logo UNT en header |

---

## 9. Funcionalidades Interactivas a Replicar

| Funcionalidad | Implementación Actual | Alternativa WordPress |
|---------------|----------------------|----------------------|
| Carrusel hero con auto-play y drag | `useState` + `setInterval` + eventos pointer | Swiper.js o Slick slider |
| Carrusel de testimonios con auto-play | `useEffect` + `setInterval` | Swiper.js |
| Carrusel embla en galería/noticias | `embla-carousel-react` | Swiper.js o Glide.js |
| Modales de detalle (docentes, instalaciones, galería) | `useState` + diálogo personalizado | ACF Modal o Featherlight |
| Tabs (pregrado) | `useState` + condicionales | ACF Tabs o jQuery UI Tabs |
| Filtro por categoría (galería, noticias) | `useState` + `filter()` | WP Query + tax_query |
| Búsqueda (galería, noticias) | `useState` + `filter()` + `includes()` | WP Search + WP_Query |
| Copiar al portapapeles (trámites) | `navigator.clipboard.writeText()` | ClipboardJS |
| Selector de semestre/ciclo (horarios) | `useState` + `filter()` | Select con AJAX |
| Selector de año (investigaciones, cronograma) | `useState` | Select + WP_Query |
| Descarga de anexos PDF | Enlace `href` directo | Enlace a Media Library |
| Imagen con hover overlay (testimonios, galería) | CSS `group-hover` | CSS puro |
| Notificaciones toast (trámites) | `sonner` | Notyf o similar |
| Menú responsive mobile | Sheet + Accordion (Radix UI) | WP Mobile Menu o Superfly |

---

## 10. Observaciones para la Migración

1. **Datos hardcodeados:** Todo el contenido está actualmente en arrays/objetos TypeScript dentro de cada página. No hay API ni CMS. Migrar a WordPress implica crear CPTs + ACF para cada tipo de contenido.

2. **Imágenes:** Todas referenciadas por ruta string. En WordPress usar Media Library.

3. **Tailwind CSS v4:** El tema actual usa `@import "tailwindcss"` y `@theme inline` — sintaxis más moderna. Si el tema WordPress usa Tailwind, mantener compatibilidad.

4. **Rutas planas:** Los route groups `(1institucional)`, `(2Estudios)` etc. son organizativos, no afectan URLs. Las URLs finales son planas: `/facultad`, `/pregrado`, etc.

5. **Páginas stub:** `/infraestructura`, `/team`, `/anuncios-oficiales`, `/eventos` y `/premios` existen como rutas pero no tienen contenido real.

6. **Componentes no utilizados:** El componente `@/components/ui/tabs.tsx` (Radix UI Tabs) existe pero no se usa en ninguna página (pregrado usa tabs personalizados con useState). El navbar alternativo en `shadcn-io/navbar-02/` tampoco se usa.

7. **El Navbar activo** está en `src/components/navbar/index.tsx`. Detecta la ruta activa con `usePathname()` y resalta el enlace correspondiente con borde rojo.

8. **Sin autenticación ni roles:** El proyecto actual es 100% frontend estático. WordPress requerirá implementar roles (administrador, editor, autor).
