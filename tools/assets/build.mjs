// Lädt die Poly-Haven-Assets (CC0) und verkleinert sie für den Browser.
// Aufruf: cd tools/assets && npm install && node build.mjs [name ...]
// Ergebnis: ../../assets/ (Texturen als WebP, Modelle als GLB, Himmel als HDR)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, textureCompress, quantize, flatten, join, center } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import { MANIFEST, TREES } from './manifest.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = path.join(ROOT, 'assets');
const CACHE = path.join(path.dirname(new URL(import.meta.url).pathname), '.cache');
const only = process.argv.slice(2);
fs.mkdirSync(CACHE, { recursive: true });

// curl statt fetch, weil curl den Proxy der Umgebung nutzt
function curl(url, file) {
  if (fs.existsSync(file) && fs.statSync(file).size > 0) return file;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  execFileSync('curl', ['-sSfL', '-A', 'treehouse-asset-build', '-o', file, url]);
  return file;
}
const api = (p) => JSON.parse(fs.readFileSync(curl('https://api.polyhaven.com/' + p, path.join(CACHE, 'api', p.replace(/\//g, '_') + '.json')), 'utf8'));
const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' KB';
const want = (n) => !only.length || only.includes(n);
const report = [];

// ---------------------------------------------------------------- Texturen
async function buildTexture(key, t) {
  const files = api('files/' + t.id);
  const dir = path.join(OUT, 'tex');
  fs.mkdirSync(dir, { recursive: true });
  const diff = curl(files.Diffuse['1k'].jpg.url, path.join(CACHE, 'tex', t.id + '_diff.jpg'));
  const fd = path.join(dir, key + '.webp');
  let img = sharp(diff).resize(t.size || 1024, t.size || 1024);
  if (t.tint) img = img.modulate(t.tint);
  await img.webp({ quality: t.q || 78 }).toFile(fd);
  const out = { diff: 'tex/' + key + '.webp' };
  if (t.normal !== false) {
    const nor = curl(files.nor_gl['1k'].jpg.url, path.join(CACHE, 'tex', t.id + '_nor.jpg'));
    const fn = path.join(dir, key + '_n.webp');
    await sharp(nor).resize(t.nsize || 512, t.nsize || 512).webp({ quality: 85 }).toFile(fn);
    out.nor = 'tex/' + key + '_n.webp';
  }
  report.push([key, t.id, kb(fd)]);
  return out;
}

// ---------------------------------------------------------------- Himmel
function buildHdri(key, h) {
  const files = api('files/' + h.id);
  const src = curl(files.hdri['1k'].hdr.url, path.join(CACHE, 'hdri', h.id + '_1k.hdr'));
  const dst = path.join(OUT, 'hdri', key + '.hdr');
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  // auf 512 x 256 verkleinern (für die Umgebungsbeleuchtung reicht das), gain dämpft die Helligkeit
  execFileSync('python3', ['-c', `import cv2;i=cv2.imread(${JSON.stringify(src)},cv2.IMREAD_UNCHANGED);cv2.imwrite(${JSON.stringify(dst)},cv2.resize(i,(${h.w || 512},${(h.w || 512) / 2}),interpolation=cv2.INTER_AREA)*${h.gain || 1})`]);
  report.push([key, h.id, kb(dst)]);
  return 'hdri/' + key + '.hdr';
}

// ---------------------------------------------------------------- Modelle
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
async function buildModel(key, m) {
  const files = api('files/' + m.id);
  const g = files.gltf['1k'].gltf;
  const dir = path.join(CACHE, 'models', m.id);
  const gltfFile = curl(g.url, path.join(dir, path.basename(g.url)));
  for (const [rel, f] of Object.entries(g.include)) curl(f.url, path.join(dir, rel));
  // Alphakanal: Poly Haven liefert die Farbtextur als JPG ohne Alpha, die Maske liegt separat vor
  const json = JSON.parse(fs.readFileSync(gltfFile, 'utf8'));
  const masked = (json.materials || []).some((x) => x.alphaMode === 'MASK' || x.alphaMode === 'BLEND');
  if (masked && files.Alpha) {
    const tag = Object.keys(files.Alpha['1k'] || {}).includes('png') ? 'png' : 'jpg';
    const alphaSrc = curl(files.Alpha['1k'][tag].url, path.join(dir, 'alpha_1k.' + tag));
    for (const im of json.images) {
      if (!/diff/.test(im.uri) || /_rgba\.png$/.test(im.uri)) continue;
      const rgb = path.join(dir, im.uri);
      const pngRel = im.uri.replace(/\.jpg$/, '_rgba.png');
      const a = await sharp(alphaSrc).resize(1024, 1024).toColourspace('b-w').extractChannel(0).raw().toBuffer({ resolveWithObject: true });
      await sharp(rgb).resize(1024, 1024).removeAlpha().joinChannel(a.data, { raw: a.info }).png().toFile(path.join(dir, pngRel));
      im.uri = pngRel; im.mimeType = 'image/png';
    }
    fs.writeFileSync(gltfFile, JSON.stringify(json));
  }
  const doc = await io.read(gltfFile);
  await MeshoptSimplifier.ready;
  const steps = [dedup(), flatten(), join({ keepNamed: !!m.set }), weld({}),
    simplify({ simplifier: MeshoptSimplifier, ratio: m.ratio ?? 0.5, error: m.error ?? 0.002, lockBorder: !!m.lockBorder }),
    prune(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [m.tex || 512, m.tex || 512], quality: 80 })];
  if (!m.set) steps.push(center({ pivot: 'below' }));
  steps.push(quantize());
  await doc.transform(...steps);
  // kleinere Hilfstexturen: Rauheit/AO nur 256
  for (const t of doc.getRoot().listTextures()) {
    const used = doc.getRoot().listMaterials().some((mt) => mt.getMetallicRoughnessTexture() === t || mt.getOcclusionTexture() === t);
    if (used && m.tex > 256) { const b = await sharp(t.getImage()).resize(256, 256).webp({ quality: 75 }).toBuffer(); t.setImage(b); }
  }
  let tris = 0;
  for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) tris += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3;
  const dst = path.join(OUT, 'models', key + '.glb');
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  await io.write(dst, doc);
  report.push([key, m.id, kb(dst), Math.round(tris) + ' Dreiecke']);
  return m.set ? { f: 'models/' + key + '.glb', set: true } : { f: 'models/' + key + '.glb' };
}

// ---------------------------------------------------------------- Ablauf
const index = fs.existsSync(path.join(OUT, 'index.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'index.json'), 'utf8')) : { tex: {}, hdri: {}, models: {} };
for (const [k, t] of Object.entries(MANIFEST.tex)) if (want(k)) index.tex[k] = await buildTexture(k, t);
for (const [k, h] of Object.entries(MANIFEST.hdri)) if (want(k)) index.hdri[k] = buildHdri(k, h);
for (const [k, m] of Object.entries(MANIFEST.models)) if (want(k)) index.models[k] = await buildModel(k, m);
// nur noch im Manifest stehende Einträge behalten
for (const g of ['tex', 'hdri', 'models']) for (const k of Object.keys(index[g])) if (!MANIFEST[g][k] && !(g === 'models' && TREES[k])) delete index[g][k];
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index, null, 1));
// Quellen- und Lizenznachweis
const credits = [];
for (const [g, list] of [['tex', MANIFEST.tex], ['hdri', MANIFEST.hdri], ['models', MANIFEST.models], ['models', TREES]]) for (const [k, v] of Object.entries(list)) {
  const info = api('info/' + v.id);
  credits.push(`| ${k} | [${info.name}](https://polyhaven.com/a/${v.id}) | ${Object.keys(info.authors || {}).join(', ')} |`);
}
fs.writeFileSync(path.join(OUT, 'QUELLEN.md'), `# Quellen der Grafik-Assets\n\nAlle Texturen, Himmel und 3D-Modelle stammen von [Poly Haven](https://polyhaven.com) und stehen unter der Lizenz [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (gemeinfrei). Sie wurden für das Spiel verkleinert (\`tools/assets/build.mjs\`).\n\n| Im Spiel | Original | Urheber |\n|---|---|---|\n${credits.join('\n')}\n`);
// Figuren und Tiere (chars.mjs) haben einen eigenen Abschnitt, der beim Neuschreiben erhalten bleibt
fs.appendFileSync(path.join(OUT, 'QUELLEN.md'), '\n\n## Figuren und Tiere\n\nAlle Figuren und Tiere in `chars/` stammen von [Quaternius](https://quaternius.com) und stehen unter der Lizenz [CC0](https://creativecommons.org/publicdomain/zero/1.0/): Ultimate Animated Character Pack (November 2019) und Ultimate Animated Animals (Juli 2021). Aufbereitet mit `tools/assets/chars.mjs`.\n');
console.table(report);
