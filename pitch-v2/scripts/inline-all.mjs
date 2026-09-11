/**
 * Post-build script: inline CSS AND JS bundles into the HTML as a single
 * self-contained file.
 *
 * Why: Vite produces separate /assets/*.{css,js} files which work fine when
 * served via HTTP (Firebase Hosting) but break under file:// because:
 *   - ES modules have strict CORS requirements under file:// scheme.
 *   - Some browsers' file:// handling also breaks <link rel="stylesheet">
 *     for non-same-origin (different directory) stylesheets.
 *
 * Inlining both produces a single HTML file that works in ALL contexts:
 * Firebase Hosting, local file:// preview, agent-browser headless, etc.
 *
 * The JS is wrapped in <script type="module"> since Vite emits ES modules.
 */

import { readFileSync, writeFileSync, readdirSync, unlinkSync, rmdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const htmlPath = join(distDir, 'index.html');

let html = readFileSync(htmlPath, 'utf8');

// ── Inline CSS ─────────────────────────────────────────────────────
const cssLinkRegex = /<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+\.css)"/;
const cssMatch = html.match(cssLinkRegex);
if (cssMatch) {
  const cssHref = cssMatch[1];
  const cssPath = join(distDir, cssHref.replace(/^\.\//, ''));
  const cssContent = readFileSync(cssPath, 'utf8');
  console.log(`Inlining CSS: ${cssHref} (${cssContent.length} bytes)`);
  html = html.replace(cssLinkRegex, `<style>\n${cssContent}\n  </style>`);
}

// ── Inline JS ──────────────────────────────────────────────────────
// Vite emits the bundle as an ES module, but the final bundle is a self-contained
// IIFE (no real import/export statements). We inline it as a regular script
// (no `type="module"`) so it executes immediately and works under file://
// where ES modules have stricter CORS requirements.
const jsScriptRegex = /<script\s+type="module"\s+crossorigin\s+src="([^"]+\.js)"><\/script>/;
const jsMatch = html.match(jsScriptRegex);
if (jsMatch) {
  const jsHref = jsMatch[1];
  const jsPath = join(distDir, jsHref.replace(/^\.\//, ''));
  const jsContent = readFileSync(jsPath, 'utf8');
  console.log(`Inlining JS: ${jsHref} (${jsContent.length} bytes)`);
  // Use a regular (non-module) script so it works under file:// as well as HTTP.
  html = html.replace(jsScriptRegex, `<script>\n${jsContent}\n  </script>`);
}

writeFileSync(htmlPath, html);
console.log(`HTML updated. Final size: ${html.length} bytes`);

// Cleanup: remove orphaned asset files
const assetsDir = join(distDir, 'assets');
try {
  const files = readdirSync(assetsDir);
  for (const f of files) {
    if (f.endsWith('.css') || f.endsWith('.js')) {
      unlinkSync(join(assetsDir, f));
      console.log(`Removed orphaned asset: ${f}`);
    }
  }
  // Try to remove empty assets dir
  if (readdirSync(assetsDir).length === 0) {
    rmdirSync(assetsDir);
    console.log('Removed empty assets/ directory.');
  }
} catch (e) {
  console.log(`Cleanup note: ${e.message}`);
}
