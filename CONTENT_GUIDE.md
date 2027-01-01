# Guía de `yeraygarrido.dev`

Cómo cambiar la web sin tocar el código, y lo que tiene que saber quien trabaje en él.

---

## 1. Qué se cambia y dónde

Todo el contenido está en `src/data/`. El código de `src/web/` solo lo pinta: añadir o quitar algo es cambiar un archivo de datos.

| Quiero… | Toco… |
|---|---|
| **Añadir un proyecto** | `npm run proyecto -- pelotazo "Pelotazo"`, relleno el archivo que crea, `npm run compartir` y listo |
| **Quitar un proyecto** | Borro su archivo de `src/data/proyectos/`. Si algo lo enlazaba, `npm run revisar` dice dónde |
| **Cambiar un proyecto** | `src/data/proyectos/<dirección>.json`: textos, cifras, pantallas, colores y orden |
| **Destacarlo en la portada** | Le pongo `portada` en su archivo (foto, móvil y qué cifra). Sin `portada`, no sale |
| **Añadir una aparición en medios** | `npm run medio` (ver «Medios», al final) |
| **El recorrido y lo que viene** | `src/data/recorrido.json`. `"estado": "marcha"` es lo que estoy haciendo; cuando salga, quito el estado y pongo `cuando`. Solo puede haber un `"estado": "hoy"` |
| **Las fotos mías** | `src/data/fotos.json`: `imagen` y `pie`. Cada foto sale entera, con su propia forma. Con `"portada": true` van al carrete de la portada |
| **Las apps del logo de Plusa** | `src/data/familia.json`: una por sitio. Con `pagina` coge el nombre y el color de su proyecto; sin ella sale «Próximamente» |
| **Para qué me escriben** | `src/data/contacto.json`. Con `"muestra": "calendario"` sale la agenda y con `"correo"` solo se pide el correo. Se enlaza así: `/contacto/#prensa` |
| **Lo que ofrezco** | `src/data/servicios.json` |
| **Sobre mí, estudios y trabajo** | `src/data/sobre.json` |
| **El titular y la foto de entrada** | `src/data/portada.json`. `cara` y `caraMovil` dicen dónde está la cara en cada foto (ancho y alto, de 0 a 1): es lo primero que se ve por el punto del logo |
| **Las barras de Investigación** | `src/data/investigacion.json`. Los trabajos salen de `papers.json`, con su título corto en `enWeb` |
| **El menú y los nombres de las páginas** | `src/data/paginas.json`. Con `"menu": true` va arriba |
| **Correo, redes, apoyo, idiomas** | `src/data/sitio.json` |
| **Cómo sale en Google** | `seo` en cada proyecto y en `paginas.json`: `titulo` (hasta 60 letras) y `descripcion` (de 70 a 165) |
| **Quién soy, para buscadores e IA** | `src/data/persona.json` |
| **Botones y avisos** | `src/web/textos.ts` |
| **Huecos del calendario** | plusa.es → Agenda → `yeraygarrido-dev` |

**Un texto** es `{ "es": "…", "eu": "…", "en": "…" }`, o una sola cadena si es igual en los tres idiomas. **Una foto** se copia a `public/img/web/` y se escribe con su ruta entera: `/img/web/parada.webp`. Como el navegador las guarda un año, una foto cambiada tiene que llevar otro nombre.

`npm run revisar` comprueba que no falte un idioma, una foto, una página enlazada ni una imagen para compartir. Se ejecuta solo antes de cada construcción: si algo falta, no se publica y dice el archivo y el campo.

**Añadir una página que no sea un proyecto:** una entrada en `paginas.json`, su componente en `src/web/paginas/`, una línea en `paginas/index.ts` y su descripción en `cabeceras.ts`.

**Añadir un idioma:** en `sitio.json`, en `textos.ts` y en cada texto de `src/data`. `npm run revisar` va diciendo lo que queda.

Los usuarios y visitas al mes salen de Plusa por el `app.id` de cada proyecto, y los totales se suman solos. `api/uso.js` guarda la respuesta diez minutos para que un pico de visitas no llegue al servidor.

### El código, por encima

