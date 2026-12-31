// Test frames from one build: node src/claude-quick-write/stills.mjs <out dir> <part-frame>...   e.g. 3-340 4-110
import path from 'node:path'; import { bundle } from '@remotion/bundler'; import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
const [out, ...list] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve('src/claude-quick-write/index.tsx'), publicDir: path.resolve('public-claude-quick-write') });
const puppeteerInstance = await openBrowser('chrome');
for (const x of list) { const [p, f] = x.split('-').map(Number); const composition = await selectComposition({ serveUrl, id: `Part${p}`, puppeteerInstance }); await renderStill({ composition, serveUrl, frame: Math.min(f, composition.durationInFrames - 1), output: `${out}/${x}.png`, puppeteerInstance }); console.log(x, composition.durationInFrames); }
await puppeteerInstance.close({ silent: true }); process.exit(0);
