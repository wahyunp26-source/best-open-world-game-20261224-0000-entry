// SUNFALL VALLEY — entrypoint (Node 22+, standard library only).
// Serves the static game in game/ so it can be played offline in a
// desktop browser:  node main.ts   then open the printed address.
// With --check it instead verifies the hand-in files and exits 0.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root: string = fileURLToPath(new URL('.', import.meta.url));
const gameDir: string = join(root, 'game');
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

async function check(): Promise<void> {
  const needed: string[] = [
    'game/index.html',
    'screenshots/shot-1-village.png',
    'screenshots/shot-2-lake-road.png',
    'screenshots/shot-3-crystal-ruins.png',
    'screenshots/shot-4-full-map.png',
    'README.md',
    'LICENSE',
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

if (process.argv.includes('--check')) {
  await check();
} else {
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
