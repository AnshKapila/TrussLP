import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const cleanRoutes: Record<string, string> = {
  '/mobile-app': '/mobile-app.html',
  '/community': '/community.html',
  '/privacy': '/privacy.html',
  '/terms': '/terms.html',
  '/delete-account': '/delete-account.html',
  '/contact': '/contact.html',
};

export default defineConfig({
  plugins: [
    {
      name: 'truss-clean-html-routes',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url) {
            const [pathname, search] = req.url.split('?');
            const normalized = pathname.endsWith('/') && pathname.length > 1
              ? pathname.slice(0, -1)
              : pathname;
            if (cleanRoutes[normalized]) {
              req.url = cleanRoutes[normalized] + (search ? `?${search}` : '');
            }
          }
          next();
        });
      },
    },
    {
      name: 'copy-static-assets',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        const assetsSrc = path.resolve(__dirname, 'assets');
        const assetsDist = path.resolve(distDir, 'assets');
        if (fs.existsSync(distDir) && fs.existsSync(assetsSrc)) {
          fs.cpSync(assetsSrc, assetsDist, {recursive: true, force: true});
        }
        const srcAssets = path.resolve(__dirname, 'src/assets');
        const distSrcAssets = path.resolve(distDir, 'src/assets');
        if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
          fs.cpSync(srcAssets, distSrcAssets, {recursive: true, force: true});
        }
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, 'index.html'),
        'mobile-app': path.resolve(__dirname, 'mobile-app.html'),
        community: path.resolve(__dirname, 'community.html'),
        privacy: path.resolve(__dirname, 'privacy.html'),
        terms: path.resolve(__dirname, 'terms.html'),
        'delete-account': path.resolve(__dirname, 'delete-account.html'),
        contact: path.resolve(__dirname, 'contact.html'),
      },
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