```
src/web/
  idioma.ts  rutas.ts  sitio.ts  proyectos.ts  recorrido.ts  medios.ts   leen src/data
  paginas/       una página por archivo; index.ts dice cuál pinta cada una
  logo/          el YG, su punto y el logo de Plusa
  motor/         lo que se mueve: la entrada, la cruz, el telón y el carrete
  piezas.tsx     fotos, enlaces, móviles y pie, compartidos por todas
  Carta.tsx  Reserva.tsx  Directo.tsx  Visor.tsx  Tema.tsx
scripts/
  sitio.mjs      lee src/data para los guiones y para Vite
  revisar.mjs    avisa de lo que falta
  prerender.mjs  escribe cada página en cada idioma
  esquema.mjs    los datos para buscadores; llms.mjs, el texto para asistentes de IA
```

---

## 2. Añadir un paper

1. Guarda el PDF en `public/papers/Nombre_Del_Paper.pdf`.
2. Abre `src/data/papers.json` y pega un bloque nuevo (arriba del array si quieres que sea el `01`; los índices `01, 02, 03...` y `/papers/<slug>/` se generan solos):

```json
{
  "id": "paper-mi-estudio",
  "slug": "mi-estudio-2027",
  "year": "2027",
  "date": "2027-03-15",
  "version": "v1.0",
  "langBadge": "EN",
  "topic": {
    "es": "IA Aplicada & Sistemas",
    "en": "Applied AI & Systems",
    "eu": "AA Aplikatua & Sistemak"
  },
  "venue": "Zenodo (CERN) · Preprint",
  "title": {
    "es": "Título del paper",
    "en": "Paper title",
    "eu": "Paperaren izenburua"
  },
  "type": {
    "es": "Preprint",
    "en": "Preprint",
    "eu": "Preprint-a"
  },
  "tldr": {
    "es": "Resumen claro de 2-3 líneas para cualquier visitante.",
    "en": "Clear 2-3 line summary for every visitor.",
    "eu": "Edozein bisitarirentzat 2-3 lerroko laburpen argia."
  },
  "doi": "10.5281/zenodo.XXXXXXXX",
  "doiUrl": "https://doi.org/10.5281/zenodo.XXXXXXXX",
  "repoUrl": "https://github.com/Garridoparrayeray/mi-repo",
  "pdfUrl": "/papers/Nombre_Del_Paper.pdf",
  "pdfFilename": "Nombre_Del_Paper.pdf",
  "metrics": [
    { "es": "Métrica 1", "en": "Metric 1", "eu": "Metrika 1" },
    { "es": "Métrica 2", "en": "Metric 2", "eu": "Metrika 2" }
  ],
  "visual": {
    "kind": "card",
    "figureLabel": "FIG. 04 / KEY RESULT",
    "highlightStat": "94%",
    "highlightLabel": {
      "es": "Precisión en producción",
      "en": "Production accuracy",
      "eu": "Zehaztasuna produkzioan"
    },
    "footnote": "n = 100.000 muestras · Código MIT",
    "image": "/img/projects/captura-opcional.webp"
  },
  "scholar": {
    "abstract": "Abstract académico completo (opcional: si lo omites, usa tldr).",
    "keywords": ["AI", "Software Engineering", "Open Science"]
  }
}
```

> **Plantillas visuales disponibles en `visual.kind`:**
> - `"card"` *(universal para cualquier tema: cifra grande + subtítulo + imagen opcional + pie)*.
> - `"benchmark"` *(barras comparativas de 2 porcentajes + 2 KPIs)*.
> - `"pipeline"` *(diagrama de capas L1/L2/L3 con línea vertical)*.
> - `"manuscript"` *(dos páginas superpuestas de portada e interior)*.

3. Ejecuta `npm run sync` (o `npm run build`). Automáticamente se actualizan:
   - `public/papers/mi-estudio-2027/index.html`
   - `public/papers/index.html`
   - `public/sitemap.xml`
   - La página de Investigación, con el título corto que pongas en `enWeb` (`{ "es", "eu", "en" }`). Sin él, sale `title`
   - `index.html` (JSON-LD y `<noscript>`)
4. Haz `git add . && git commit -m "feat(research): add mi-estudio-2027" && git push origin main`.
5. *(Opcional SEO)* En Google Search Console, solicita indexación de `https://yeraygarrido.dev/papers/mi-estudio-2027/` y reenvía el sitemap.

---

## 3. CV, datos públicos y tarjeta

- **CVs PDF:** sustituye `public/CV_YerayGarrido_es.pdf`, `public/CV_YerayGarrido_en.pdf` y `public/CV_YerayGarrido_eu.pdf` (respetando exactamente esos nombres).
- **Endpoints GEO / API:** si añades un puesto o producto importante, actualiza también `public/llms.txt`, `public/cv.json`, `public/cv.xml` y `public/cv.txt`.
- **Tarjeta de empresa estilo *American Psycho*:** los archivos finales a 600 DPI (`2100×1200`, `85×55mm`, con QR real a `https://yeraygarrido.dev`) están en `public/img/brand/tarjeta-empresa.png`, `tarjeta-empresa-reverso.png` y `tarjeta-empresa-presentacion.png`.

