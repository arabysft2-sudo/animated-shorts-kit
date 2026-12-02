import {readdirSync} from 'node:fs';

const ids = `
airplane airport alley bank bedroom bunker campsite car castle cave cemetery construction courtroom desert downtown elevator factory farm forest garage gasstation grocery gym harbor hospital hotel island kitchen lab library mall market mountain museum office palace park police prison restaurant rooftop school sea snow spaceship stadium station street studio theater
`.trim().split(/\s+/);

const roster = new Set(ids);
if (ids.length !== 50 || roster.size !== 50) {
  throw new Error('Place stills require exactly 50 distinct ids');
}

// Drift guard: the roster must match the kit directories exactly.
const dirs = readdirSync(
  new URL('../code/src/engine/kits/', import.meta.url),
  {withFileTypes: true},
).filter((d) => d.isDirectory()).map((d) => d.name);
const kits = new Set(dirs);
const missing = dirs.filter((id) => !roster.has(id));
const stale = ids.filter((id) => !kits.has(id));
if (missing.length || stale.length) {
  throw new Error(`Roster drift: missing from roster=[${missing}], absent from kits/=[${stale}]`);
}

const args = process.argv.slice(2);
const [shard, total] = args.map(Number);
if (
  args.length !== 2 || !args.every((arg) => /^\d+$/.test(arg)) ||
  !Number.isSafeInteger(shard) || !Number.isSafeInteger(total) || shard >= total
) {
  throw new Error('Usage: node place-stills-shards.mjs <shard> <totalShards> (0 <= shard < totalShards)');
}

for (let i = shard; i < ids.length; i += total) console.log(ids[i]);
