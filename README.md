<div align="center">
  <h1>yeraygarrido.dev</h1>
  <p>Software Engineer Portfolio & Frontend Architecture</p>

  [🇬🇧 English](#-english) | [🇪🇸 Español](#-español)
</div>

---

# 🇬🇧 English

## Overview

Personal portfolio and custom frontend architecture. Built with React, plain CSS and scroll-driven animations with no libraries. **This is not a template.** It is a custom-built, prerendered website designed to showcase frontend engineering best practices, technical SEO, and WPO (Web Performance Optimization).

## Performance (Core Web Vitals)

Optimized to achieve maximum scores in Lighthouse for both mobile and desktop, prioritizing a zero-blocking critical rendering path.

<img width="1345" height="615" alt="image" src="https://github.com/user-attachments/assets/acd28b80-9bf9-4d02-a312-cbc7423a5396" />

<img width="1344" height="625" alt="image" src="https://github.com/user-attachments/assets/903bd129-e798-4f7e-9a0c-ab011e3f9693" />
## LINK: https://pagespeed.web.dev/analysis/https-www-yeraygarrido-dev/y5u26q9two?hl=es-ES&form_factor=mobile
## Tech Stack

- **Core:** React 19, TypeScript and Vite. Every page is prerendered in Spanish, Basque and English.
- **Styling:** plain CSS, one typeface and light and dark modes.
- **Motion:** no animation libraries; scroll-driven code in `src/web/motor`.
- **Content:** JSON files in `src/data`, checked before every build.
- **Structured CV**, for the terminal:
  ```bash
  curl https://yeraygarrido.dev/cv.xml
  ```

## Project Structure

```plaintext
├── /public        # Static assets, papers and structured CV
├── /scripts       # Checks, sitemap, prerendering and share images
├── /src
│   ├── /data      # All the content: one file per project, plus media, journey, photos…
│   └── /web       # The code that renders it
└── /api           # Cached usage figures
```

Adding a project is adding a file: `npm run proyecto -- my-app "My app"`. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) (in Spanish).

## Local Development

> Requires Node.js 18+

```bash
# Clone the repository
git clone https://github.com/Garridoparrayeray/yeraygarrido.dev.git

# Navigate to the directory
cd yeraygarrido.dev

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

## License & Copyright

The underlying codebase and architecture are licensed under the **MIT License**.

However, the content of this repository (texts, images, logos, and personal CV data) is **Copyright © 2026 Yeray Garrido**. You are free to use the React/Vite architecture for your own projects, but you must change the styling, colors, typography, and personal data to reflect your own brand.

---

# 🇪🇸 Español

## Descripción

Portafolio personal y arquitectura frontend. Construido con React, CSS sin más y animaciones propias, sin librerías. **Esto no es una plantilla.** Es una web hecha a medida, con cada página ya escrita, y diseñada para mostrar las mejores prácticas de ingeniería frontend, SEO técnico y WPO (Optimización del Rendimiento Web).

## Rendimiento de la página (WPO)

Arquitectura optimizada al extremo para lograr puntuaciones perfectas en Lighthouse (Móvil y Escritorio), priorizando la eliminación del bloqueo de renderizado y la carga diferida.

<img width="1345" height="615" alt="image" src="https://github.com/user-attachments/assets/acd28b80-9bf9-4d02-a312-cbc7423a5396" />

<img width="1344" height="625" alt="image" src="https://github.com/user-attachments/assets/903bd129-e798-4f7e-9a0c-ab011e3f9693" />
## LINK: https://pagespeed.web.dev/analysis/https-www-yeraygarrido-dev/y5u26q9two?hl=es-ES&form_factor=mobile
## Stack Tecnológico

- **Base:** React 19, TypeScript y Vite. Cada página se escribe ya hecha en castellano, euskera e inglés.
- **Estilos:** CSS sin más, una sola letra y modo claro y oscuro.
- **Movimiento:** sin librerías de animación; el código que sigue al desplazamiento está en `src/web/motor`.
- **Contenido:** archivos JSON en `src/data`, revisados antes de cada construcción.
- **CV estructurado**, para la terminal:
  ```bash
  curl https://yeraygarrido.dev/cv.xml
  ```

## Estructura del Proyecto

```plaintext
├── /public        # Archivos estáticos, papers y CV estructurado
├── /scripts       # Revisión, mapa del sitio, páginas e imágenes para compartir
├── /src
│   ├── /data      # Todo el contenido: un archivo por proyecto, y medios, recorrido, fotos…
│   └── /web       # El código que lo pinta
└── /api           # Cifras de uso, guardadas unos minutos
```

Añadir un proyecto es añadir un archivo: `npm run proyecto -- mi-app "Mi app"`. Está explicado en [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## Instalación y Desarrollo

> Se requiere Node.js 18+

```bash
# Clonar el repositorio
git clone https://github.com/Garridoparrayeray/yeraygarrido.dev.git

# Navegar al directorio
cd yeraygarrido.dev

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo Vite
npm run dev
```

## Licencia y Derechos de Autor

El código base y la arquitectura están bajo la **Licencia MIT**.

Sin embargo, el contenido de este repositorio (textos, imágenes, logotipos y datos de mi CV personal) tienen **Copyright © 2026 Yeray Garrido**. Eres libre de utilizar la arquitectura subyacente de React/Vite para tus propios proyectos, pero debes cambiar el estilo, los colores, la tipografía y los datos personales para reflejar tu propia marca.
