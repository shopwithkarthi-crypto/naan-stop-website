import { writeFileSync } from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';
import { ROUTES } from './src/config/routes.js';

/**
 * Writes sitemap.xml and robots.txt into the build output using VITE_SITE_URL,
 * so canonical URLs always match the domain the site is deployed on.
 */
function seoFiles(siteUrl) {
  let outDir = 'dist';
  return {
    name: 'naan-stop-seo-files',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const base = siteUrl.replace(/\/$/, '');
      const today = new Date().toISOString().slice(0, 10);
      const urls = ROUTES.map(
        (r) =>
          `  <url>\n    <loc>${base}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.path === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
      ).join('\n');
      writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      writeFileSync(
        path.join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL || 'https://naan-stop.vercel.app';
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    build: {
      target: 'es2022',
      assetsDir: 'static',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'motion-scroll';
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion'))
              return 'motion-react';
            if (id.includes('node_modules/react') || id.includes('node_modules/scheduler'))
              return 'react-vendor';
          },
        },
      },
    },
  };
});