---

## 4. Comandos y publicación

```bash
npm run dev        # La web en http://localhost:3000, con /papers/*
npm run revisar    # Dice si falta un idioma, una foto o una página enlazada
npm run lint       # Comprueba los tipos de TypeScript
npm run build      # Revisa, rehace papers y mapa del sitio, y construye todo en dist/
npm run preview    # Enseña lo construido
npm run medio      # Añade una aparición en medios
npm run proyecto   # Crea el archivo de un proyecto nuevo
npm run compartir  # Rehace las imágenes que salen al compartir un enlace (necesita Playwright)
```

> **Nota para Windows local si `node` no está en `PATH`:** en este equipo Node también está disponible en `C:\Users\ygarrido\.lmstudio\.internal\utils\node.exe`.

Al subir a `main`, Vercel construye y publica solo. Si `npm run revisar` encuentra algo, no publica. Cualquier otra rama tiene su propia vista previa.

### Antes de dar algo por hecho

- `npm run lint` y `npm run build` terminan sin errores.
- La web se ve bien a 360 y a 1440 píxeles, en claro y en oscuro, y en los tres idiomas. Nada se sale por los lados.
- Con «reducir movimiento» en el dispositivo, todo se lee igual.
- Las pruebas no mandan mensajes ni reservas de verdad a Plusa.

### Nombre y buscadores

- Nombre público unificado: **`Yeray Garrido`** (evitar `Yeray Garrido Parra` en web, metadatos, JSON-LD, endpoints y papers; mantener intactos el email `garridoparrayeraytx@gmail.com` y GitHub `Garridoparrayeray`).
- Producto Bideplus: usar siempre marca **`Bideplus (Bide+)`** y URL canónica **`https://www.bideplus.eus/`** (con `www` y barra final) en títulos y datos para buscadores, que se comen el «+». En la web se lee Bide+. Wikidata `Q142213325` e Instagram van en `schema`, en su archivo.
- Los datos estructurados (`scripts/esquema.mjs`), `public/llms.txt` (`scripts/llms.mjs`) y el mapa del sitio se hacen solos con `src/data`. No se editan a mano: así dicen siempre lo mismo que la web.
- `public/cv.json`, `cv.xml` y `cv.txt` sí van a mano: si cambia una cifra (redes, países), se cambia también ahí.

### Diseños anteriores

Están enteros en sus ramas: `backup/portfolio-v2` (hasta diciembre de 2026) y `backup/portfolio-v1` (también con la etiqueta `v1-old-design`). Para verlos: `git checkout backup/portfolio-v2`, `npm install` y `npm run dev`.

---

## Medios (prensa, televisión, podcasts, charlas)

Para añadir una aparición **no hace falta tocar código ni usar IA**:

```bash
npm run medio
```

Te va preguntando tipo, medio, fecha, título, titular, enlace y foto, y lo guarda en `src/data/medios.json`. Solo el título en castellano es obligatorio: si dejas vacío el euskera o el inglés, se usa el castellano. La foto se copia a `public/img/medios/`. La página se ordena sola: la tele arriba y a pantalla completa, la prensa con su titular en grande y las redes al final. Si pones el titular tal como salió (`titular`), el trozo de `resalta` sale subrayado y `traduccion` va debajo. El día de la emisión pone «Hoy», y la víspera «Mañana». Para publicar: `git add -A && git commit -m "Nueva aparición en medios" && git push`.

A mano también vale: añade un objeto a `src/data/medios.json` con `tipo` (`tv`, `prensa`, `podcast`, `charla` o `redes`), `medio`, `fecha` (`AAAA-MM-DD`), `titulo`, y opcionalmente `resumen`, `enlace`, `imagen` (ruta que empieza por `/img/`), `credito` `producto` (`gasolinera-plus`: además sale como "Salió en…" dentro del capítulo de esa app) y `destacado` (`true`: sale grande aunque haya algo más reciente). Las de tipo `redes` (Instagram, etc.) salen en la sección de medios pero no en la franja "Salió en…" de la portada. `titulo` y `resumen` pueden ser un texto o `{ "es": "", "eu": "", "en": "" }`. Si se queda sin ninguna aparición, la sección desaparece sola.
