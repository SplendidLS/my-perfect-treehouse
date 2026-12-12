// Baut die Figuren und Tiere von Quaternius (CC0) für das Spiel.
// Aufruf: node chars.mjs <Ordner mit den entpackten Paketen>
// Gesucht wird rekursiv nach <file>.gltf. Ergebnis: ../../assets/chars/*.glb und Abschnitt "chars" in ../../assets/index.json
import fs from 'node:fs';
import path from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, quantize, resample } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import { CHARS, HANIM, ANIMALS, ANIMAL_CLIPS } from './manifest.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = path.join(ROOT, 'assets');
const SRC = process.argv[2];
if (!SRC) { console.error('Ordner mit den Quaternius-Paketen angeben'); process.exit(1); }
const files = {};
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.gltf')) (files[e.name.slice(0, -5)] ||= []).push(p); } })(SRC);
// Cow.gltf gibt es in beiden Paketen: Tiere aus dem Tierpaket nehmen
const find = (n, animal) => { const l = files[n] || []; const f = l.find((p) => /Animals/.test(p) === !!animal) || l[0]; if (!f) throw new Error('nicht gefunden: ' + n); return f; };
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' KB';
const report = [];
await MeshoptSimplifier.ready;

async function build(key, src, opt) {
  const doc = await io.read(src);
  const root = doc.getRoot();
  // Höhe vor dem Quantisieren messen (danach stimmt der Hüllquader der Eckpunkte nicht mehr)
  let y0 = Infinity, y1 = -Infinity;
  for (const m of root.listMeshes()) for (const p of m.listPrimitives()) { const a = p.getAttribute('POSITION'); y0 = Math.min(y0, a.getMin([])[1]); y1 = Math.max(y1, a.getMax([])[1]); }
  for (const a of root.listAnimations()) if (!opt.clips || !opt.clips.includes(a.getName())) {
    for (const s of a.listSamplers()) s.dispose();
    for (const c of a.listChannels()) c.dispose();
    a.dispose();
  }
  if (opt.noMesh) for (const n of root.listNodes()) { if (n.getMesh()) n.setMesh(null); if (n.getSkin()) n.setSkin(null); }
  // Flache Low-Poly-Schattierung: Normalen weglassen (das Spiel setzt flatShading), dann teilen sich Flächen ihre Ecken
  for (const m of root.listMeshes()) for (const p of m.listPrimitives()) { const n = p.getAttribute('NORMAL'); if (n) { p.setAttribute('NORMAL', null); } }
  const steps = [dedup(), weld()];
  if (opt.ratio && opt.ratio < 1) steps.push(simplify({ simplifier: MeshoptSimplifier, ratio: opt.ratio, error: opt.error ?? 0.012 }));
  steps.push(resample(), prune({ keepLeaves: true, keepAttributes: false }));
  if (!opt.noMesh) steps.push(quantize({ quantizePosition: 14 }));
  await doc.transform(...steps);
  let tris = 0;
  for (const m of root.listMeshes()) for (const p of m.listPrimitives()) tris += p.getIndices().getCount() / 3;
  const dst = path.join(OUT, 'chars', key + '.glb');
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  await io.write(dst, doc);
  report.push([key, path.basename(src), kb(dst), Math.round(tris), (y1 - y0).toFixed(2), root.listAnimations().map((a) => a.getName()).join(' ')]);
  return opt.noMesh ? { f: 'chars/' + key + '.glb' } : { f: 'chars/' + key + '.glb', h: +(y1 - y0).toFixed(3) };
}

const idxFile = path.join(OUT, 'index.json');
const index = JSON.parse(fs.readFileSync(idxFile, 'utf8'));
index.chars = { hanim: await build('hanim', find(HANIM.file), { clips: HANIM.clips, noMesh: true }) };
for (const [k, c] of Object.entries(CHARS)) index.chars[k] = await build(k, find(c.file), { ratio: c.ratio, clips: [] });
for (const [k, c] of Object.entries(ANIMALS)) index.chars[k] = await build(k, find(c.file, true), { ratio: c.ratio, clips: ANIMAL_CLIPS });
fs.writeFileSync(idxFile, JSON.stringify(index, null, 1));
console.table(report);
