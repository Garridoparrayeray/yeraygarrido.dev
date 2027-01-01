import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { medidas } from './scripts/medidas.mjs';
import { CLAVES, IDIOMAS, SITIO, ruta } from './scripts/sitio.mjs';

/**
 * Serves static sub-directory index.html pages inside public/ (dev) and dist/ (preview),
 * such as /papers/ and /papers/paired-evaluation/, before Vite's SPA fallback catches them.
 */
function staticSubdirIndexPlugin(): Plugin {
  const attachMiddleware = (
    middlewares: { use: (fn: (req: any, res: any, next: () => void) => void) => void },
    rootDir: string
  ) => {
    middlewares.use((req, res, next) => {
      const rawUrl: string = req.url || '/';
      const cleanPath = rawUrl.split('?')[0].split('#')[0];
      if (!cleanPath.startsWith('/papers')) {
        return next();
      }
      // Let direct file requests (.pdf, .css, .html, etc.) pass through normally
      if (/\.[a-z0-9]+$/i.test(cleanPath)) {
        return next();
      }
      const normalized = cleanPath.replace(/\/+$/, '');
      const candidate = path.join(rootDir, normalized, 'index.html');
      if (fs.existsSync(candidate)) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        fs.createReadStream(candidate).pipe(res);
        return;
      }
      return next();
    });
  };

  return {
    name: 'static-subdir-index',
    configureServer(server) {
      attachMiddleware(server.middlewares, path.resolve(__dirname, 'public'));
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares, path.resolve(__dirname, 'dist'));
    },
  };
}

// En desarrollo, cada página de src/data se sirve con su plantilla: index.html la portada y caso.html las demás
function paginasPlugin(): Plugin {
  const plantillas = new Map(CLAVES.flatMap((clave) => IDIOMAS.map((idioma) => [ruta(clave, idioma), clave === 'inicio' ? '/index.html' : '/caso.html'] as const)));
  return {
    name: 'paginas',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const pedida = (req.url || '/').split('?')[0].replace(/\/?$/, '/');
        req.url = plantillas.get(pedida) || req.url;
        next();
      });
    },
  };
}

// «papers.json?campos=slug,title&lista» trae la lista solo con esos campos: lo demás no viaja al navegador
function camposPlugin(): Plugin {
  const MARCA = '\0campos:';
  return {
    name: 'campos',
    enforce: 'pre',
    resolveId(fuente, quien) {
      const partes = fuente.match(/^(.+\.json)\?campos=(.+)&lista$/);
      return partes && quien ? `${MARCA}${path.resolve(path.dirname(quien), partes[1]).replace(/\.json$/, '')}|${partes[2]}` : null;
    },
    load(id) {
      if (!id.startsWith(MARCA)) {
        return null;
      }
      const [archivo, campos] = id.slice(MARCA.length).split('|');
      this.addWatchFile(`${archivo}.json`);
      const lista: Record<string, unknown>[] = JSON.parse(fs.readFileSync(`${archivo}.json`, 'utf8'));
      return `export default ${JSON.stringify(lista.map((fila) => Object.fromEntries(campos.split(',').map((campo) => [campo, fila[campo]]))))}`;
    },
  };
}

// «virtual:medidas»: el ancho y el alto de cada foto que se nombra en src/data
function medidasPlugin(): Plugin {
  const MODULO = '\0virtual:medidas';
  return {
    name: 'medidas',
    resolveId: (fuente) => (fuente === 'virtual:medidas' ? MODULO : null),
    load(id) {
      if (id !== MODULO) {
        return null;
      }
      const { datos, tabla } = medidas(__dirname);
      datos.forEach((archivo) => this.addWatchFile(archivo));
      return `export default ${JSON.stringify(tabla)}`;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      staticSubdirIndexPlugin(),
      paginasPlugin(),
      camposPlugin(),
      medidasPlugin(),
      react(),
    ],
    define: {
      __ANO__: new Date().getFullYear(),
    },
    build: {
      cssCodeSplit: true,
      minify: 'terser' as const,
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
      rollupOptions: {
        input: {
          index: path.resolve(__dirname, 'index.html'),
          caso: path.resolve(__dirname, 'caso.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      proxy: {
        '/api/uso': {
          target: SITIO.plusa.api,
          changeOrigin: true,
          rewrite: (pedida: string) => pedida.replace(/^\/api\/uso\?app=([a-z-]+).*$/, '/apps/$1/uso'),
        },
        '/bide-api': {
          target: 'https://www.bideplus.eus',
          changeOrigin: true,
          rewrite: (pedida: string) => pedida.replace(/^\/bide-api/, '/api'),
        },
      },
    },
  };
});
