#!/usr/bin/env node
/**
 * KIAS website — static site generator (no dependencies, Node 18+)
 * ---------------------------------------------------------------------------
 *   node build.js              build the site into ./dist
 *   node build.js --serve      build, serve http://localhost:8080, rebuild on change
 *   node build.js --serve --port 3000
 *
 * How the site is put together
 *   content/*.js       every piece of text, written once per language { ko, en }
 *   src/pages/*.ejs    one template per page, shared by both languages
 *   src/partials/      header, footer and other shared pieces
 *   src/layouts/       the HTML shell around every page
 *   src/assets/        css, js, images, copied to dist/assets
 *   src/static/        files copied as-is to the site root (robots, CNAME, …)
 *
 * Output
 *   dist/*.html        Korean pages (default language)
 *   dist/en/*.html     English pages
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'dist');

/* ---------------------------------------------------------------------------
 * Pages. `template` is a file in src/pages, `content` a file in content/.
 * ------------------------------------------------------------------------- */
const PAGES = [
  { id: 'home', file: 'index.html', template: 'index', content: 'home' },
  { id: 'about', file: 'about.html', template: 'about', content: 'about' },
  { id: 'people', file: 'people.html', template: 'people', content: 'people' },
  { id: 'services', file: 'services.html', template: 'services', content: 'services' },
  { id: 'cases', file: 'cases.html', template: 'cases', content: 'cases' },
  { id: 'news', file: 'news.html', template: 'news', content: 'news' },
  { id: 'contact', file: 'contact.html', template: 'contact', content: 'contact' },
  { id: 'disclaimer', file: 'disclaimer.html', template: 'legal', content: 'legal', section: 'disclaimer' },
  { id: 'privacy', file: 'privacy.html', template: 'legal', content: 'legal', section: 'privacy' },
  { id: 'notfound', file: '404.html', template: '404', content: 'site', section: 'notFound', sitemap: false },
];

/* ---------------------------------------------------------------------------
 * Tiny template engine (EJS syntax subset)
 *   <%= value %>   print, HTML-escaped
 *   <%- value %>   print as-is (for partials and trusted HTML)
 *   <% code %>     plain JavaScript (loops, conditions)
 *   <%# note %>    comment, not printed
 * ------------------------------------------------------------------------- */
const templateCache = new Map();

const escapeHtml = (value) =>
  value == null
    ? ''
    : String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const raw = (value) => (value == null ? '' : String(value));

