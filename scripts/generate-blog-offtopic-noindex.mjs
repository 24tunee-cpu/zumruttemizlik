/**
 * Generates src/config/blog-offtopic-noindex.slugs.json from Phase-2 matrix.
 * Cleaning-intent slugs are never included (safety).
 */
import fs from 'fs';

function parseCsvLine(line) {
  const parts = [];
  let cur = '';
  let q = false;
  for (const ch of line) {
    if (ch === '"') {
      q = !q;
      continue;
    }
    if (ch === ',' && !q) {
      parts.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  parts.push(cur);
  return parts;
}

/** Positive: always INDEX */
/** temizli* → temizligi/temizlik (ASCII slug) */
const CLEANING_RE =
  /(temizli|temizlik|yikama|yıkama|hijyen|koltuk|hali-|halı|insaat|inşaat|tadilat|ofis-temiz|(^|-)ofis(-|$)|villa|tasinma|taşınma|kira-teslim|dis-cephe|dış-cephe|cam-temiz|cam-sil|plaza-dis|bosaltma|dezenfekt|leke|ev-temiz|deep-clean|fine-clean|periyodik-temiz|genel-ev|mutfak-banyo|banyo-temiz|zemin-temiz)/i;

/** Strong off-topic signals (only if not cleaning) */
const OFFTOPIC_RE =
  /(sinema|dogalgaz|doğalgaz|elektrik-faturasi|vergi|thy-mil|othy|otopark|metrobus|metrobüs|airpods|black-friday|cyber-monday|hepsiburada|trendyol|amazon-tr|5g-kapsama|whatsapp-|istanbulkart|muzeler|müze|nufus-mudurlugu|nufus-artisi|grip-sezonu|asisi|kayak|balik-pazari|balık|tuketici-kredisi|enflasyon|ucak-bileti|uçak|konser|etkinlik|iphone-|android-yeni|android-guncelleme|trafik-ceza|emlak-vergisi|kira-fiyatlari|kira-artisi|kira-sozlesmesi|kira-artis|market-fiyatlari|yaz-etkinlik|cocuk-atolye|deprem-zamani|deprem-cantasi|konut-sigortasi|iett|ulasim-zammi|uludag|indirim|kampanya|vizyon-kasim|hafta-sonu-etkinlik|nufus|belediye-vergi|sahte-indirim|vergi-takvimi|vergi-iadesi|vergi-dairesi)/i;

const lines = fs
  .readFileSync('docs/zvt-digital-audit-phase-2/data/blog_url_action_matrix.csv', 'utf8')
  .split(/\r?\n/);

const candidates = new Set();
const keptCleaning = [];
const skippedGray = [];

for (const line of lines.slice(1)) {
  if (!line.trim()) continue;
  const p = parseCsvLine(line);
  const path = p[1] || '';
  const topic = p[2] || '';
  const action = p[13] || '';
  const slug = path.replace(/^\/blog\//, '').replace(/\/$/, '');
  if (!slug || slug.includes('/')) continue; // skip silo paths like silo/kira-teslim

  const hay = slug;
  if (CLEANING_RE.test(hay)) {
    if (/alakasiz|NOINDEX/i.test(topic + action)) {
      keptCleaning.push(slug);
    }
    continue;
  }

  const fromAlakasiz = /alakasiz/i.test(topic);
  const fromNoindexAction = /NOINDEX/i.test(action);
  const fromPattern = OFFTOPIC_RE.test(hay);

  if (fromAlakasiz || fromNoindexAction || fromPattern) {
    if (fromAlakasiz || fromNoindexAction || fromPattern) {
      // Only add if clearly off-topic: alakasiz/noindex action OR strong pattern
      if (fromAlakasiz || fromNoindexAction || fromPattern) {
        candidates.add(slug);
      }
    }
  } else {
    skippedGray.push(slug);
  }
}

// Second pass: for 'diger' with strong offtopic pattern only (already handled by fromPattern in loop)
// Rebuild cleanly:
candidates.clear();
keptCleaning.length = 0;

for (const line of lines.slice(1)) {
  if (!line.trim()) continue;
  const p = parseCsvLine(line);
  const path = p[1] || '';
  const topic = p[2] || '';
  const action = p[13] || '';
  const slug = path.replace(/^\/blog\//, '').replace(/\/$/, '');
  if (!slug || slug.includes('/')) continue;

  if (CLEANING_RE.test(slug)) {
    if (/alakasiz|NOINDEX/i.test(`${topic} ${action}`)) keptCleaning.push(slug);
    continue;
  }

  const force =
    /alakasiz/i.test(topic) || /NOINDEX/i.test(action) || OFFTOPIC_RE.test(slug);
  if (force) candidates.add(slug);
}

const sorted = [...candidates].sort();
const out = {
  generatedAt: new Date().toISOString(),
  source: 'docs/zvt-digital-audit-phase-2/data/blog_url_action_matrix.csv',
  rule: 'noindex only non-cleaning; cleaning-intent never listed',
  count: sorted.length,
  slugs: sorted,
  protectedCleaningMislabelled: [...new Set(keptCleaning)].sort(),
};

fs.writeFileSync(
  'src/config/blog-offtopic-noindex.slugs.json',
  JSON.stringify(out, null, 2) + '\n'
);
console.log(
  JSON.stringify(
    {
      noindexCount: out.count,
      protectedCleaning: out.protectedCleaningMislabelled.length,
      sampleNoindex: out.slugs.slice(0, 15),
      protectedSample: out.protectedCleaningMislabelled.slice(0, 15),
    },
    null,
    2
  )
);
