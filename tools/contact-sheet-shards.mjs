import {readFileSync} from 'node:fs';

const ids = `
goldman woman man grandma youngman youngwoman shopper shopper2 kid magee preacher rancher cop
blind2_ines blind2_theo blind3_felix blind3_nora blind3_okafor blind4_rosa blind4_sam
blind5_lena blind5_mo blind6_bea blind6_otto blind_dot blind_gus boss bouncer
br_guy br_lena br_maya br_w1 br_w2 br_w3 br_w4 chef docs4_rider dotty engineer farmer
greta inspector mara nurse passenger pip postman proof_june proof_ray ruby
s4_big s4_chief s4_cook s4_diver1 s4_diver2 s4_kid s4_lt s4_navy s4_skipper s4_smuggler s4_wire
teen townsperson tycoon walter
`.trim().split(/\s+/);

const roster = new Set(ids);
if (ids.length !== 65 || roster.size !== 65) {
  throw new Error('Contact sheet requires exactly 65 distinct ids');
}

const source = readFileSync(
  new URL('../code/src/engine/chars/charparts.ts', import.meta.url),
  'utf8',
).replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');

const rhs = source.match(/\btype\s+Who\s*=\s*([^;]+);/)?.[1];
if (!rhs) throw new Error('Cannot find the Who union in charparts.ts');

const members = rhs.trim().replace(/^\|/, '').split('|').map((part) => {
  const literal = part.trim().match(/^(['"])([a-zA-Z0-9_]+)\1$/);
  if (!literal) throw new Error(`Unsupported Who union member: ${part.trim()}`);
  return literal[2];
});
const who = new Set(members);
const missing = members.filter((id) => !roster.has(id));
const stale = ids.filter((id) => !who.has(id));
if (missing.length || stale.length) {
  throw new Error(`Roster drift: missing from roster=[${missing}], absent from Who=[${stale}]`);
}

const args = process.argv.slice(2);
const [shard, total] = args.map(Number);
if (
  args.length !== 2 || !args.every((arg) => /^\d+$/.test(arg)) ||
  !Number.isSafeInteger(shard) || !Number.isSafeInteger(total) || shard >= total
) {
  throw new Error('Usage: node contact-sheet-shards.mjs <shard> <totalShards> (0 <= shard < totalShards)');
}

for (let i = shard; i < ids.length; i += total) console.log(ids[i]);