function compile(file) {
  const source = fs.readFileSync(file, 'utf8');
  const tag = /<%([=\-#]?)([\s\S]*?)%>/g;
  let code = 'let __out = "";\nwith (__ctx) {\n';
  let cursor = 0;
  let match;
  while ((match = tag.exec(source))) {
    const text = source.slice(cursor, match.index);
    if (text) code += `__out += ${JSON.stringify(text)};\n`;
    const [, flag, body] = match;
    if (flag === '=') code += `__out += __esc(${body.trim()});\n`;
    else if (flag === '-') code += `__out += __raw(${body.trim()});\n`;
    else if (flag === '') code += `${body}\n`;
    cursor = match.index + match[0].length;
  }
  code += `__out += ${JSON.stringify(source.slice(cursor))};\n}\nreturn __out;`;
  try {
    return new Function('__ctx', '__esc', '__raw', code);
  } catch (error) {
    throw new Error(`Template syntax error in ${path.relative(ROOT, file)}: ${error.message}`);
  }
}

function render(file, ctx) {
  if (!templateCache.has(file)) templateCache.set(file, compile(file));
  const scope = Object.create(ctx);
  scope.locals = scope; // `locals.name` reads an optional value without throwing
  scope.include = (name, locals = {}) =>
    render(path.join(SRC, 'partials', `${name}.ejs`), Object.assign(Object.create(ctx), locals));
  try {
    return templateCache.get(file)(scope, escapeHtml, raw);
  } catch (error) {
    if (!error.kiasTemplate) {
      error.message = `${path.relative(ROOT, file)}: ${error.message}`;
      error.kiasTemplate = true;
    }
    throw error;
  }
}

/* ---------------------------------------------------------------------------
 * File helpers
 * ------------------------------------------------------------------------- */
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function copyDir(from, to, skip = () => false) {
  for (const file of walk(from)) {
    if (path.basename(file).startsWith('.') || skip(file)) continue; // .gitkeep and other dot-files stay behind
    const target = path.join(to, path.relative(from, file));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(file, target);
  }
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
}

function loadContent() {
  for (const key of Object.keys(require.cache)) {
    if (key.startsWith(CONTENT)) delete require.cache[key];
  }
  const data = {};
  for (const name of fs.readdirSync(CONTENT)) {
    if (!name.endsWith('.js')) continue;
    try {
      data[path.basename(name, '.js')] = require(path.join(CONTENT, name));
    } catch (error) {
      // Usually a typing slip: a missing comma or quote, or an apostrophe inside '…'.
      const where = String(error.stack).split('\n').slice(0, 3).join('\n');
      throw new Error(`content/${name} could not be read (${error.message}).\n${where}`);
    }
  }
  return data;
}

/**
 * For display headlines: keeps words joined by a middle dot (출입국·행정) on one line, so the
 * dot never ends a row. Returns HTML; print it with <%- %>.
 */
function keepPairs(text) {
  return escapeHtml(text).replace(/(\S+·\S+)/g, '<span class="nb">$1</span>');
}

/**
 * Rough width of a line of headline text in em, used to size the home headline so that each
 * of its lines fits on one row. Hangul is close to square; Latin letters are about half as wide.
 */
function widthInEm(text) {
  let width = 0;
  for (const char of String(text)) {
    if (/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3\u4E00-\u9FFF]/.test(char)) width += 0.98;
    else if (/\s/.test(char)) width += 0.23;
    else if (/[A-Z]/.test(char)) width += 0.6;
    else if (/[a-z0-9]/.test(char)) width += 0.44;
    else width += 0.3;
  }
  return width;
}

const IMAGE_EXTENSIONS = ['.webp', '.avif', '.jpg', '.jpeg', '.png', '.svg'];

/** Finds an image in src/assets. `base` may omit the extension: 'img/people/leader-01'. */
function findImage(base) {
  if (!base) return null;
  const direct = path.join(SRC, 'assets', base);
  if (path.extname(base) && fs.existsSync(direct)) return base;
  for (const ext of IMAGE_EXTENSIONS) {
    if (fs.existsSync(direct + ext)) return base + ext;
  }
  return null;
}

/* ---------------------------------------------------------------------------
 * Build
 * ------------------------------------------------------------------------- */
function build() {
  const started = Date.now();
  templateCache.clear();
  const data = loadContent();
  const { site } = data;
  site.url = String(site.url).replace(/\/+$/, ''); // tolerate a trailing slash in content/site.js

  // Stylesheets are joined into one file, in the order of their file names.
  const assets = path.join(SRC, 'assets');
  const css = walk(path.join(assets, 'css'))
    .filter((file) => file.endsWith('.css'))
    .sort()
    .map((file) => fs.readFileSync(file, 'utf8').trim())
    .join('\n\n');

  // A short fingerprint so browsers fetch new css/js after every change.
  const js = walk(path.join(assets, 'js')).map((file) => fs.readFileSync(file, 'utf8')).join('');
  const version = crypto.createHash('md5').update(css + js).digest('hex').slice(0, 8);

  const year = new Date().getFullYear();
  const sitemap = [];
  const output = []; // every page is rendered first; dist/ is only replaced if all of them succeed

  for (const language of site.languages) {
    const lang = language.code;
    const outDir = language.dir ? path.join(OUT, language.dir) : OUT;
    // Path of the site on its domain: '/' for www.adminoffice.kr, '/repo/' for a project site.
    const sitePath = new URL(site.url).pathname.replace(/\/?$/, '/');

    /** Picks the right language from { ko, en }; passes plain values through. */
    const t = (value) => {
      if (value == null) return '';
      if (typeof value === 'object' && !Array.isArray(value) && (lang in value || site.defaultLang in value)) {
        return value[lang] ?? value[site.defaultLang] ?? '';
      }
      return value;
    };

    for (const page of PAGES) {
      const content = data[page.content] || {};
      const section = page.section ? content[page.section] : content;
      const meta = section.meta || {};

      // Pages link to each other with relative addresses, so the site also works from a folder
      // or a sub-path. The 404 page is the exception: a server can show it at any address,
      // so its links start from the site root.
      const absolute = page.id === 'notfound';
      const root = absolute ? sitePath : language.dir ? '../' : '';
      const here = absolute ? `${sitePath}${language.dir ? `${language.dir}/` : ''}` : '';

      const absUrl = (code) => {
        const dir = site.languages.find((item) => item.code === code).dir;
        const file = page.file === 'index.html' ? '' : page.file;
        return `${site.url}/${dir ? `${dir}/` : ''}${file}`;
      };

      const ctx = {
        lang,
        site,
        data,
        page,
        c: section,
        year,
        t,
        root,
        /** Link to another page in the same language. */
        href: (target) => `${here}${target}`,
        /** Link to a file in src/assets. */
        asset: (file) => `${root}assets/${file}${/\.(css|js)$/.test(file) ? `?v=${version}` : ''}`,
        /** Link to this same page in another language. */
        altHref: (code) => {
          const dir = site.languages.find((item) => item.code === code).dir;
          return `${root}${dir ? `${dir}/` : ''}${page.file}`;
        },
        absUrl,
        findImage,
        /** Escapes a value placed inside an attribute that is printed with <%- %>. */
        escapeAttr: escapeHtml,
        keepPairs,
        /** Longest line of a headline in em, plus a little air (see widthInEm). */
        fitEm: (lines) => (Math.max(...[].concat(lines).map(widthInEm)) * 1.04).toFixed(2),
        /** 'tel:' link from a Korean phone number, written as 010-… or as +82 10-… */
        tel: (number) => {
          const text = String(number || '').trim();
          const digits = text.replace(/\D/g, '');
          if (text.startsWith('+')) return `tel:+${digits}`;
          return digits.startsWith('0') ? `tel:+82${digits.slice(1)}` : `tel:${digits}`;
        },
        /** '2026-03-05' → '2026.03.05' (ko) or '5 Mar 2026' (en). Empty dates show a placeholder. */
        formatDate: (value) => {
          if (!value) return '0000.00.00';
          const date = new Date(`${value}T00:00:00`);
          if (Number.isNaN(date.getTime())) return String(value);
          if (lang === 'ko') return String(value).replace(/-/g, '.');
          return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
        },
        /** Sub-menu of a main menu entry (the services list is read from content/services.js). */
        navChildren: (item) =>
          item.childrenFrom === 'services'
            ? data.services.items.map((service) => ({ href: `services.html#${service.id}`, label: service.title }))
            : item.children || [],
        serviceById: (id) => data.services.items.find((service) => service.id === id),
      };

      const pageTitle = t(meta.title);
      ctx.pageTitle = page.id === 'home' ? pageTitle : `${pageTitle} | ${t(site.seo.titleSuffix)}`;
      ctx.pageDescription = t(meta.description) || t(site.seo.description);
      ctx.body = render(path.join(SRC, 'pages', `${page.template}.ejs`), ctx);

      const html = render(path.join(SRC, 'layouts', 'base.ejs'), ctx).replace(/^[ \t]*\r?\n/gm, '');
      output.push([path.join(outDir, page.file), html]);

      if (page.sitemap !== false) {
        sitemap.push({ loc: absUrl(lang), alternates: site.languages.map((item) => [item.code, absUrl(item.code)]) });
      }
    }
  }

  // All pages rendered: replace dist/.
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  copyDir(assets, path.join(OUT, 'assets'), (file) => file.startsWith(path.join(assets, 'css')));
  write(path.join(OUT, 'assets', 'css', 'main.css'), `${css}\n`);
  copyDir(path.join(SRC, 'static'), OUT);
  for (const [file, html] of output) write(file, html);

  // sitemap.xml and robots.txt
  const urls = sitemap
    .map(
      (entry) =>
        `  <url>\n    <loc>${entry.loc}</loc>\n${entry.alternates
          .map(([code, url]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${url}"/>`)
          .join('\n')}\n  </url>`
    )
    .join('\n');
  write(
    path.join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
  );
  write(
    path.join(OUT, 'robots.txt'),
    site.indexable
      ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
      : 'User-agent: *\nDisallow: /\n'
  );

  console.log(`Built ${output.length} pages (${site.languages.map((l) => l.code).join(' + ')}) in ${Date.now() - started} ms → dist/`);
  if (!site.indexable) console.log('Note: site.indexable is false, so search engines are told not to index these pages.');
}

/* ---------------------------------------------------------------------------
 * Development server with rebuild-on-save and automatic page reload
 * ------------------------------------------------------------------------- */
function serve(port) {
  const http = require('node:http');
  const clients = new Set();
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.ico': 'image/x-icon',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.mp4': 'video/mp4',
    '.woff2': 'font/woff2',
  };
  const reloadSnippet =
    '<script>new EventSource("/__reload").onmessage=function(){location.reload()}</script></body>';

  http
    .createServer((req, res) => {
      const pathname = decodeURIComponent(req.url.split('?')[0]);
      if (pathname === '/__reload') {
        res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
        res.write('retry: 500\n\n');
        clients.add(res);
        req.on('close', () => clients.delete(res));
        return;
      }
      let file = path.normalize(path.join(OUT, pathname));
      if (!file.startsWith(OUT)) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
      let status = 200;
      if (!fs.existsSync(file)) {
        status = 404;
        // Show the 404 page of the language the address belongs to.
        const firstFolder = pathname.split('/')[1];
        const languageDir = fs.existsSync(path.join(OUT, firstFolder, '404.html')) ? firstFolder : '';
        file = path.join(OUT, languageDir, '404.html');
        if (!fs.existsSync(file)) {
          res.writeHead(404).end('Not found');
          return;
        }
      }
      const ext = path.extname(file).toLowerCase();
      let body = fs.readFileSync(file);
      if (ext === '.html') body = body.toString().replace('</body>', reloadSnippet);
      res.writeHead(status, { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(body);
    })
    .listen(port, () => {
      console.log(`\nPreview:  http://localhost:${port}/       (한국어)`);
      console.log(`          http://localhost:${port}/en/    (English)`);
      console.log('Watching content/ and src/ — save a file to rebuild. Ctrl+C to stop.\n');
    });

  let timer = null;
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
        for (const client of clients) client.write('data: reload\n\n');
      } catch (error) {
        console.error(`\nBuild failed: ${error.message}\n`);
      }
    }, 120);
  };
  for (const dir of [SRC, CONTENT]) fs.watch(dir, { recursive: true }, rebuild);
}

/* ---------------------------------------------------------------------------
 * Command line
 * ------------------------------------------------------------------------- */
if (require.main === module) {
  const args = process.argv.slice(2);
  try {
    build();
  } catch (error) {
    console.error(`Build failed: ${error.message}`);
    process.exit(1);
  }
  if (args.includes('--serve')) {
    const portIndex = args.indexOf('--port');
    serve(portIndex > -1 ? Number(args[portIndex + 1]) : 8080);
  }
}

module.exports = { build };
