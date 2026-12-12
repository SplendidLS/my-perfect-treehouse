// Baut spieltaugliche Bäume aus Poly-Haven-Fotoscans.
// Die Scans haben Hunderttausende bis Millionen Blätter als echte Geometrie. Daraus wird:
//  - Stamm und Äste: stark vereinfacht (einige tausend Dreiecke), Originaltextur
//  - Krone: Blattbüschel-Karten. Die Blätter werden in Büschel eingeteilt (k-means),
//    einige Büschel werden von der Seite fotografiert (bake_leaves.py) und als Textur
//    auf wenige Karten gelegt, die genau dort sitzen, wo im Original das Laub ist.
// Aufruf: node trees.mjs [name ...]   Ergebnis: ../../assets/models/<name>.glb
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, flatten, join, textureCompress, quantize, compactPrimitive, center } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import { TREES } from './manifest.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../../assets');
const CACHE = path.join(HERE, '.cache');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const only = process.argv.slice(2);

function curl(url, file) {
  if (fs.existsSync(file) && fs.statSync(file).size > 0) return file;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  execFileSync('curl', ['-sSfL', '-A', 'treehouse-asset-build', '-o', file, url], { stdio: 'inherit' });
  return file;
}
// fester Zufall, damit jeder Bau gleich aussieht
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

async function fetchModel(id) {
  const files = JSON.parse(execFileSync('curl', ['-sSf', '-A', 'treehouse-asset-build', 'https://api.polyhaven.com/files/' + id]));
  const g = files.gltf['1k'].gltf, dir = path.join(CACHE, 'models', id);
  const gf = curl(g.url, path.join(dir, path.basename(g.url)));
  for (const [rel, f] of Object.entries(g.include)) curl(f.url, path.join(dir, rel));
  return gf;
}

// Weltkoordinaten aller Dreiecke einer Primitive als Mittelpunkte (jedes step-te Dreieck)
function centroids(prim, mat, step, out) {
  const pos = prim.getAttribute('POSITION'), idx = prim.getIndices();
  const n = (idx ? idx.getCount() : pos.getCount()) / 3, a = [0, 0, 0], v = [0, 0, 0];
  for (let t = 0; t < n; t += step) {
    let cx = 0, cy = 0, cz = 0;
    for (let k = 0; k < 3; k++) {
      pos.getElement(idx ? idx.getScalar(t * 3 + k) : t * 3 + k, a);
      v[0] = mat[0] * a[0] + mat[4] * a[1] + mat[8] * a[2] + mat[12];
      v[1] = mat[1] * a[0] + mat[5] * a[1] + mat[9] * a[2] + mat[13];
      v[2] = mat[2] * a[0] + mat[6] * a[1] + mat[10] * a[2] + mat[14];
      cx += v[0]; cy += v[1]; cz += v[2];
    }
    out.push([cx / 3, cy / 3, cz / 3]);
  }
}

function kmeans(pts, k, iters) {
  let c = []; for (let i = 0; i < k; i++) c.push([...pts[Math.floor(rnd() * pts.length)]]);
  const lab = new Int32Array(pts.length);
  for (let it = 0; it < iters; it++) {
    for (let i = 0; i < pts.length; i++) {
      let b = 0, bd = 1e9; const p = pts[i];
      for (let j = 0; j < k; j++) { const d = (p[0] - c[j][0]) ** 2 + (p[1] - c[j][1]) ** 2 + (p[2] - c[j][2]) ** 2; if (d < bd) { bd = d; b = j; } }
      lab[i] = b;
    }
    const s = c.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < pts.length; i++) { const q = s[lab[i]]; q[0] += pts[i][0]; q[1] += pts[i][1]; q[2] += pts[i][2]; q[3]++; }
    c = c.map((o, j) => s[j][3] ? [s[j][0] / s[j][3], s[j][1] / s[j][3], s[j][2] / s[j][3]] : [...pts[Math.floor(rnd() * pts.length)]]);
  }
  // Radius: 80 % der Punkte eines Büschels liegen darin
  const dist = c.map(() => []);
  for (let i = 0; i < pts.length; i++) { const q = c[lab[i]]; dist[lab[i]].push(Math.hypot(pts[i][0] - q[0], pts[i][1] - q[1], pts[i][2] - q[2])); }
  return c.map((q, j) => { const d = dist[j].sort((a, b) => a - b); return { c: q, n: d.length, r: d.length ? d[Math.floor(d.length * .8)] : 0 }; }).filter((x) => x.n > pts.length / k / 6);
}

