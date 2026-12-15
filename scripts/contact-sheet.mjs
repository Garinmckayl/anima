#!/usr/bin/env node
/**
 * scripts/contact-sheet.mjs
 * Puts chosen icons side by side, light and dark, large (250 px) and small (100 px), so you can check them at a glance.
 *
 *   node scripts/contact-sheet.mjs kidney podocyte neutrophil
 *   node scripts/contact-sheet.mjs --dir exports/icons --out exports/sheet.html --png kidney podocyte
 *
 * Build the icons first (node scripts/icons.mjs). --png also saves a screenshot, using Chrome or Edge if one is installed.
 */
import { writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); if (i < 0) return fallback; const v = args[i + 1]; args.splice(i, 2); return v; };
const png = args.includes('--png'); if (png) args.splice(args.indexOf('--png'), 1);
const dir = resolve(opt('--dir', 'exports/icons'));
const out = resolve(opt('--out', 'exports/contact-sheet.html'));
const ids = args;
if (!ids.length) { console.log('Usage: node scripts/contact-sheet.mjs [--dir exports/icons] [--out file.html] [--png] <icon ids...>'); process.exit(1); }
if (!existsSync(dir)) { console.log(`No icons in ${dir}. Run node scripts/icons.mjs first.`); process.exit(1); }

const find = (theme, id) => { for (const g of readdirSync(join(dir, theme))) { const f = join(dir, theme, g, `${id}.svg`); if (existsSync(f)) return f; } return null; };
const img = (theme, id, px) => { const f = find(theme, id); return f ? `<img style="width:${px}px;height:${px}px" src="${pathToFileURL(f)}">` : px > 150 ? `<i>missing ${id}</i>` : ''; };
const cell = (theme, id) => `<div class="c ${theme}"><b>${id}</b><br>${img(theme, id, 250)}${img(theme, id, 100)}</div>`;
writeFileSync(out, `<!doctype html><meta charset="utf-8"><title>Contact sheet</title><style>body{margin:0;font:12px Arial;background:#888;display:flex;flex-wrap:wrap;width:1760px}.c{width:416px;padding:6px;margin:2px}.light{background:#fff}.dark{background:#191c22;color:#e6e9ee}img{vertical-align:bottom;margin-right:8px}</style>${ids.map((id) => cell('light', id) + cell('dark', id)).join('')}`);
console.log(`wrote ${out}`);

if (png) {
  const rows = Math.ceil(ids.length / 2);
  const browsers = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'google-chrome', 'chromium', 'chromium-browser'].filter(Boolean);
  const shot = out.replace(/\.html$/i, '') + '.png';
  const ok = browsers.some((b) => spawnSync(b, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--hide-scrollbars', `--window-size=1760,${rows * 283 + 10}`, `--screenshot=${shot}`, pathToFileURL(out).href], { stdio: 'ignore' }).status === 0 && existsSync(shot));
  console.log(ok ? `wrote ${shot}` : 'No Chrome or Edge found: open the HTML file instead.');
}
