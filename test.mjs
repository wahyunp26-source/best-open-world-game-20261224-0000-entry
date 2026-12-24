// Hand-in checks for SUNFALL VALLEY. Run: node test.mjs
import { readFileSync, statSync } from 'node:fs';
import assert from 'node:assert';

const html = readFileSync(new URL('./game/index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('./main.ts', import.meta.url), 'utf8');

// The brief: a map, a character, a route, landmarks, a task, foot or vehicle.
for (const marker of [
  'drawMinimap',        // map + full map
  'drawPerson',         // character + villagers
  'drawRoute',          // golden quest route
  'Sunfall Village', 'Mirror Lake', 'Crystal Ruins', 'Sky Shrine',
  'Ember Forge', 'Windmill Hill', 'Lantern Harbor', 'Whisper Grove',
  'QUESTS', 'questTarget',           // the task
  'Sun Buggy', 'buggy.occupied',     // cross by vehicle
  "keys['shift']",                   // ...or sprint on foot
  'shards', 'interact', 'swing',
]) assert.ok(html.includes(marker), `game is missing: ${marker}`);

// Offline: the game itself must make no network request.
assert.ok(!/https?:\/\//.test(html), 'game must not reference the network');
assert.ok(!html.includes('fetch('), 'game must not fetch');

// Eight shards, eight landmarks, five villagers, seven roads.
assert.equal((html.match(/taken:false/g) || []).length, 8, 'exactly 8 shards');
assert.equal((html.match(/\{id:'/g) || []).length, 8, 'exactly 8 landmarks');
assert.equal((html.match(/line:'/g) || []).length, 5, 'exactly 5 villagers');

// Entrypoint is stdlib Node plus the vendored make.fun dossier library.
assert.ok(main.includes("from 'node:http'"), 'main.ts serves with node:http');
assert.ok(main.includes("from './vendor/makefun-game.ts'"), 'main.ts hands in via vendor');
assert.ok(!/from '(?!node:|\.\/vendor\/)/.test(main), 'main.ts imports stdlib + vendor only');

// Screenshots are real, non-trivial PNG renders.
for (const name of [
  'shot-1-village.png', 'shot-2-lake-road.png',
  'shot-3-crystal-ruins.png', 'shot-4-full-map.png',
]) {
  const path = new URL(`./screenshots/${name}`, import.meta.url);
  const size = statSync(path).size;
  assert.ok(size > 20000, `${name} looks blank (${size} bytes)`);
  const head = readFileSync(path).subarray(0, 8);
  assert.deepEqual([...head], [137, 80, 78, 71, 13, 10, 26, 10], `${name} is a PNG`);
}

console.log('All SUNFALL VALLEY checks passed.');
