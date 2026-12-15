// Générateur statique : node build.mjs [--prod]
// Produit dist/ avec une URL propre par page (dist/mon-histoire/index.html…).
// Sans --prod (et hors production Vercel), construit l'aperçu de travail :
// pages en noindex et maquette du formulaire visible sur /contact.
import { readdir, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import config from './site.config.mjs';
import { layout } from './src/layout.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const preview = !process.argv.includes('--prod') && process.env.VERCEL_ENV !== 'production';
const year = new Date().getFullYear();

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const sitemap = [];
for (const locale of config.locales) {
  const t = (await import(pathToFileURL(join(root, 'src/i18n', `${locale}.mjs`)))).default;
  const prefix = locale === config.defaultLocale ? '' : `/${locale}`;
  const dir = join(root, 'src/pages', locale);
  for (const file of (await readdir(dir)).filter((f) => f.endsWith('.mjs'))) {
    const page = { ...(await import(pathToFileURL(join(dir, file)))).default };
    page.path = prefix + page.path;
    const body = page.body(t, { config, preview });
    const html = layout({ page, body, config, t, year, preview });
    const out = page.output
      ? join(dist, prefix, page.output)
      : join(dist, page.path === '/' ? '' : page.path, 'index.html');
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html);
    if (!page.noSitemap) sitemap.push(config.siteUrl + (page.path === '/' ? '/' : page.path));
    console.log('  ✓', page.path.padEnd(20), '→', out.replace(root, '.'));
  }
}

// Ressources statiques
await cp(join(root, 'src/assets'), join(dist, 'assets'), { recursive: true });
const fontDir = join(dist, 'assets/fonts');
await mkdir(fontDir, { recursive: true });
const fonts = [
  ['cormorant-garamond', ['latin-500-normal', 'latin-500-italic', 'latin-600-normal', 'latin-ext-500-normal']],
  ['manrope', ['latin-400-normal', 'latin-500-normal', 'latin-600-normal', 'latin-ext-400-normal']],
];
for (const [fam, variants] of fonts) {
  for (const v of variants) {
    const src = join(root, 'node_modules/@fontsource', fam, 'files', `${fam}-${v}.woff2`);
    if (existsSync(src)) await cp(src, join(fontDir, `${fam}-${v}.woff2`));
    else console.warn('  ! police manquante :', src);
  }
}
await cp(join(root, 'src/static'), dist, { recursive: true });

await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
await writeFile(
  join(dist, 'robots.txt'),
  preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${config.siteUrl}/sitemap.xml\n`
);
console.log(`\nConstruit (${preview ? 'aperçu de travail' : 'production'}) : ${sitemap.length} pages dans dist/`);
