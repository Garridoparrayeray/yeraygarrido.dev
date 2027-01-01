import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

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

function casosTrayectoPlugin(): Plugin {
  const rutaCaso = /^\/(?:(?:eu|en)\/)?(?:plusa|bideplus|gasolinera-plus|galdutakoak|ygarchive|proyectos|medios|legal)\/?$/;
  const rutaTrayecto = /^\/(?:(?:eu|en)\/)?trayecto\/?$/;
  const rutaInicio = /^\/(?:eu|en)\/?$/;
  return {
    name: 'casos-trayecto',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const ruta = (req.url || '/').split('?')[0];
        if (rutaCaso.test(ruta)) {
          req.url = '/caso.html';
        }
        if (rutaTrayecto.test(ruta)) {
          req.url = '/trayecto.html';
        }
        if (rutaInicio.test(ruta)) {
          req.url = '/index.html';
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    define: {
      // Lo marcado como "borrador" en los datos se ve en local y en la preview, nunca en la web publicada
      __BORRADORES__: JSON.stringify(process.env.VERCEL_ENV !== 'production'),
    },
    plugins: [
      staticSubdirIndexPlugin(),
      casosTrayectoPlugin(),
      react(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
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
          trayecto: path.resolve(__dirname, 'trayecto.html'),
          caso: path.resolve(__dirname, 'caso.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      proxy: {
        '/api/uso': {
          target: 'https://plusa.es',
          changeOrigin: true,
          rewrite: (ruta: string) => ruta.replace(/^\/api\/uso\?app=([a-z-]+).*$/, '/api/public/apps/$1/uso'),
        },
        '/bide-api': {
          target: 'https://www.bideplus.eus',
          changeOrigin: true,
          rewrite: (ruta: string) => ruta.replace(/^\/bide-api/, '/api'),
        },
      },
    },
  };
});
