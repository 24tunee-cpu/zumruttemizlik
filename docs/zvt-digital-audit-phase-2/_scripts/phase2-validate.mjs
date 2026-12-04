/**
 * Phase-2 salt-okunur yeniden hesaplama.
 * node docs/zvt-digital-audit-phase-2/_scripts/phase2-validate.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../../..');
const out = path.join(root, 'docs/zvt-digital-audit-phase-2/data');
const gscDir = path.join(root, 'audit-data', 'Yeni klasör (2)');
const pagesPath = path.join(root, 'docs/zvt-digital-audit/data/page_performance.csv');

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  if (!lines.length) return [];
  const headers = lines[0].split(',').map((h) => h.trim());
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    const cols = [];
    let cur = '';
    let inQ = false;
    for (const ch of line) {
      if (ch === '"') {
        inQ = !inQ;
        continue;
      }
      if (ch === ',' && !inQ) {
        cols.push(cur);
        cur = '';
        continue;
      }
      cur += ch;
    }
    cols.push(cur);
    const obj = {};
    headers.forEach((h, idx) => (obj[h] = (cols[idx] ?? '').trim()));
    rows.push(obj);
  }
  return rows;
}

function num(v) {
  if (v == null || v === '') return 0;
  return parseFloat(String(v).replace('%', '').replace(',', '.')) || 0;
}

function toCsv(rows, cols) {
  const esc = (v) => {
    const s = String(v ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
}

const OFFTOPIC_RE =
  /sinema|muzeler|müze|lastik|dogalgaz|doğalgaz|vergi|thy|metrobus|metrobüs|airpods|black-friday|hepsiburada|5g|nufus|nüfus|kira|market-fiyat|etkinlik|indirim|otopark|ucak|uçak|grip|deprem|elektrik|noel|android|beyaz-esya|iphone|whatsapp-yeni|kasim-indirim/i;

const pages = parseCsv(fs.readFileSync(pagesPath, 'utf8'));
const queries = parseCsv(fs.readFileSync(path.join(gscDir, 'Sorgular.csv'), 'utf8')).map((r) => ({
  query: r['En çok yapılan sorgular'],
  clicks: num(r['Tıklamalar']),
  impressions: num(r['Gösterimler']),
  ctr: num(String(r['TO']).replace('%', '')),
  position: num(r['Pozisyon']),
}));

const hizmetExact = pages.filter((p) => /^\/hizmetler\/[^/]+$/.test(p.path) || p.path === '/hizmetler');
const hizmetChildren = pages.filter((p) => p.path.startsWith('/hizmetler/'));

const offtopicPages = pages
  .filter((p) => p.type === 'blog' && (p.offtopic === '1' || OFFTOPIC_RE.test(p.path)))
  .sort((a, b) => num(b.impressions) - num(a.impressions));

function blogAction(p) {
  const clicks = num(p.clicks);
  const imps = num(p.impressions);
  const pos = num(p.position);
  const path = p.path;
  const offtopic = OFFTOPIC_RE.test(path) || p.offtopic === '1';
  let action = 'DOKUNMA';
  let reason = '';
  let commercial = 'dusuk';
  let priority = 'P3';

  if (offtopic) {
    commercial = 'yok';
    if (imps >= 100 && clicks <= 2) {
      action = 'NOINDEX DEGERLENDIR';
      reason = 'Yuksek gosterim, alakasiz niyet, dusuk ticari; once noindex adayi (silme degil)';
      priority = 'P1';
    } else if (imps >= 30) {
      action = 'NOINDEX DEGERLENDIR';
      reason = 'Alakasiz gundem; indeks degeri dusuk';
      priority = 'P2';
    } else {
      action = 'DOKUNMA';
      reason = 'Dusuk gosterim; acil islem yok, kuyrukta izle';
      priority = 'P3';
    }
  } else if (/insaat|tadilat|ofis-temizlik|cam-temizlik|dis-cephe|koltuk|villa|zekeriyakoy|sariyer|fiyat/i.test(path)) {
    commercial = 'yuksek';
    if (imps >= 80 && clicks / Math.max(imps, 1) < 0.02) {
      action = 'HIZMETE BAGLA';
      reason = 'Ticari blog; CTR dusuk — meta + hizmet/randevu kopru';
      priority = 'P1';
    } else if (imps >= 20) {
      action = 'GUNCELLE';
      reason = 'Ticari alaka var; ic link ve CTA guclendir';
      priority = 'P2';
    } else {
      action = 'KORU';
      reason = 'Ticari blog, dusuk hacim — koru';
      priority = 'P3';
    }
  } else if (/temizlik|yikama|hijyen/i.test(path)) {
    commercial = 'orta';
    action = clicks > 0 || imps >= 20 ? 'GUNCELLE' : 'DOKUNMA';
    reason = 'Temizlik ilgili; agresif prune yok';
    priority = 'P2';
  } else {
    action = imps >= 50 ? 'NOINDEX DEGERLENDIR' : 'DOKUNMA';
    reason = 'Belirsiz/alakasiz aday';
    commercial = 'dusuk';
    priority = imps >= 50 ? 'P2' : 'P3';
  }

  return {
    url: p.url,
    path,
    title: '',
    topic: offtopic ? 'alakasiz-gundem' : commercial === 'yuksek' ? 'ticari-rehber' : 'diger',
    commercial_relevance: commercial,
    gsc_clicks: clicks,
    gsc_impressions: imps,
    avg_position: pos,
    ga4_organic_sessions: 'VERI_YOK_URL_BAZLI',
    backlink_status: 'VERI_YOK',
    internal_link_status: 'INCELEME_GEREKLI',
    content_quality: offtopic ? 'marka-riski' : 'bilinmiyor',
    search_intent: offtopic ? 'bilgi-alakasiz' : 'karma',
    cannibalization_risk: /insaat-sonrasi-temizlik-fiyat|ofis-temizligi-fiyat|cam-temizligi-fiyat/i.test(path)
      ? 'yuksek'
      : 'dusuk',
    recommended_action: action,
    rationale: reason,
    priority,
    evidence_confidence: 'YUKSEK_GSC_METRIK',
  };
}

const blogMatrix = pages.filter((p) => p.type === 'blog').map(blogAction);

const maslakQ = queries.filter((q) => /maslak/i.test(q.query));
const zekerQ = queries.filter((q) => /zekeriyak/i.test(q.query));
const sariyerQ = queries.filter((q) => /sarıyer|sariyer/i.test(q.query));
const insaatQ = queries.filter((q) => /inşaat|insaat|tadilat|kaba|ince inşaat|sıfır daire|sifir daire|teslim/i.test(q.query));

const maslakPages = pages.filter((p) => /maslak/i.test(p.path));
const zekerPages = pages.filter((p) => /zekeriyak/i.test(p.path));

// Ads week
const adsCampPath = path.join(root, 'reklam verileri', 'Kampanyalar(2026.11.11-2026.11.17).csv');
let adsSummary = { note: 'missing' };
if (fs.existsSync(adsCampPath)) {
  const raw = fs.readFileSync(adsCampPath, 'utf8');
  // Google Ads CSV often has metadata rows
  const lines = raw.split(/\r?\n/);
  let start = 0;
  for (let i = 0; i < Math.min(20, lines.length); i++) {
    if (/Kampanya|Campaign/i.test(lines[i]) && /Tıklama|Click|Gösterim|Impression/i.test(lines[i])) {
      start = i;
      break;
    }
  }
  const body = lines.slice(start).join('\n');
  const adsRows = parseCsv(body);
  adsSummary = {
    header_row: start,
    columns: adsRows[0] ? Object.keys(adsRows[0]) : [],
    row_count: adsRows.length,
    sample: adsRows.slice(0, 8),
  };
}

const validation = {
  date: '2026-12-03',
  gsc_filter: 'Web, Son 16 ay (Filtreler.csv); grafik 2026-07-08..2026-12-01',
  issue01_hizmet: {
    exact_service_detail_urls: hizmetChildren
      .filter((p) => p.path !== '/hizmetler')
      .map((p) => ({
        path: p.path,
        clicks: num(p.clicks),
        impressions: num(p.impressions),
        ctr_pct: num(p.ctr_pct),
        position: num(p.position),
      })),
    hub: pages.find((p) => p.path === '/hizmetler'),
    sum_detail_clicks: hizmetChildren
      .filter((p) => p.path !== '/hizmetler')
      .reduce((a, p) => a + num(p.clicks), 0),
    sum_detail_impressions: hizmetChildren
      .filter((p) => p.path !== '/hizmetler')
      .reduce((a, p) => a + num(p.impressions), 0),
    phase1_claimed_clicks: 6,
    note: 'Phase1 by_page_type.hizmet.pages=8 included hub+7 details or 8 details — recompute lists exact URLs',
  },
  issue03_offtopic: {
    offtopic_blog_count: offtopicPages.length,
    offtopic_blog_clicks: offtopicPages.reduce((a, p) => a + num(p.clicks), 0),
    offtopic_blog_impressions: offtopicPages.reduce((a, p) => a + num(p.impressions), 0),
    phase1_claimed_pages: 81,
    phase1_claimed_queries: 102,
    query_offtopic_note: 'Phase1 query class used OFFTOPIC regex on 598 query rows; re-count below',
  },
  issue05: {
    maslak_queries: maslakQ.sort((a, b) => b.impressions - a.impressions),
    zeker_queries: zekerQ.sort((a, b) => b.impressions - a.impressions),
    sariyer_top: sariyerQ.sort((a, b) => b.impressions - a.impressions).slice(0, 15),
    maslak_pages: maslakPages,
    zeker_pages: zekerPages,
  },
  issue07_insaat_queries: insaatQ.sort((a, b) => b.impressions - a.impressions),
  ads_week: adsSummary,
  type_totals: (() => {
    const t = {};
    for (const p of pages) {
      t[p.type] = t[p.type] || { pages: 0, clicks: 0, impressions: 0 };
      t[p.type].pages++;
      t[p.type].clicks += num(p.clicks);
      t[p.type].impressions += num(p.impressions);
    }
    return t;
  })(),
};

// offtopic query recount
const OFFTOPIC_Q =
  /sinema|müze|muzeler|lastik|doğalgaz|dogalgaz|vergi|mil program|thy|metrobus|metrobüs|airpods|black friday|hepsiburada|5g|nüfus|nufus|kira|market fiyat|etkinlik|indirim|ucretsiz muze|ücretsiz müze|otopark|uçak|ucak|grip|deprem|elektrik fatura|noel|yılbaşı|android|beyaz eşya|iphone/i;
const offtopicQueries = queries.filter((q) => OFFTOPIC_Q.test(q.query));
validation.issue03_offtopic.query_offtopic_count = offtopicQueries.length;
validation.issue03_offtopic.query_offtopic_clicks = offtopicQueries.reduce((a, q) => a + q.clicks, 0);
validation.issue03_offtopic.query_offtopic_impressions = offtopicQueries.reduce((a, q) => a + q.impressions, 0);

fs.writeFileSync(path.join(out, 'phase2_validation.json'), JSON.stringify(validation, null, 2), 'utf8');

const blogCols = [
  'url',
  'path',
  'topic',
  'commercial_relevance',
  'gsc_clicks',
  'gsc_impressions',
  'avg_position',
  'ga4_organic_sessions',
  'backlink_status',
  'internal_link_status',
  'content_quality',
  'search_intent',
  'cannibalization_risk',
  'recommended_action',
  'rationale',
  'priority',
  'evidence_confidence',
];
fs.writeFileSync(path.join(out, 'blog_url_action_matrix.csv'), toCsv(blogMatrix, blogCols), 'utf8');

fs.writeFileSync(
  path.join(out, 'hizmet_page_performance.csv'),
  toCsv(validation.issue01_hizmet.exact_service_detail_urls, [
    'path',
    'clicks',
    'impressions',
    'ctr_pct',
    'position',
  ]),
  'utf8'
);

fs.writeFileSync(
  path.join(out, 'local_maslak_zeker_queries.csv'),
  toCsv(
    [
      ...maslakQ.map((q) => ({ area: 'maslak', ...q })),
      ...zekerQ.map((q) => ({ area: 'zekeriyakoy', ...q })),
    ],
    ['area', 'query', 'clicks', 'impressions', 'ctr', 'position']
  ),
  'utf8'
);

fs.writeFileSync(
  path.join(out, 'insaat_queries.csv'),
  toCsv(insaatQ, ['query', 'clicks', 'impressions', 'ctr', 'position']),
  'utf8'
);

console.log(
  JSON.stringify(
    {
      hizmet_detail_count: validation.issue01_hizmet.exact_service_detail_urls.length,
      hizmet_detail_clicks: validation.issue01_hizmet.sum_detail_clicks,
      hizmet_detail_imps: validation.issue01_hizmet.sum_detail_impressions,
      offtopic_blogs: offtopicPages.length,
      offtopic_queries: offtopicQueries.length,
      blog_matrix_rows: blogMatrix.length,
      maslak_q: maslakQ.length,
      zeker_q: zekerQ.length,
      insaat_q: insaatQ.length,
      ads_cols: adsSummary.columns,
    },
    null,
    2
  )
);
