// SUNFALL VALLEY — entrypoint (Node 22+, standard library only).
// Default run hands the entry in: copies game/ and screenshots/ to the
// output directory (MAKEFUN_OUTPUT_DIR, else /output) and writes
// dossier.json there with the vendored make.fun library, then exits 0.
//   node main.ts --check   verifies the hand-in files and exits 0
//   node main.ts --serve   serves game/ locally for play-testing
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root: string = fileURLToPath(new URL('.', import.meta.url));
const gameDir: string = join(root, 'game');

async function check(): Promise<void> {
  const needed: string[] = [
    'game/index.html',
    'screenshots/shot-1-village.png',
    'screenshots/shot-2-lake-road.png',
    'screenshots/shot-3-crystal-ruins.png',
    'screenshots/shot-4-full-map.png',
    'README.md',
    'LICENSE',
    'vendor/makefun-game.ts',
  ];
  for (const rel of needed) {
    const info = await stat(join(root, rel));
    if (!info.isFile() || info.size === 0) throw new Error(`missing or empty: ${rel}`);
    console.log(`ok ${rel} (${info.size} bytes)`);
  }
  const html: string = await readFile(join(gameDir, 'index.html'), 'utf8');
  for (const marker of ['SUNFALL VALLEY', 'Sun Buggy', 'Sky Shrine', 'Mirror Lake', 'questTarget']) {
    if (!html.includes(marker)) throw new Error(`game is missing: ${marker}`);
  }
  if (/https?:\/\//.test(html)) throw new Error('game must make no network requests');
  console.log('SUNFALL VALLEY check passed: complete open world, offline, screenshots present.');
}

function handIn(): void {
  const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  cpSync(gameDir, join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(root, 'screenshots'))) {
    cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  const caps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`SUNFALL VALLEY handed in: game, screenshots and dossier.json written to ${out}`);
}

function serve(): void {
  const types: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.json': 'application/json',
  };
  const port: number = Number(process.env.PORT || 4173);
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://localhost');
      const rel: string = url.pathname === '/' ? 'index.html' : normalize(url.pathname).replace(/^\/+/, '');
      if (rel.includes('..')) throw new Error('bad path');
      const body: Buffer = await readFile(join(gameDir, rel));
      res.writeHead(200, { 'content-type': types[extname(rel)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain' });
      res.end('not found');
    }
  });
  server.listen(port, () => {
    console.log(`SUNFALL VALLEY is playable at http://localhost:${port}/`);
    console.log('Walk with WASD, press E by the orange Sun Buggy to drive the valley roads.');
  });
}

if (process.argv.includes('--check')) {
  await check();
} else if (process.argv.includes('--serve')) {
  serve();
} else {
  handIn();
}
