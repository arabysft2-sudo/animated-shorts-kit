import * as fs from 'node:fs';
import * as path from 'node:path';
import { HAND52 } from './convert52-handtable';

type Tag = 'JSON' | 'MAPPED' | 'PROSE' | 'DEFAULT';
type Value = string | number | boolean;
type Field = { value: Value; tag: Tag; evidence: string };
type Fields = Record<string, Field>;
type Ref = { p: string; v: any };

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const own = (o: any, k: string) => o != null && Object.prototype.hasOwnProperty.call(o, k);
const dict = <T>(): Record<string, T> => Object.create(null);
const object = (x: any) => x !== null && typeof x === 'object' && !Array.isArray(x);
const q = (x: any): string => JSON.stringify(x);
const read = (p: string) => fs.readFileSync(p, 'utf8');
const sorted = (xs: Iterable<string>) => [...xs].sort();
const same = (a: Iterable<string>, b: Iterable<string>) => q(sorted(a)) === q(sorted(b));
const base = 'goldman woman man grandma youngman youngwoman shopper shopper2 kid magee preacher rancher cop'.split(' ');
const neutral = { w: 1, h: 0.98, jaw: 0.05, sq: 2.1, sk: 0, lean: 0, tilt: 0 };
const hairColours: Record<string, string> = {
  brown: '#563727', dark: '#2e2429', black: '#262027', grey: '#807872',
  silver: '#a79a9c', white: '#f2ece5', blond: '#d5b979', red: '#7c4628',
  ginger: '#b0582c', auburn: '#6e3226', boss: '#493c44',
};
const beardColours: Record<string, string> = {
  brown: '#563727', dark: '#2e2429', black: '#262027', grey: '#d7cec6',
  white: '#f2ece5', blond: '#d5b979', red: '#7c4628', ginger: '#b0582c',
};
const hairMap: Record<string, string> = {
  bob: 'bob', bun: 'bun', short: 'part', lobe: 'bob', curly: 'wave', messy: 'wave',
  long: 'wave', buzz: 'slick', fringe: 'part', ponytail: 'ponytail', bald: 'bald',
  bald_sides: 'bald_sides', pigtails: 'pigtails',
};
const hatMap: Record<string, string> = {
  ballcap: 'cap', flatcap: 'cap', hickory: 'cap', bowler: 'fedora', tophat: 'fedora',
  strawhat: 'boater', chef: 'chef', officer: 'officer', diver: 'diver', beanie: 'beanie',
  headscarf: 'headscarf', headband: 'headband',
};
const hex = (v: any) => typeof v === 'string' && /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(v);
const describe = (f: Field) => `${f.tag} — ${f.evidence}`;
const safeLine = (s: string) => s.replace(/[\r\n\u2028\u2029]/g, ' ');
function values(f: Fields) {
  return Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.value]));
}
function leaves(v: any, p = ''): Ref[] {
  if (v === null || typeof v !== 'object' || !Object.keys(v).length) return [{ p, v }];
  return Object.entries(v).flatMap(([k, x]) =>
    leaves(x, Array.isArray(v) ? `${p}[${k}]` : p ? `${p}.${k}` : k));
}

