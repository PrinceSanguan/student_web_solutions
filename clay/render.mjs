// Renders the clay scenes into public/assets/clay, as a looping WebP and a still for each.
//   In an empty folder outside the project:  npm install claymation@1.7.0 three@0.162.0
//   Then:  node clay/render.mjs <that folder> [name ...]     no names renders everything
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const APPS = [
    'kara-okay',
    'radio-okay',
    'biyaherong-chess-coach',
    'pdf-okay',
    'kinig-okay',
    'pos-okay',
    'tsekmo',
    'seaman-okay',
    'ngiti-mo',
    'block-okay',
];
const SCENES = ['offers', 'salamat', 'systems', 'cat', 'jeepney'];

/** How far into the loop the still is taken, for scenes that start out empty. */
const STILL = { offers: 0.6, cat: 0.8, tsekmo: 0.7, 'pdf-okay': 0.7 };

const here = path.dirname(fileURLToPath(import.meta.url));
const [kit, ...names] = process.argv.slice(2);
if (!kit) throw new Error('Usage: node clay/render.mjs <folder with claymation installed> [name ...]');
const renderer = path.resolve(kit, 'node_modules/claymation/skills/claymation/scripts/render.mjs');
const out = path.resolve(here, '../public/assets/clay');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clay-'));
fs.mkdirSync(out, { recursive: true });

const run = (name) =>
    new Promise((resolve, reject) => {
        const scene = path.join(here, APPS.includes(name) ? 'apps.js' : `${name}.js`);
        const args = [renderer, scene, '--clear', '--frames', '--ss', '2', '--out', path.join(tmp, name)];
        const child = spawn(process.execPath, args, { env: { ...process.env, CLAY: name }, stdio: ['ignore', 'ignore', 'pipe'] });
        let log = '';
        child.stderr.on('data', (chunk) => (log += chunk));
        child.on('exit', (code) => (code ? reject(new Error(`${name}: ${log}`)) : resolve()));
    });

async function make(name) {
    await run(name);
    const dir = path.join(tmp, `${name}-frames`);
    const frames = fs
        .readdirSync(dir)
        .sort()
        .map((file) => path.join(dir, file));
    const delay = frames.map((_, i) => Math.round(((i + 1) * 1000) / 12) - Math.round((i * 1000) / 12));
    const loop = await sharp(frames, { join: { animated: true } })
        .webp({ quality: 62, alphaQuality: 70, effort: 5, loop: 0, delay })
        .toFile(path.join(out, `${name}.webp`));
    await sharp(frames[Math.floor((STILL[name] ?? 0) * frames.length)])
        .webp({ quality: 82 })
        .toFile(path.join(out, `${name}-still.webp`));
    console.log(`${name}: ${frames.length} frames, ${Math.round(loop.size / 1024)} KB`);
}

const queue = names.length ? names : [...SCENES, ...APPS];
try {
    await Promise.all(
        Array.from({ length: 4 }, async () => {
            for (let name = queue.shift(); name; name = queue.shift()) await make(name);
        }),
    );
} finally {
    fs.rmSync(tmp, { recursive: true, force: true });
}
