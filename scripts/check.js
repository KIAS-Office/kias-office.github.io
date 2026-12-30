#!/usr/bin/env node
/**
 * Checks the built site in ./dist (run `npm run build` first, or use `npm test`):
 *   - every internal link, image and script points to a file that exists
 *   - every "#section" link points to an id that exists on the target page
 *   - every page has one <h1>, a <title>, a description and a lang attribute
 *   - the Korean and English versions of a page contain the same sections (ids)
 *   - content/ still contains sample values (listed as a reminder, not an error)
 *
 * No dependencies. Exit code 1 when something is broken.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'dist');
const site = require(path.join(ROOT, 'content', 'site.js'));

if (!fs.existsSync(OUT)) {
  console.error('dist/ not found. Run "npm run build" first.');
  process.exit(1);
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

const pages = walk(OUT).filter((file) => file.endsWith('.html'));
const idsByFile = new Map();
const htmlByFile = new Map();

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  htmlByFile.set(file, html);
  idsByFile.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])));
}

const errors = [];
const rel = (file) => path.relative(OUT, file).replace(/\\/g, '/');
// Address of the site on its domain: '/' or '/repo/'. Root-absolute links (404 page) start with it.
const sitePath = new URL(site.url).pathname.replace(/\/?$/, '/');
let linkCount = 0;

for (const file of pages) {
  const html = htmlByFile.get(file);
  const page = rel(file);

  // Structure
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${page}: expected one <h1>, found ${h1}`);
  if (!/<html lang="[a-z-]+"/.test(html)) errors.push(`${page}: <html> has no lang attribute`);
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${page}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${page}: missing meta description`);

  // Duplicate ids
  const seen = new Set();
  for (const match of html.matchAll(/\sid="([^"]+)"/g)) {
    if (seen.has(match[1])) errors.push(`${page}: id "${match[1]}" is used more than once`);
    seen.add(match[1]);
  }

  // Links and assets
  for (const match of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const target = match[1].replace(/&amp;/g, '&');
    if (!target || /^(https?:|mailto:|tel:|data:|javascript:)/.test(target)) continue;
    linkCount += 1;

    const [beforeHash, hash] = target.split('#');
    const pathname = beforeHash.split('?')[0];
    let targetFile = file;
    if (pathname) {
      targetFile = pathname.startsWith('/')
        ? path.join(OUT, pathname.startsWith(sitePath) ? pathname.slice(sitePath.length) : pathname)
        : path.resolve(path.dirname(file), pathname);
      if (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory()) targetFile = path.join(targetFile, 'index.html');
      if (!fs.existsSync(targetFile)) {
        errors.push(`${page}: link to missing file "${target}"`);
        continue;
      }
    }
    if (hash && targetFile.endsWith('.html')) {
      const ids = idsByFile.get(targetFile);
      if (ids && !ids.has(hash)) errors.push(`${page}: "${target}" points to a section that does not exist`);
    }
  }
}

// Language parity: the same page in every language should offer the same sections.
const [first, ...others] = site.languages;
for (const file of pages) {
  const page = rel(file);
  if (page.includes('/')) continue; // only start from default-language pages at the root
  const baseIds = idsByFile.get(file);
  for (const language of others) {
    const twin = path.join(OUT, language.dir, page);
    if (!fs.existsSync(twin)) {
      errors.push(`${page}: no ${language.code} version (${language.dir}/${page})`);
      continue;
    }
    const twinIds = idsByFile.get(twin);
    for (const id of baseIds) if (!twinIds.has(id)) errors.push(`${language.dir}/${page}: section "${id}" exists in ${first.code} but not in ${language.code}`);
    for (const id of twinIds) if (!baseIds.has(id)) errors.push(`${page}: section "${id}" exists in ${language.code} but not in ${first.code}`);
  }
}

// Reminder: sample values that are still in content/
const samples = [];
for (const name of fs.readdirSync(path.join(ROOT, 'content'))) {
  if (!name.endsWith('.js')) continue;
  const text = fs.readFileSync(path.join(ROOT, 'content', name), 'utf8');
  const marks = (text.match(/PLACEHOLDER/g) || []).length;
  if (marks) samples.push(`content/${name} (${marks})`);
}

console.log(`Checked ${pages.length} pages and ${linkCount} links.`);
if (samples.length) console.log(`Still marked PLACEHOLDER: ${samples.join(', ')}`);
if (!site.indexable) console.log('site.indexable is false: the site is hidden from search engines until you set it to true.');

if (errors.length) {
  console.error(`\n${errors.length} problem${errors.length === 1 ? '' : 's'} found:`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log('No broken links or missing sections.');
