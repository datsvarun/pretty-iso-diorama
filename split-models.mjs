// node split-models.mjs [buildings.js]   writes models/ beside it. Run after every change to buildings.js.
// models/index.js lists every landmark without its shapes; models/0.js, 1.js … hold the shapes, neighbours together.
import fs from 'fs'; import path from 'path'; import vm from 'vm'; import crypto from 'crypto';
const src = process.argv[2] || 'buildings.js', out = path.join(path.dirname(src), 'models'), MOST = 900e3;
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(src, 'utf8'), ctx, { filename: src });
const list = ctx.window.BUILDINGS, text = new Map();
for (const k of list) if (Array.isArray(k?.parts)) text.set(k, JSON.stringify(k.parts));   // anything else goes in the index as it is, for the app to report
const size = a => a.reduce((s, k) => s + text.get(k).length, 0);
/* cut the world in two, and again, along whichever way a group is longer, until each group is small enough for one file */
function cut(a) {
  if (a.length < 2 || size(a) <= MOST) return [a];
  const span = i => Math.max(...a.map(k => k.at[i])) - Math.min(...a.map(k => k.at[i])), i = span(0) > span(1) * Math.cos(a[0].at[0] * Math.PI / 180) ? 0 : 1;
  const s = [...a].sort((p, q) => p.at[i] - q.at[i]), half = size(s) / 2; let n = 0, run = 0; while (n < s.length - 1 && run < half) run += text.get(s[n++]).length;
  return [...cut(s.slice(0, n)), ...cut(s.slice(n))];
}
const files = cut([...text.keys()].filter(k => Array.isArray(k.at) && k.at.every(Number.isFinite))), where = new Map();
files.forEach((a, c) => a.forEach((k, i) => where.set(k, [c, i])));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const quoted = s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const hashes = files.map((a, c) => { const body = `MODEL_PARTS[${c}]=[\n${a.map(k => quoted(text.get(k))).join(',\n')}\n];\n`; fs.writeFileSync(path.join(out, c + '.js'), body); return crypto.createHash('md5').update(body).digest('hex').slice(0, 8); });
const index = list.map(k => { const w = where.get(k); if (!w) return k; const { parts, ...rest } = k; return { ...rest, c: w[0], i: w[1] }; });
fs.writeFileSync(path.join(out, 'index.js'), `window.MODEL_PARTS=[];\nwindow.MODEL_FILES=${JSON.stringify(hashes)};\nwindow.BUILDINGS=[\n${index.map(k => JSON.stringify(k)).join(',\n')}\n];\n`);
console.log(`${where.size} models in ${files.length} files, ${(size([...where.keys()]) / 1e6).toFixed(1)} MB; index ${(fs.statSync(path.join(out, 'index.js')).size / 1e3).toFixed(0)} kB`);
