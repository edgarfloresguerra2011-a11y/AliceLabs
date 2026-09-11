/**
 * Post-build script: inline the CSS file into the HTML as a <style> tag.
 *
 * Why: Vite produces separate /assets/*.css files which work fine when served
 * via HTTP (Firebase Hosting) but may not apply in some file:// contexts
 * (e.g., agent-browser preview). Inlining the CSS makes the HTML fully
 * self-contained for both scenarios.
 *
 * The JS bundle stays external (192KB) — it's a module script and works fine.
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const htmlPath = join(distDir, 'index.html');

let html = readFileSync(htmlPath, 'utf8');

// Find the CSS link tag: <link rel="stylesheet" crossorigin href="./assets/index-XXXX.css">
const cssLinkRegex = /<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+\.css)"/;
const match = html.match(cssLinkRegex);
if (!match) {
  console.log('No CSS link tag found — already inlined?');
  process.exit(0);
}

const cssHref = match[1];
const cssPath = join(distDir, cssHref.replace(/^\.\//, ''));
const cssContent = readFileSync(cssPath, 'utf8');

console.log(`Inlining CSS: ${cssHref} (${cssContent.length} bytes)`);

// Replace the <link> tag with a <style> tag containing the CSS content
html = html.replace(
  cssLinkRegex,
  `<style>\n${cssContent}\n  </style>`
);

writeFileSync(htmlPath, html);
console.log('HTML updated.');

// Optionally remove the now-orphaned CSS file
const assetsDir = join(distDir, 'assets');
const remaining = readdirSync(assetsDir).filter(f => f.endsWith('.css'));
if (remaining.length === 0) {
  console.log('No CSS files remain in assets/ (already removed).');
} else {
  console.log(`CSS files remaining in assets/: ${remaining.join(', ')}`);
  // Note: keeping the CSS file doesn't hurt; it's just unused.
}
