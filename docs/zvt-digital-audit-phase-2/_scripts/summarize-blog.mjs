import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const text = fs.readFileSync(path.join(root, 'data/blog_url_action_matrix.csv'), 'utf8');
function parse(line) {
  const c = [];
  let cur = '';
  let q = false;
  for (const ch of line) {
    if (ch === '"') {
      q = !q;
      continue;
    }
    if (ch === ',' && !q) {
      c.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  c.push(cur);
  return c;
}
const lines = text.trim().split(/\n/);
const rows = lines.slice(1).map(parse);
const counts = {};
const byPri = {};
for (const r of rows) {
  counts[r[13]] = (counts[r[13]] || 0) + 1;
  byPri[r[15]] = (byPri[r[15]] || 0) + 1;
}
const p1 = rows
  .filter((r) => r[15] === 'P1')
  .sort((a, b) => Number(b[5]) - Number(a[5]))
  .slice(0, 20)
  .map((r) => ({ path: r[1], action: r[13], imps: r[5], clicks: r[4] }));
console.log(JSON.stringify({ rows: rows.length, counts, byPri, topP1: p1 }, null, 2));