async function buildTree(key, t) {
  const gf = await fetchModel(t.id);
  const doc = await io.read(gf);
  await doc.transform(flatten());
  const root = doc.getRoot(), leafRe = new RegExp(t.leaves);
  // Blätter und Holz trennen
  const pts = []; const leafNodes = [], woodNodes = [];
  let leafTris = 0;
  for (const n of root.listNodes()) {
    const m = n.getMesh(); if (!m) continue;
    for (const p of m.listPrimitives()) if (leafRe.test(p.getMaterial()?.getName() || '')) leafTris += (p.getIndices()?.getCount() || 0) / 3;
  }
  const step = Math.max(1, Math.floor(leafTris / 120000));
  for (const n of root.listNodes()) {
    const m = n.getMesh(); if (!m) continue;
    const isLeaf = m.listPrimitives().some((p) => leafRe.test(p.getMaterial()?.getName() || ''));
    (isLeaf ? leafNodes : woodNodes).push(n);
    if (isLeaf) for (const p of m.listPrimitives()) centroids(p, n.getWorldMatrix(), step, pts);
  }
  if (t.variant !== undefined) { // nur eine Variante eines Sammel-Modells (z. B. fir_sapling_a)
    const keep = (n) => n.getName().endsWith(t.variant);
    for (const n of [...leafNodes, ...woodNodes]) if (!keep(n)) n.dispose();
    pts.length = 0; for (const n of leafNodes) if (keep(n)) for (const p of n.getMesh().listPrimitives()) centroids(p, n.getWorldMatrix(), step, pts);
  }
  const clusters = kmeans(pts, t.clumps, 14);
  const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (const p of pts) for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], p[i]); mx[i] = Math.max(mx[i], p[i]); }
  const crown = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];

  // --- Blätter fotografieren: Nur-Blatt-Modell schreiben, Atlas in Chromium rendern
  const leafDoc = await io.read(gf); await leafDoc.transform(flatten());
  for (const n of leafDoc.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; if (t.variant !== undefined && !n.getName().endsWith(t.variant)) { n.dispose(); continue; } for (const p of m.listPrimitives()) if (!leafRe.test(p.getMaterial()?.getName() || '')) p.dispose(); }
  const big = clusters.slice().sort((a, b) => b.n - a.n);
  const shots = []; for (let i = 0; i < 4; i++) { const c = big[Math.floor(i * big.length / 5)]; shots.push({ c: c.c, r: c.r * (t.shotScale || 1.3), yaw: rnd() * 6.28 }); }
  // nur Blätter in der Nähe der fotografierten Büschel behalten: hält die Datei für Chromium klein
  for (const n of leafDoc.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; const W = n.getWorldMatrix();
    for (const p of m.listPrimitives()) { const pos = p.getAttribute('POSITION'), idx = p.getIndices(); const keep = []; const tri = [];
      for (let t3 = 0; t3 < idx.getCount(); t3 += 3) { tri.length = 0; centroids({ getAttribute: () => pos, getIndices: () => ({ getCount: () => 3, getScalar: (k) => idx.getScalar(t3 + k) }) }, W, 1, tri); const c = tri[0];
        if (shots.some((sh) => Math.hypot(c[0] - sh.c[0], c[1] - sh.c[1], c[2] - sh.c[2]) < sh.r * 1.05)) keep.push(idx.getScalar(t3), idx.getScalar(t3 + 1), idx.getScalar(t3 + 2)); }
      idx.setArray(new Uint32Array(keep)); compactPrimitive(p); } }
  await leafDoc.transform(prune());
  const leafGlb = path.join(CACHE, 'trees', key + '_leaves.glb');
  fs.mkdirSync(path.dirname(leafGlb), { recursive: true });
  await io.write(leafGlb, leafDoc);
  const atlas = path.join(CACHE, 'trees', key + '_atlas.png');
  execFileSync('python3', [path.join(HERE, 'bake_leaves.py'), leafGlb, JSON.stringify(shots), atlas, String(t.atlas || 512)], { stdio: 'inherit' });

  // --- Holz vereinfachen
  for (const n of root.listNodes()) { const m = n.getMesh(); if (m) for (const p of m.listPrimitives()) if (leafRe.test(p.getMaterial()?.getName() || '')) p.dispose(); }
  await doc.transform(prune(), dedup(), join({ keepNamed: false }), weld({}));
  await MeshoptSimplifier.ready;
  await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: t.woodRatio, error: t.woodError || 0.02 }), prune());

  // --- Krone aus Karten bauen
  const P = [], N = [], UV = [], I = [];
  const quad = (c, s, yaw, pitch, roll, vi) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
    // Achsen der Karte: u (rechts) und v (oben), gedreht um roll, gekippt um pitch, gedreht um yaw
    let u = [cr, sr, 0], v = [-sr, cr, 0];
    const rot = (a) => { const y1 = a[1] * cp - a[2] * sp, z1 = a[1] * sp + a[2] * cp; return [a[0] * cy + z1 * sy, y1, -a[0] * sy + z1 * cy]; };
    u = rot(u); v = rot(v);
    // Normale nach außen von der Kronenmitte (weiches Licht wie bei einer echten Krone)
    let nx = c[0] - crown[0], ny = (c[1] - crown[1]) + (mx[1] - mn[1]) * .35, nz = c[2] - crown[2]; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const base = P.length / 3, h = s / 2, ox = (vi % 2) * .5, oy = Math.floor(vi / 2) * .5;
    for (const [a, b, uu, vv] of [[-1, -1, 0, 1], [1, -1, 1, 1], [1, 1, 1, 0], [-1, 1, 0, 0]]) {
      P.push(c[0] + (u[0] * a + v[0] * b) * h, c[1] + (u[1] * a + v[1] * b) * h, c[2] + (u[2] * a + v[2] * b) * h);
      N.push(nx, ny, nz); UV.push(ox + uu * .5, oy + vv * .5);
    }
    // Vorder- und Rückseite einzeln, beide mit der Normalen nach außen: so wird keine Seite dunkel
    I.push(base, base + 1, base + 2, base, base + 2, base + 3, base, base + 2, base + 1, base, base + 3, base + 2);
  };
  for (const cl of clusters) {
    const s = cl.r * 2 * (t.cardScale || 1.5);
    for (let k = 0; k < (t.cardsPer || 2); k++) quad(cl.c, s, rnd() * 6.28, (rnd() - .5) * 1.2 + (k ? .9 : 0), rnd() * 6.28, Math.floor(rnd() * 4));
  }
  const buf = doc.getRoot().listBuffers()[0] || doc.createBuffer();
  const acc = (arr, type, Ctor) => doc.createAccessor().setType(type).setArray(new Ctor(arr)).setBuffer(buf);
  const atlasWebp = await sharp(atlas).webp({ quality: 82, alphaQuality: 90 }).toBuffer();
  const tex = doc.createTexture('leaves').setImage(atlasWebp).setMimeType('image/webp');
  const lm = doc.createMaterial('leaf_cards').setBaseColorTexture(tex).setAlphaMode('MASK').setAlphaCutoff(.45).setDoubleSided(false).setRoughnessFactor(.85).setMetallicFactor(0);
  const prim = doc.createPrimitive().setMaterial(lm).setIndices(acc(I, 'SCALAR', Uint32Array))
    .setAttribute('POSITION', acc(P, 'VEC3', Float32Array)).setAttribute('NORMAL', acc(N, 'VEC3', Float32Array)).setAttribute('TEXCOORD_0', acc(UV, 'VEC2', Float32Array));
  const scn = root.listScenes()[0];
  scn.addChild(doc.createNode('leaves').setMesh(doc.createMesh('leaves').addPrimitive(prim)));
  // Baum mittig, Fuß auf 0
  await doc.transform(prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [t.tex || 512, t.tex || 512], quality: 80 }), center({ pivot: 'below' }), quantize());
  let tris = 0; for (const m of root.listMeshes()) for (const p of m.listPrimitives()) tris += p.getIndices().getCount() / 3;
  const dst = path.join(OUT, 'models', key + '.glb');
  await io.write(dst, doc);
  console.log(key, t.id, (fs.statSync(dst).size / 1024).toFixed(0) + ' KB', Math.round(tris) + ' Dreiecke', clusters.length + ' Büschel', 'Höhe ' + mx[1].toFixed(1) + ' m');
  return { f: 'models/' + key + '.glb', tree: true };
}

const idxFile = path.join(OUT, 'index.json');
const index = JSON.parse(fs.readFileSync(idxFile, 'utf8'));
for (const [k, t] of Object.entries(TREES)) if (!only.length || only.includes(k)) index.models[k] = await buildTree(k, t);
fs.writeFileSync(idxFile, JSON.stringify(index, null, 1));
