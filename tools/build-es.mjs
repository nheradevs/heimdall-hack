#!/usr/bin/env node
/**
 * Generates the Spanish page (es/index.html) from index.html plus tools/es-copy.json.
 *
 * index.html (English) is the source of truth, with data-i18n keys marking the
 * copy and data-alt-es marking the Spanish alt text. The Spanish copy lives in
 * tools/es-copy.json. Run after changing either:
 *
 *     node tools/build-es.mjs
 *
 * Output is committed: the site ships as plain static HTML, no build on deploy.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = 'https://heimdall-hack.pages.dev';
const ES_URL = `${BASE}/es/`;

const es = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'es-copy.json'), 'utf8'));
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const missing = new Set();

// language
html = html.replace('<html lang="en">', '<html lang="es">');

// title + description + social metadata
html = html.replace(/<title>[^<]*<\/title>/, `<title>${es.page_title}</title>`);
html = html.replace(/(<meta name="description" id="meta-desc" content=")[^"]*(")/, `$1${es.meta_desc}$2`);
html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${es.page_title}$2`);
html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${es.meta_desc}$2`);
html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${ES_URL}$2`);
html = html.replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1es_ES$2`);
html = html.replace(/(<meta property="og:locale:alternate" content=")[^"]*(")/, `$1en_US$2`);
html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${es.page_title}$2`);
html = html.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${es.meta_desc}$2`);
html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${ES_URL}$2`);

// skip link + language switch
html = html.replace('<a class="skip-link" href="#main">Skip to content</a>',
                    '<a class="skip-link" href="#main">Saltar al contenido</a>');
html = html.replace(
  /<a class="pill pill--ghost lang-toggle" href="\/es\/" hreflang="es" aria-label="[^"]*">ES<\/a>/,
  '<a class="pill pill--ghost lang-toggle" href="/" hreflang="en" aria-label="View in English">EN</a>'
);

// copy: replace the text of every data-i18n node
html = html.replace(/(<[a-zA-Z0-9]+[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<)/g,
  (m, open, key, _text, close) => {
    if (!(key in es)) { missing.add(key); return m; }
    return `${open}${es[key]}${close}`;
  });

// alt text from data-alt-es, then strip the translation hooks
html = html.replace(/(<img\b[^>]*\balt=")[^"]*("[^>]*\bdata-alt-es=")([^"]*)(")/g,
  (m, a, mid, altEs, d) => `${a}${altEs}${mid}${altEs}${d}`);
html = html.replace(/\s+data-alt-(?:en|es)="[^"]*"/g, '');
html = html.replace(/\s+data-i18n="[^"]*"/g, '');

// assets are one level up from /es/
html = html.replace(/(href|src)="(?!\/|#|https?:|mailto:)([^"]+)"/g, (m, attr, v) => `${attr}="/${v}"`);

fs.mkdirSync(path.join(ROOT, 'es'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'es', 'index.html'), html);

if (missing.size) {
  console.error(`missing Spanish keys: ${[...missing].join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('es/index.html generated');
}
