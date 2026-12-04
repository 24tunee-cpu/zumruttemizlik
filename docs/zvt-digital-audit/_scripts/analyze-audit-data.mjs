/**
 * Salt-okunur audit-data analizi → docs/zvt-digital-audit/data/*.csv + summary.json
 * Run: node docs/zvt-digital-audit/_scripts/analyze-audit-data.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '../../..');
const outDir = path.join(root, 'docs/zvt-digital-audit/data');
const gscDir = path.join(root, 'audit-data', 'Yeni klasör (2)');

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  if (!lines.length) return { headers: [], rows: [] };
  const headers = lines[0].split(',');
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    // naive CSV: first col may contain commas rarely — GSC exports use simple format
    const cols = [];
    let cur = '';
    let inQ = false;
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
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
    headers.forEach((h, idx) => {
      obj[h.trim()] = (cols[idx] ?? '').trim();
    });
    rows.push(obj);
  }
  return { headers, rows };
}

function num(v) {
  if (v == null || v === '') return 0;
  const s = String(v).replace('%', '').replace(/\./g, '').replace(',', '.');
  // TR format: 7.14% already stripped; 1.72 with dot as decimal in GSC TR exports often uses . for decimal
  const n = parseFloat(String(v).replace('%', '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

function pctFrom(clicks, imps) {
  if (!imps) return 0;
  return (clicks / imps) * 100;
}

const BRAND = /zümrüt|zumrut|zvt|vedat/i;
const OFFTOPIC =
  /sinema|müze|muzeler|lastik|doğalgaz|dogalgaz|vergi|mil program|thy|metrobus|metrobüs|airpods|black friday|hepsiburada|5g|nüfus|nufus|kira|market fiyat|etkinlik|indirim|ucretsiz muze|ücretsiz müze|otopark|uçak|ucak|grip|deprem|elektrik fatura|noel|yılbaşı|android|beyaz eşya|beyaz-esya/i;
const MONEY =
  /inşaat|insaat|tadilat|villa|ofis|plaza|dış cephe|dis cephe|cam temiz|koltuk|halı|hali|taşınma|tasinma|teslim|sıfır daire|sifir|müteahhit|mutahhit|fiyat|ücret|ucret|temizlik şirketi|temizlik sirketi|temizlik firm/i;
const LOCAL =
  /sarıyer|sariyer|zekeriyaköy|zekeriyakoy|maslak|tarabya|bahçeköy|bahcekoy|uskumruköy|uskumrukoy|beşiktaş|besiktas|şişli|sisli|kağıthane|kagithane|istinye|yeniköy|yenikoy|kilyos|pendik|maltepe|ataşehir|atasehir|kadıköy|kadikoy|üsküdar|uskudar|fatih|bakırköy|bakirkoy/i;

function classifyQuery(q) {
  const tags = [];
  if (BRAND.test(q)) tags.push('marka');
  if (OFFTOPIC.test(q)) tags.push('alakasiz');
  if (MONEY.test(q)) tags.push('ticari');
  if (LOCAL.test(q)) tags.push('yerel');
  if (/temizlik|yıkama|yikama|temiz/i.test(q) && !tags.includes('alakasiz')) tags.push('hizmet');
  if (!tags.length) tags.push('diger');
  return tags.join('|');
}

function pageType(url) {
  const u = url.replace('https://www.zumrutvaditemizlik.com', '');
  if (u === '/' || u === '') return 'home';
  if (u.startsWith('/blog')) return 'blog';
  if (u.startsWith('/hizmetler')) return 'hizmet';
  if (u.startsWith('/bolgeler')) return 'bolge';
  if (u.startsWith('/cozumler')) return 'cozum';
  if (u.startsWith('/geo-sss')) return 'geo-sss';
  if (u.startsWith('/fiyat')) return 'fiyat';
  if (u.startsWith('/randevu') || u.startsWith('/iletisim')) return 'donusum';
  if (u.startsWith('/sss')) return 'sss';
  return 'diger';
}

function isOfftopicUrl(url) {
  return OFFTOPIC.test(url) || /sinema|muzeler|lastik|dogalgaz|vergi|thy|metrobus|airpods|black-friday|5g|nufus|kira|market-fiyat|etkinlik|indirim|otopark|ucak|grip|deprem|elektrik|noel|android|beyaz-esya|hepsiburada/i.test(url);
}

const queriesRaw = fs.readFileSync(path.join(gscDir, 'Sorgular.csv'), 'utf8');
const pagesRaw = fs.readFileSync(path.join(gscDir, 'Sayfa sayısı.csv'), 'utf8');
const chartRaw = fs.readFileSync(path.join(gscDir, 'Grafik.csv'), 'utf8');

const { rows: queries } = parseCsv(queriesRaw);
const { rows: pages } = parseCsv(pagesRaw);
const { rows: chart } = parseCsv(chartRaw);

const qNorm = queries.map((r) => {
  const clicks = num(r['Tıklamalar']);
  const imps = num(r['Gösterimler']);
  const pos = num(r['Pozisyon']);
  const ctr = imps ? pctFrom(clicks, imps) : num(String(r['TO']).replace('%', ''));
  const query = r['En çok yapılan sorgular'] || '';
  return {
    query,
    clicks,
    impressions: imps,
    ctr_pct: +ctr.toFixed(2),
    position: pos,
    class: classifyQuery(query),
  };
});

const pNorm = pages.map((r) => {
  const clicks = num(r['Tıklamalar']);
  const imps = num(r['Gösterimler']);
  const pos = num(r['Pozisyon']);
  const url = r['En alakalı sayfalar'] || '';
  return {
    url,
    path: url.replace('https://www.zumrutvaditemizlik.com', '') || '/',
    clicks,
    impressions: imps,
    ctr_pct: +(imps ? pctFrom(clicks, imps) : 0).toFixed(2),
    position: pos,
    type: pageType(url),
    offtopic: isOfftopicUrl(url) ? 1 : 0,
  };
});

const chartNorm = chart
  .filter((r) => r['Tarih'])
  .map((r) => ({
    date: r['Tarih'],
    clicks: num(r['Tıklamalar']),
    impressions: num(r['Gösterimler']),
    ctr_pct: +(num(String(r['TO']).replace('%', '')) || pctFrom(num(r['Tıklamalar']), num(r['Gösterimler']))).toFixed(2),
    position: num(r['Pozisyon']),
  }));

const sumClicks = (arr) => arr.reduce((a, b) => a + b.clicks, 0);
const sumImps = (arr) => arr.reduce((a, b) => a + b.impressions, 0);

const byType = {};
for (const p of pNorm) {
  byType[p.type] = byType[p.type] || { clicks: 0, impressions: 0, pages: 0 };
  byType[p.type].clicks += p.clicks;
  byType[p.type].impressions += p.impressions;
  byType[p.type].pages += 1;
}

const offtopicQ = qNorm.filter((q) => q.class.includes('alakasiz'));
const moneyQ = qNorm.filter((q) => q.class.includes('ticari') && !q.class.includes('alakasiz'));
const localQ = qNorm.filter((q) => q.class.includes('yerel') && !q.class.includes('alakasiz'));
const brandQ = qNorm.filter((q) => q.class.includes('marka'));

const ctrGaps = [...pNorm]
  .filter((p) => p.impressions >= 80 && p.ctr_pct < 2 && p.position <= 25)
  .sort((a, b) => b.impressions - a.impressions);

const queryCtrGaps = [...qNorm]
  .filter((q) => q.impressions >= 40 && q.clicks <= 1 && !q.class.includes('alakasiz'))
  .sort((a, b) => b.impressions - a.impressions);

const kwOpp = [...qNorm]
  .filter((q) => !q.class.includes('alakasiz') && q.impressions >= 15)
  .map((q) => {
    let pot = 'dusuk';
    if (q.class.includes('ticari') && q.class.includes('yerel')) pot = 'yuksek';
    else if (q.class.includes('ticari')) pot = 'orta-yuksek';
    else if (q.class.includes('yerel') || q.class.includes('hizmet')) pot = 'orta';
    return { ...q, commercial_potential: pot };
  })
  .sort((a, b) => {
    const rank = { yuksek: 3, 'orta-yuksek': 2, orta: 1, dusuk: 0 };
    return rank[b.commercial_potential] - rank[a.commercial_potential] || b.impressions - a.impressions;
  });

function toCsv(rows, cols) {
  const esc = (v) => {
    const s = String(v ?? '');
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  return [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
}

fs.writeFileSync(
  path.join(outDir, 'page_performance.csv'),
  toCsv(
    pNorm.sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions),
    ['url', 'path', 'type', 'offtopic', 'clicks', 'impressions', 'ctr_pct', 'position']
  ),
  'utf8'
);

fs.writeFileSync(
  path.join(outDir, 'keyword_opportunities.csv'),
  toCsv(kwOpp.slice(0, 300), [
    'query',
    'clicks',
    'impressions',
    'ctr_pct',
    'position',
    'class',
    'commercial_potential',
  ]),
  'utf8'
);

fs.writeFileSync(
  path.join(outDir, 'gsc_ctr_gaps_pages.csv'),
  toCsv(ctrGaps, ['url', 'path', 'type', 'clicks', 'impressions', 'ctr_pct', 'position']),
  'utf8'
);

fs.writeFileSync(
  path.join(outDir, 'gsc_ctr_gaps_queries.csv'),
  toCsv(queryCtrGaps.slice(0, 150), [
    'query',
    'clicks',
    'impressions',
    'ctr_pct',
    'position',
    'class',
  ]),
  'utf8'
);

fs.writeFileSync(
  path.join(outDir, 'gsc_daily.csv'),
  toCsv(chartNorm, ['date', 'clicks', 'impressions', 'ctr_pct', 'position']),
  'utf8'
);

const last30 = chartNorm.slice(-30);
const prev30 = chartNorm.slice(-60, -30);

const summary = {
  gsc_filter: 'Web, Son 16 ay (Filtreler.csv)',
  query_rows: qNorm.length,
  page_rows: pNorm.length,
  chart_days: chartNorm.length,
  chart_date_min: chartNorm[0]?.date,
  chart_date_max: chartNorm[chartNorm.length - 1]?.date,
  totals_from_queries: {
    clicks: sumClicks(qNorm),
    impressions: sumImps(qNorm),
    note: 'Satır toplamı GSC gizlilik/anonim nedeniyle panel toplamıyla eşit olmayabilir',
  },
  totals_from_pages: {
    clicks: sumClicks(pNorm),
    impressions: sumImps(pNorm),
  },
  totals_from_chart: {
    clicks: sumClicks(chartNorm),
    impressions: sumImps(chartNorm),
  },
  last30_vs_prev30: {
    last30_clicks: sumClicks(last30),
    last30_imps: sumImps(last30),
    prev30_clicks: sumClicks(prev30),
    prev30_imps: sumImps(prev30),
  },
  by_page_type: byType,
  offtopic_queries: {
    count: offtopicQ.length,
    clicks: sumClicks(offtopicQ),
    impressions: sumImps(offtopicQ),
  },
  money_queries: {
    count: moneyQ.length,
    clicks: sumClicks(moneyQ),
    impressions: sumImps(moneyQ),
  },
  local_queries: {
    count: localQ.length,
    clicks: sumClicks(localQ),
    impressions: sumImps(localQ),
  },
  brand_queries: {
    count: brandQ.length,
    clicks: sumClicks(brandQ),
    impressions: sumImps(brandQ),
  },
  offtopic_pages: {
    count: pNorm.filter((p) => p.offtopic).length,
    clicks: sumClicks(pNorm.filter((p) => p.offtopic)),
    impressions: sumImps(pNorm.filter((p) => p.offtopic)),
  },
  top_ctr_gap_pages: ctrGaps.slice(0, 20),
  top_money_zero_click_queries: queryCtrGaps.filter((q) => q.class.includes('ticari')).slice(0, 25),
  top_local_zero_click: queryCtrGaps.filter((q) => q.class.includes('yerel')).slice(0, 25),
};

fs.writeFileSync(path.join(outDir, 'analysis_summary.json'), JSON.stringify(summary, null, 2), 'utf8');
console.log(JSON.stringify(summary, null, 2));
