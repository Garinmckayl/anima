#!/usr/bin/env node
/**
 * scripts/export-pub.mjs
 * Export Anima figures (.ani or --light .html) to:
 *   1. Clean light-mode .svg (for Inkscape/Illustrator & PowerPoint 365)
 *   2. 300 DPI .png (for manuscripts & print)
 *   3. Two-pass palette-optimized .gif (for PowerPoint/slides via --video)
 *
 * Zero external dependencies. Works on Windows, macOS and Linux (uses spawnSync argument arrays).
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = {
    input: null,
    outDir: path.join(REPO_ROOT, 'exports'),
    name: null,
    dpi: 300,
    time: 0,
    video: null,
    fps: 15,
    gifWidth: 1280,
    transparent: false,
  };

  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--') && !args.input) {
      args.input = a;
    } else if (a === '--out' && argv[i + 1]) {
      args.outDir = argv[++i];
    } else if (a === '--name' && argv[i + 1]) {
      args.name = argv[++i];
    } else if (a === '--dpi' && argv[i + 1]) {
      args.dpi = Number(argv[++i]);
    } else if (a === '--time' && argv[i + 1]) {
      args.time = Number(argv[++i]);
    } else if (a === '--video' && argv[i + 1]) {
      args.video = argv[++i];
    } else if (a === '--fps' && argv[i + 1]) {
      args.fps = Number(argv[++i]);
    } else if (a === '--gif-width' && argv[i + 1]) {
      args.gifWidth = Number(argv[++i]);
    } else if (a === '--transparent') {
      args.transparent = true;
    } else if (a === '--help' || a === '-h') {
      printHelp();
      process.exit(0);
    }
  }
  return args;
}

function printHelp() {
  console.log(`
Usage:
  node scripts/export-pub.mjs <input.ani | input-light.html> [options]

Options:
  --out <dir>         Output directory (default: ./exports)
  --name <basename>   Base filename for outputs (default: input filename)
  --dpi <number>      Raster PNG DPI (default: 300)
  --time <seconds>    Timestamp for .ani static render (default: 0)
  --transparent       Transparent PNG background (for slides)
  --video <file.mp4>  Optional video to convert into a palette-optimized .gif
  --fps <number>      GIF frame rate (default: 15)
  --gif-width <px>    GIF width in pixels, height auto (default: 1280)
`);
}

function run(cmd, cmdArgs, label) {
  const res = spawnSync(cmd, cmdArgs, { stdio: 'inherit', windowsHide: true });
  if (res.error) {
    throw new Error(`${label} failed to launch (${cmd}): ${res.error.message}`);
  }
  if (res.status !== 0) {
    throw new Error(`${label} exited with code ${res.status}`);
  }
}

function findExecutable(candidates) {
  for (const c of candidates) {
    if (c.includes(path.sep) || c.includes('/')) {
      if (fs.existsSync(c)) return c;
    } else {
      const check = spawnSync(process.platform === 'win32' ? 'where' : 'which', [c], {
        encoding: 'utf8',
        windowsHide: true,
      });
      if (check.status === 0 && check.stdout.trim()) {
        return check.stdout.trim().split(/\r?\n/)[0];
      }
    }
  }
  return null;
}

/**
 * Extract a clean standalone SVG from a built Anima HTML page.
 */