// Intentionally accept only literal unions and the kit's flat literal tables.
// A change to their grammar is a migration review, not a reason to append blindly.
function uniqueMatch(text: string, re: RegExp, label: string) {
  const hits = Array.from(text.matchAll(re));
  check(hits.length === 1, `${label}: expected one anchor, found ${hits.length}`);
  return hits[0];
}
function literals(body: string, label: string) {
  const list = body.trim().replace(/^\|\s*/, '').split('|').map(s => {
    const m = /^\s*(['"])([\w-]+)\1\s*$/.exec(s);
    check(m, `${label}: not a literal union: ${s}`);
    return m[2];
  });
  check(new Set(list).size === list.length, `${label}: duplicate literal`);
  return list;
}
function union(text: string, name: string) {
  const m = uniqueMatch(text,
    new RegExp(`^(?:export\\s+)?type\\s+${name}\\s*=\\s*([^;]+);`, 'gm'), name);
  return { ids: literals(m[1], name), end: m.index! + m[0].length - 1 };
}
function table(text: string, name: string, type: string) {
  const m = uniqueMatch(text, new RegExp(
    `^(?:export\\s+)?const\\s+${name}\\s*:\\s*Record\\s*<\\s*Who\\s*,\\s*${type}\\s*>\\s*=\\s*\\{`, 'gm'), name);
  const start = m.index! + m[0].length;
  const end = /^[ \t]*\};[ \t]*(?:\/\/[^\r\n]*)?\r?$/m.exec(text.slice(start));
  check(end, `${name}: missing closing anchor`);
  const body = text.slice(start, start + end.index).replace(/\/\/[^\r\n]*/g, '');
  const entry = /\s*(?:'([\w-]+)'|"([\w-]+)"|(\w+))\s*:\s*\{[^{}]*\}\s*(,|(?=\s*$))/gy;
  const ids: string[] = [];
  let pos = 0;
  while (body.slice(pos).trim()) {
    entry.lastIndex = pos;
    const hit = entry.exec(body);
    check(hit, `${name}: unexpected entry syntax near ${body.slice(pos, pos + 80)}`);
    ids.push(hit[1] ?? hit[2] ?? hit[3]);
    pos = entry.lastIndex;
  }
  check(new Set(ids).size === ids.length, `${name}: duplicate key`);
  return { ids, end: start + end.index, comma: !body.trimEnd().endsWith(',') };
}
function inspect(text: string, expected: string[]) {
  const who = union(text, 'Who');
  const look = table(text, 'LOOKS', 'Look');
  const shape = table(text, 'SHAPES', 'Shape');
  for (const [key, ids] of [['Who', who.ids], ['LOOKS', look.ids], ['SHAPES', shape.ids]] as const)
    check(same(ids, expected), `${key}: expected exactly ${expected.length} distinct code IDs; got ${ids.join(', ')}`);
  const hairs = union(text, 'HairStyle').ids;
  const hats = union(text, 'HatKind').ids;
  const outfits = union(text, 'Outfit').ids;
  const lookType = uniqueMatch(text, /^export\s+type\s+Look\s*=\s*\{([^{}]*)\}\s*;/gm, 'Look');
  const beard = uniqueMatch(lookType[1], /\bbeard\s*\?\s*:\s*([^;]+);/g, 'Look.beard');
  const beards = literals(beard[1], 'Look.beard');
  for (const k of Object.values(hairMap)) check(hairs.includes(k), `HairStyle missing ${k}`);
  for (const k of Object.values(hatMap)) check(hats.includes(k), `HatKind missing ${k}`);
  for (const k of ['full', 'stubble', 'goatee', 'walrus']) check(beards.includes(k), `Look.beard missing ${k}`);
  return { who, look, shape, hats, hairs, outfits };
}

function convert(id: string, s: any, tiers: ReturnType<typeof inspect>[]) {
  check(object(s), `${id}: expected spec object`);
  const h = own(HAND52, id) ? HAND52[id] : {};
  const look: Fields = dict(), shape: Fields = dict(), catalog: Fields = dict();
  const notes: string[] = [], unresolved: string[] = [];
  const seen = new Set<string>();
  const all = leaves(s);
  const note = (x: string) => { notes.push(x); };
  const at = (p: string): Ref | undefined => {
    const v = p.replace(/\[(\d+)\]/g, '.$1').split('.').reduce((o, k) => own(o, k) ? o[k] : undefined, s);
    return v == null ? undefined : { p, v };
  };
  const first = (...ps: string[]) => ps.map(at).find(Boolean);
  const put = (k: string, value: Value, tag: Tag, evidence: string) => {
    look[k] = { value, tag, evidence };
  };
  const direct = (k: string, r: Ref) => {
    seen.add(r.p);
    put(k, r.v, 'JSON', `${r.p} = ${q(r.v)}`);
  };
  const mapped = (k: string, r: Ref, v: Value, rule: string) => {
    seen.add(r.p);
    put(k, v, 'MAPPED', `${r.p} = ${q(r.v)}; ${rule}`);
  };
  const hand = (k: keyof typeof h, tag: Tag = 'PROSE') => {
    const v = h[k];
    if (typeof v !== 'string' && typeof v !== 'number' && typeof v !== 'boolean') return false;
    put(k, v, tag, `HAND52[${q(id)}].${k} = ${q(v)}`);
    return true;
  };
  const required = (k: string, why: string) => { unresolved.push(`${k}: ${why}`); };
  put('skin', '#f2d6bd', 'DEFAULT', 'no source skin; kit conversion skin');
  const hair = at('hair.colour');
  if (hair && hex(hair.v)) direct('hair', hair);
  else if (hair && own(hairColours, hair.v)) mapped('hair', hair, hairColours[hair.v], 'hair.js COLOURS');
  else if (hair) required('hair', `unknown hair.js colour ${q(hair.v)}`);
  else if (at('head.hairDark')) direct('hair', at('head.hairDark')!);
  else if (!hand('hair', 'DEFAULT'))
    put('hair', '#2a1f1a', 'DEFAULT', 'no hair.colour or head.hairDark; documented missing-hair swatch');

  const style = at('hair.style');
  if (!hand('hairStyle')) {
    if (!style) put('hairStyle', 'part', 'DEFAULT', 'legacy/absent hair.style; documented part fallback');
    else if (own(hairMap, style.v)) mapped('hairStyle', style, hairMap[style.v], 'hair style conversion table');
    else required('hairStyle', `unsupported ${q(style.v)}`);
  }

  const hat = at('hat.kind');
  if (hat?.v === 'none') {
    seen.add(hat.p);
    note('hat.kind = "none": omit hat.');
  } else if (hat || h.hat) {
    if (!hand('hat') && hat) {
      if (own(hatMap, hat.v)) mapped('hat', hat, hatMap[hat.v], 'hat painter conversion table');
      else required('hat', `unsupported ${q(hat.v)}`);
    }
    if (hat && h.hat) {
      seen.add(hat.p);
      look.hat.evidence += ` for ${hat.p} = ${q(hat.v)}`;
    }
    const swatch = (...keys: string[]) => first(...keys.flatMap(k => [`hat.params.${k}`, `hat.${k}`]));
    const col = hat?.v === 'diver' ? swatch('shell', 'crown', 'crownLit') : swatch('crown', 'crownLit', 'shell');
    const band = hat?.v === 'diver' ? swatch('trim', 'band') : swatch('band', 'bill', 'trim', 'cuff');
    if (col) direct('hatCol', col); else hand('hatCol');
    if (band) direct('hatBand', band); else hand('hatBand');
    const pom = at('hat.pom');
    if (hat?.v === 'beanie' && pom?.v === true) put('pom', true, 'MAPPED', 'hat.pom = true; beanie pompom');
    const backwards = at('hat.backwards');
    if (backwards?.v === true) put('backwards', true, 'MAPPED', 'hat.backwards = true; backwards cap');
    if (hat?.v === 'hickory') note('hickory.js uses cap.js; stripe pattern lost.');
    if (look.hat?.value === 'cap' && look.hatBand) note('Cap painter ignores hatBand; peak uses hatCol.');
  }

  const layers: { name: string; colour?: Ref }[] = [];
  const lr = first('torso.layers', 'torso.outfit.layers') ??
    (Array.isArray(s.torso?.outfit) ? at('torso.outfit') : undefined);
  if (lr && (object(lr.v) || Array.isArray(lr.v))) {
    for (const [key, v] of Object.entries<any>(lr.v)) {
      const p = Array.isArray(lr.v) ? `${lr.p}[${key}]` : `${lr.p}.${key}`;
      layers.push({
        name: String(v?.t ?? v?.kind ?? v?.type ?? v?.name ?? key).toLowerCase(),
        colour: hex(v) ? at(p) : first(`${p}.colour`, `${p}.color`, `${p}.col`),
      });
    }
  }
  const layer = (names: string[]) => layers.find(l => names.includes(l.name))?.colour;
const doc = all.filter(r =>
    /^_doc(?:$|\.|\[)/.test(r.p) && typeof r.v === 'string' && r.v.trim());
  const childDoc = doc.find(r => /\b(?:kid|child|boy|girl)\b/i.test(r.v));
  const buildRef = at('torso.body.build');
  const childRef = buildRef?.v === 'kid' ? buildRef
    : style?.v === 'kid' ? style : childDoc;
  const trousers = at('torso.outfit.trousers');
  const hasLayer = (...names: string[]) => layers.some(l => names.includes(l.name));
  const layerEvidence = `${lr?.p ?? 'no layers'}: ${q(layers.map(l => l.name))}`;

  if (!hand('outfit')) {
    if (!trousers && !hasLayer('trousers'))
      put('outfit', 'dress', 'MAPPED', `no torso.outfit.trousers or trousers layer; ${layerEvidence}`);
    else if (hasLayer('jacket', 'coat'))
      put('outfit', 'suit', 'MAPPED', `jacket or coat layer; ${layerEvidence}`);
    else if (hasLayer('jumper', 'vest'))
      put('outfit', 'vest', 'MAPPED', `jumper or vest layer; ${layerEvidence}`);
    else if (hasLayer('overalls'))
      put('outfit', 'overalls', 'MAPPED', `overalls layer; ${layerEvidence}`);
    else if (childRef)
      mapped('outfit', childRef, 'kid', 'child marker in torso.body.build, hair.style or _doc');
    else
      put('outfit', 'vest', 'DEFAULT', 'shirt + trousers default; no more specific outfit rule matched');
  }

  // Recover the source path using the same entry order used to collect layers.
  const layerKeys = lr && (object(lr.v) || Array.isArray(lr.v)) ? Object.keys(lr.v) : [];
  const layerDetail = (name: string, ...fields: string[]): Ref | undefined => {
    if (!lr) return undefined;
    for (const [i, l] of layers.entries()) {
      if (l.name !== name) continue;
      const key = layerKeys[i];
      const p = Array.isArray(lr.v) ? `${lr.p}[${key}]` : `${lr.p}.${key}`;
      const r = first(...fields.map(f => `${p}.${f}`));
      if (r) return r;
    }
    return undefined;
  };

  const outfit = look.outfit.value;
  const outerColour = outfit === 'suit' ? layer(['jacket', 'coat'])
    : outfit === 'vest' ? layer(['jumper', 'vest'])
    : outfit === 'dress' ? layer(['jacket', 'cardigan'])
    : undefined;
  const mainColour = outerColour ?? layers[0]?.colour;
  if (mainColour) mapped('main', mainColour, mainColour.v,
    outerColour ? 'outer garment for kit outfit' : 'first torso layer');
  else if (layers.length) required('main', 'first torso layer has no colour');
  else if (!hand('main')) required('main', 'no torso layers or documented hand value');

  if (!hand('second')) {
    const shirtColour = layer(['shirt', 'blouse']);
    const secondColour = shirtColour ??
      (outfit === 'suit' || outfit === 'vest' ? undefined : layers[1]?.colour);
    if (secondColour) mapped('second', secondColour, secondColour.v,
      shirtColour ? 'shirt/blouse layer' : 'second torso layer');
    else
      put('second', '#f4ead6', 'DEFAULT', 'kit standard shirt cream; no under-garment layer');
  }

  const accentColour = layer(['scarf']) ?? layerDetail('jacket', 'buttonColor') ??
    layerDetail('coat', 'buttonColor') ??
    layerDetail('belt', 'buckle.color', 'buckle.colour', 'buckleColor', 'buckleColour', 'buckle') ??
    layer(['tie']) ?? layer(['buttons']) ?? layer(['belt']);
  if (accentColour) mapped('accent', accentColour, accentColour.v, 'torso trim priority');
  else if (!hand('accent'))
    put('accent', '#d8b040', 'DEFAULT', 'kit standard gold trim; no trim colour in spec');

  // Apron: structured layer colour; stripes when the layer carries a pattern.
  // noApron (hand table) excludes the four specs whose 'apron' layer is NOT a bib apron:
  // mara (cream on cream — invisible), s4_diver1/2 (diving-suit front panel), s4_wire (jumpsuit panel).
  if (hasLayer('apron') && !h.noApron) {
    put('apron', true, 'MAPPED', 'apron torso layer present');
    const ac = layer(['apron']);
    if (ac) mapped('apronCol', ac, ac.v, 'apron layer colour');
    const ap = layerDetail('apron', 'pattern.color', 'pattern.colour', 'patternColor', 'patternColour');
    if (ap) mapped('apronStripes', ap, ap.v, 'apron pattern colour');
  }
  // Scarf: boolean flag; the colour is already L.accent (scarf is first in the accent priority).
  if (hasLayer('scarf')) put('scarf', true, 'MAPPED', 'scarf torso layer present');
  // Suspenders: structured layer colour.
  const sus = layer(['suspenders']);
  if (sus) mapped('suspCol', sus, sus.v, 'suspenders layer colour');

  if (trousers) direct('pants', trousers);
  else if (!hand('pants', layers.length ? 'DEFAULT' : 'PROSE'))
    required('pants', 'no torso.outfit.trousers or documented hand value');

  hand('shoe', id === 'inspector' ? 'DEFAULT' : 'PROSE');
  if (at('torso.body.W')) direct('wide', at('torso.body.W')!); else hand('wide');

  // Dots: headscarf polka dots (greta) and dress polka dots (dotty) come from the hand table;
  // the painters draw dots only when L.dots is set (blind3_felix: no dots field, no dots).
  hand('dots');
  // Kid build: kit kid renders at scale 0.64 with headK 1.12 (charparts.ts kid LOOKS entry).
  if (buildRef?.v === 'kid') {
    put('scale', 0.64, 'MAPPED', 'torso.body.build = "kid"; kit kid scale');
    put('headK', 1.12, 'MAPPED', 'torso.body.build = "kid"; kit kid headK');
  }
  // Prose-only feature flags (hand table): postman satchel, ruby skirt, br_guy open shirt.
  hand('satchel');
  hand('satchelCol');
  hand('skirt');
  hand('openShirt');

  const g = at('glasses.kind');
  if (g && g.v !== 'none') {
    mapped('glasses', g, true, 'presence only; one kit glasses painter');
    note(`Glasses kind ${q(g.v)} reduced to presence.`);
  }
  const beard = first('facialHair.kind', 'facialHair.style') ??
    (typeof s.facialHair === 'string' ? at('facialHair') : undefined);
  if (beard && ['moustache', 'handlebar'].includes(beard.v)) {
    mapped('mustache', beard, true, 'single kit mustache painter');
    note(`Facial-hair kind ${q(beard.v)} reduced to mustache presence.`);
  } else if (beard && ['full', 'stubble', 'goatee', 'walrus'].includes(beard.v)) direct('beard', beard);
  const bc = at('facialHair.colour');
  if (bc) {
    seen.add(bc.p);
    note(`Dropped ${bc.p} = ${q(bc.v)} (beard.js BEARD_COLOURS: ${
      own(beardColours, bc.v) ? beardColours[bc.v] : hex(bc.v) ? bc.v : 'unresolved'
    }); Look has no independent beard colour.`);
  }
  for (const k of ['hair', 'main', 'second', 'accent', 'pants', 'hatCol', 'hatBand', 'shoe'])
    if (look[k] && !hex(look[k].value)) required(k, `not a supported hex swatch: ${q(look[k].value)}`);
  if (look.wide && !(typeof look.wide.value === 'number' && Number.isFinite(look.wide.value)))
    required('wide', 'not a finite number');
  for (const t of tiers) for (const [k, allowed] of [
    ['outfit', t.outfits], ['hat', t.hats], ['hairStyle', t.hairs],
  ] as const) if (look[k] && !allowed.includes(String(look[k].value))) required(k, 'not supported in both tiers');

  for (const [k, value] of Object.entries(neutral))
    shape[k] = { value, tag: 'DEFAULT', evidence: `documented neutral shape.${k}; no source shape parameters` };

  catalog.id = { value: id, tag: 'MAPPED', evidence: `${id}.json file stem (not name/id)` };
  catalog.code = {
    value: `code/engine/chars/charparts.ts -> LOOKS['${id}'], SHAPES['${id}']`,
    tag: 'MAPPED', evidence: 'catalog code-reference template + file stem',
  };
const roleRef = doc[0];
  const role = roleRef ? roleRef.v.split(/[;.]/, 1)[0].trim().slice(0, 80).trimEnd() : '';
  catalog.role = role
    ? { value: role, tag: 'PROSE', evidence: `${roleRef.p} first clause (max 80 chars): ${q(role)}` }
    : { value: id, tag: 'MAPPED', evidence: `${id}.json file stem; no usable first _doc clause` };

  const docWord = (re: RegExp) => {
    for (const r of doc) {
      const word = re.exec(r.v)?.[0];
      if (word) return { p: r.p, word };
    }
    return undefined;
  };
  const age = docWord(/\b(?:\d+\s+years?\s+old|old man|old woman|middle[- ]aged|elderly|senior|adult|teenager|teen|child|young)\b/i);
  if (age) catalog.age = {
    value: age.word.toLowerCase(), tag: 'PROSE', evidence: `${age.p} age phrase: ${q(age.word)}`,
  };
  else if (childRef) catalog.age = {
    value: 'child', tag: 'MAPPED', evidence: `${childRef.p} = ${q(childRef.v)}; child marker`,
  };
  else catalog.age = {
    value: 'adult', tag: 'DEFAULT', evidence: 'no age word in _doc; adult is the majority default',
  };

  const costume: string[] = [];
  if (hat && hat.v !== 'none')
    costume.push([hat.v, look.hatCol?.value].filter(Boolean).join(' '));
  costume.push(...layers.map(l => l.name));
  if (trousers && !hasLayer('trousers')) costume.push('trousers');
  if (g && g.v !== 'none') costume.push(String(g.v));
  if (look.mustache?.value) costume.push('mustache');
  else if (look.beard?.value) costume.push('beard');
  catalog.costume = {
    value: costume.join(', '), tag: 'MAPPED',
    evidence: `hat.kind + hatCol, ${layerEvidence}, torso.outfit.trousers, glasses.kind and facial hair when present`,
  };

  const build = docWord(/\b(?:stout|slim|curvy|plump|stocky|slender|medium)\b/i);
  const bodyBuild = at('torso.body.build');
  const bodyWord = typeof bodyBuild?.v === 'string' ? bodyBuild.v.trim() : '';
  const shapeWords = [...new Set([build?.word.toLowerCase(), bodyWord.toLowerCase()].filter(Boolean))];
  catalog.shape = {
    value: shapeWords.join(' ') || 'round ball head',
    tag: build ? 'PROSE' : 'DEFAULT',
    evidence: [
      ...(build ? [`${build.p} build word: ${q(build.word)}`] : []),
      ...(bodyWord ? [`torso.body.build = ${q(bodyWord)}`] : []),
    ].join('; ') || 'no build word or structured body build; kit round ball head',
  };

  for (const r of all) {
    if (seen.has(r.p)) continue;
    let reason = 'no specified Look/Shape conversion; review source detail';
    if (/^_doc\b/.test(r.p)) reason = 'design intent; review detailing and neutral shape against render';
    else if (/^props\b/.test(r.p)) reason = 'stage-author handoff; not a Look field';
    else if (/^limbs\.(width|handR)\b/.test(r.p)) reason = 'fixed LIMB_W / hand geometry';
    else if (/^(torso\.body\.H|limbs\.(legLen|armLen))\b/.test(r.p)) reason = 'fixed SK skeleton';
    else if (/^face\b/.test(r.p)) reason = 'rig-driven expressions';
    else if (/^backHair\b/.test(r.p)) reason = 'derived from hair and hairStyle';
    else if (/^head\.(hairLit|hairHi|hairRim|litDir)\b/.test(r.p)) reason = 'kit shades hair';
    else if (/^(name|id)$/.test(r.p)) reason = 'identity comes from file stem';
    note(`${r.p} = ${q(r.v)} — ${reason}.`);
  }
  for (const n of h.notes ?? []) note(`HAND52: ${n}`);
  if (id === 'inspector') note('Visual review: visor, gold piping, winged badge, buttons, buckle and coat detailing.');
  return { id, look, shape, catalog, notes, unresolved };
}

function entry(id: string, f: Fields) {
  return [
    `  // ${id}: MAPPED — ${id}.json file stem`,
    ...Object.entries(f).map(([k, v]) => `  // ${k}: ${safeLine(describe(v))}`),
    `  ${q(id)}: {${Object.entries(f).map(([k, v]) => `${k}: ${q(v.value)}`).join(', ')}},`,
  ].join('\n');
}

function main() {
  check(process.argv[2], 'Usage: npx tsx tools/convert52.ts <specs-dir> [repo-root]');
  const specs = fs.realpathSync(process.argv[2]);
  const root = fs.realpathSync(process.argv[3] ?? path.resolve(path.dirname(fs.realpathSync(process.argv[1])), '..'));
  const names = () => sorted(fs.readdirSync(specs).filter(n => n.endsWith('.json')));
  const files = names();
  const ids = files.map(n => n.slice(0, -5));
  check(ids.length === 52 && new Set(ids).size === 52, 'Expected 52 distinct JSON stems');
  for (const id of ids) {
    check(/^[a-zA-Z0-9_-]+$/.test(id) && !['__proto__', 'constructor', 'prototype'].includes(id), `Unsafe stem: ${id}`);
    check(!base.includes(id), `Collision with existing code ID ${id}`);
  }
  const original = files.map(n => {
    const p = path.join(specs, n);
    check(fs.lstatSync(p).isFile(), `Not a regular input file: ${p}`);
    return fs.readFileSync(p);
  });
  function unchanged() {
    check(same(names(), files) && files.every((n, i) => original[i].equals(fs.readFileSync(path.join(specs, n)))),
      'Input specs changed');
  }
  function output(rel: string) {
    const dest = path.join(root, rel);
    check(fs.realpathSync(path.dirname(dest)) === path.dirname(dest), `Symlinked output parent: ${dest}`);
    const relative = path.relative(specs, dest);
    check(relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative),
      `Output inside specs: ${dest}`);
    if (fs.lstatSync(dest, { throwIfNoEntry: false })) check(fs.lstatSync(dest).isFile(), `Unsafe output: ${dest}`);
    return dest;
  }
  const parts = ['chars', 'chars_full'].map(t => output(`code/src/engine/${t}/charparts.ts`));
  const catPath = output('library/characters/characters.json');
  const reportPath = output('tools/convert52-gaps.md');
  const texts = parts.map(read);
  const tiers = texts.map(t => inspect(t, base));
  const catalogText = read(catPath);
  const existing = JSON.parse(catalogText);
  check(Array.isArray(existing), 'Expected catalog array');
  const catalogIds = new Set<string>();
  for (const row of existing) {
    check(typeof row?.id === 'string' && !catalogIds.has(row.id), `Invalid or duplicate catalog ID: ${row?.id}`);
    catalogIds.add(row.id);
  }
  for (const id of base) check(catalogIds.has(id), `Missing base catalog ID: ${id}`);

  const rows = ids.map((id, i) => convert(id, JSON.parse(original[i].toString('utf8')), tiers));
  const report = [
    '# Creatorize conversion audit', '',
    'Keys are file stems. Neutral shapes are not reproductions. Painter type presence is not visual verification.', '',
    ...rows.flatMap(r => [
      `## ${r.id}`, '',
      ...Object.entries({ LOOKS: r.look, SHAPES: r.shape, catalog: r.catalog }).flatMap(([group, f]) => [
        `### ${group}`, `- key: MAPPED — ${r.id}.json file stem`,
        ...Object.entries(f).map(([k, v]) => `- ${k} = ${q(v.value)}: ${describe(v)}`), '',
      ]),
      '### Losses, review and stage handoff', ...r.notes.map(n => `- ${n}`),
      ...r.unresolved.map(n => `- UNRESOLVED: ${n}`), '',
    ]),
  ].join('\n');
  const pending = rows.flatMap(r => r.unresolved.map(n => `${r.id}.${n}`));
  const full = [...base, ...ids];
  const writes = new Map<string, string>([[reportPath, report]]);
  let finalCatalog: any[];
  if (!pending.length) {
    parts.forEach((p, i) => {
      const t = tiers[i];
      const edits = [
        { pos: t.who.end, add: ` | ${ids.map(q).join(' | ')}` },
        ...(['look', 'shape'] as const).map(k => ({
          pos: t[k].end, add: (t[k].comma ? ',\n' : '') + rows.map(r => entry(r.id, r[k])).join('\n') + '\n',
        })),
      ];
      let text = texts[i];
      for (const e of edits.sort((a, b) => b.pos - a.pos)) text = text.slice(0, e.pos) + e.add + text.slice(e.pos);
      inspect(text, full);
      writes.set(p, text);
    });
    // Refuse duplicate IDs within either collection. A unique existing catalog
    // identity (e.g. nurse) is reconciled in place, never appended a second time.
    const byId = new Map(rows.map(r => [r.id, values(r.catalog)]));
    finalCatalog = [...existing.map(r => byId.get(r.id) ?? r),
      ...rows.filter(r => !catalogIds.has(r.id)).map(r => values(r.catalog))];
    writes.set(catPath, JSON.stringify(finalCatalog, null, 2) + '\n');
  }

  // Same-directory replacement never truncates an input via a hard link.
  // Stage everything before replacing any destination.
  const staged: [string, string][] = [];
  try {
    for (const [dest, text] of writes) {
      const tmp = `${dest}.convert52-${process.pid}.tmp`;
      const fd = fs.openSync(tmp, 'wx', fs.statSync(dest, { throwIfNoEntry: false })?.mode ?? 0o644);
      staged.push([tmp, dest]);
      try { fs.writeFileSync(fd, text, 'utf8'); } finally { fs.closeSync(fd); }
    }
    unchanged();
    check(parts.every((p, i) => read(p) === texts[i]) && read(catPath) === catalogText, 'Targets changed during preflight');
    for (const [tmp, dest] of staged) fs.renameSync(tmp, dest);
  } finally {
    for (const [tmp] of staged) if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
  }
  unchanged();
  console.log(`Files written: ${[...writes.keys()].join(', ')}\nSpecs unchanged: YES`);
  console.log(`Gap/review notes: ${rows.reduce((n, r) => n + r.notes.length, 0)}; unresolved: ${pending.length}`);
  check(!pending.length, `No code or catalog entries emitted. See ${reportPath}\n${pending.join('\n')}`);
  for (const p of parts) {
    const text = read(p);
    check(text === writes.get(p), `Output differs: ${p}`);
    inspect(text, full);
  }
  const saved = JSON.parse(read(catPath));
  check(q(saved) === q(finalCatalog) && new Set(saved.map(r => r.id)).size === saved.length &&
    full.every(id => saved.some(r => r.id === id)), 'Catalog verification failed');
  check(read(reportPath) === report, 'Report verification failed');
  console.log(`IDs emitted (${ids.length}): ${ids.join(', ')}`);
  console.log('Tier ID sets match: YES; all 65 have LOOKS + SHAPES and catalog coverage: YES; all 52 audited: YES');
  console.log('Both typechecks, consumer checks, kit gates, 65-character contact sheet and fresh critic YES: NOT VERIFIED');
}

try { main(); } catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}