function extractSvgFromHtml(htmlPath, outSvgPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');

  const svgMatch = html.match(/<svg\b[^>]*>[\s\S]*?<\/svg>/i);
  if (!svgMatch) {
    throw new Error(`No <svg> element found inside ${htmlPath}`);
  }

  let svg = svgMatch[0];

  // Ensure XML namespace exists for Inkscape / PowerPoint
  if (!/xmlns=/.test(svg)) {
    svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  // Pull inline <style> blocks so CSS variables and light-theme tokens resolve
  const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((m) => m[1])
    .join('\n');

  const printOverrides = `
    /* Strip interactive chrome for publication/slide SVG */
    .controls, .hint, .readout-controls, button { display: none !important; }
    text { font-family: Arial, Helvetica, sans-serif; }
  `;

  if (styles.trim()) {
    svg = svg.replace(
      /(<svg\b[^>]*>)/i,
      `$1\n<style><![CDATA[\n${styles}\n${printOverrides}\n]]></style>\n`
    );
  }

  fs.writeFileSync(outSvgPath, svg, 'utf8');
}

/**
 * Parse width/height from an SVG's viewBox or attributes.
 */
function getSvgDimensions(svgPath) {
  const svg = fs.readFileSync(svgPath, 'utf8');
  const vb = svg.match(/viewBox\s*=\s*["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*["']/i);
  if (vb) {
    return { width: Math.ceil(Number(vb[1])), height: Math.ceil(Number(vb[2])) };
  }
  const w = svg.match(/\bwidth\s*=\s*["']([\d.]+)/i);
  const h = svg.match(/\bheight\s*=\s*["']([\d.]+)/i);
  return {
    width: w ? Math.ceil(Number(w[1])) : 1200,
    height: h ? Math.ceil(Number(h[1])) : 800,
  };
}

/**
 * Export 300 DPI PNG via Inkscape (preferred) or headless Chrome/Edge fallback.
 */
function exportPng(svgPath, outPngPath, dpi, transparent) {
  const inkscape = findExecutable([
    'inkscape',
    'C:\\Program Files\\Inkscape\\bin\\inkscape.exe',
    'C:\\Program Files (x86)\\Inkscape\\bin\\inkscape.exe',
    '/Applications/Inkscape.app/Contents/MacOS/inkscape',
  ]);

  if (inkscape) {
    console.log(`Rendering ${dpi} DPI PNG via Inkscape...`);
    const inkArgs = [
      svgPath,
      '--export-type=png',
      `--export-dpi=${dpi}`,
      `--export-filename=${outPngPath}`,
    ];
    if (!transparent) {
      inkArgs.push('--export-background=#ffffff', '--export-background-opacity=1');
    }
    run(inkscape, inkArgs, 'Inkscape PNG export');
    return;
  }

  const browser = findExecutable([
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    'chrome',
    'msedge',
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
  ]);

  if (!browser) {
    console.warn('Warning: Neither Inkscape nor Chrome/Chromium/Edge was found. Skipping PNG export.');
    return;
  }

  console.log(`Rendering ${dpi} DPI PNG via headless browser (${path.basename(browser)})...`);
  const { width, height } = getSvgDimensions(svgPath);
  const scale = Number((dpi / 96).toFixed(3)); // 300 DPI / 96 CSS DPI = 3.125x

  const tmpHtml = path.join(os.tmpdir(), `anima-export-${Date.now()}.html`);
  const svgContent = fs.readFileSync(svgPath, 'utf8');
  const bg = transparent ? 'transparent' : '#ffffff';

  fs.writeFileSync(
    tmpHtml,
    `<!doctype html>
<html data-theme="light">
<head><meta charset="utf-8"><style>
  html, body { margin: 0; padding: 0; background: ${bg}; overflow: hidden; }
  svg { display: block; width: ${width}px; height: ${height}px; }
</style></head>
<body class="iso" data-theme="light">${svgContent}</body>
</html>`,
    'utf8'
  );

  try {
    const browserArgs = [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      `--window-size=${width},${height}`,
      `--force-device-scale-factor=${scale}`,
      `--screenshot=${outPngPath}`,
      pathToFileURL(tmpHtml).href,
    ];
    if (transparent) {
      browserArgs.splice(3, 0, '--default-background-color=00000000');
    }
    run(browser, browserArgs, 'Headless browser PNG export');
  } finally {
    if (fs.existsSync(tmpHtml)) fs.unlinkSync(tmpHtml);
  }
}

/**
 * Two-pass palette-optimized GIF export using ffmpeg.
 */
function exportGif(videoPath, outGifPath, fps, width) {
  const ffmpeg = findExecutable(['ffmpeg']);
  if (!ffmpeg) {
    throw new Error('ffmpeg not found on PATH. Cannot export GIF.');
  }

  const palettePath = path.join(os.tmpdir(), `anima-palette-${Date.now()}.png`);
  const filterBase = `fps=${fps},scale=${width}:-1:flags=lanczos`;

  console.log(`Generating 2-pass palette-optimized GIF (${fps} fps, ${width}px wide)...`);
  try {
    run(
      ffmpeg,
      ['-y', '-i', videoPath, '-vf', `${filterBase},palettegen=stats_mode=diff`, palettePath],
      'ffmpeg palettegen'
    );
    run(
      ffmpeg,
      [
        '-y',
        '-i',
        videoPath,
        '-i',
        palettePath,
        '-lavfi',
        `${filterBase} [x]; [x][1:v] paletteuse=dither=bayer:bayer_scale=3`,
        outGifPath,
      ],
      'ffmpeg paletteuse'
    );
  } finally {
    if (fs.existsSync(palettePath)) fs.unlinkSync(palettePath);
  }
}

// --- Main ---
const args = parseArgs(process.argv);
if (!args.input) {
  printHelp();
  process.exit(1);
}

const inputPath = path.resolve(args.input);
if (!fs.existsSync(inputPath)) {
  console.error(`Input file not found: ${inputPath}`);
  process.exit(1);
}

fs.mkdirSync(args.outDir, { recursive: true });
const baseName = args.name || path.basename(inputPath, path.extname(inputPath));
const outSvg = path.join(args.outDir, `${baseName}.svg`);
const outPng = path.join(args.outDir, `${baseName}_${args.dpi}dpi.png`);
const outGif = path.join(args.outDir, `${baseName}.gif`);

const ext = path.extname(inputPath).toLowerCase();

if (ext === '.ani') {
  console.log('Rendering clean light-mode SVG via .ani CLI...');
  const aniCli = path.join(REPO_ROOT, 'ani', 'bin', 'ani.js');
  run(
    process.execPath,
    [aniCli, 'render', inputPath, '--theme', 'light', '--time', String(args.time), '--out', outSvg],
    '.ani SVG render'
  );
} else if (ext === '.html' || ext === '.htm') {
  console.log('Extracting clean light-mode SVG from HTML...');
  extractSvgFromHtml(inputPath, outSvg);
} else {
  console.error(`Unsupported input type "${ext}". Provide a .ani or .html file.`);
  process.exit(1);
}

exportPng(outSvg, outPng, args.dpi, args.transparent);

if (args.video) {
  const videoPath = path.resolve(args.video);
  if (!fs.existsSync(videoPath)) {
    console.error(`Video file not found: ${videoPath}`);
    process.exit(1);
  }
  exportGif(videoPath, outGif, args.fps, args.gifWidth);
}

console.log('\nExport complete:');
console.log(`  SVG: ${outSvg}`);
if (fs.existsSync(outPng)) console.log(`  PNG: ${outPng}`);
if (args.video && fs.existsSync(outGif)) console.log(`  GIF: ${outGif}`);