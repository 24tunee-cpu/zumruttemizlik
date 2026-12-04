/**
 * Safety gate: offtopic noindex list must never include cleaning-intent slugs.
 * Run: node scripts/validate-blog-offtopic-noindex.mjs
 */
import assert from 'assert';
import fs from 'fs';

const CLEANING_RE =
  /(temizli|temizlik|yikama|yıkama|hijyen|koltuk|hali-|halı|insaat|inşaat|tadilat|ofis-temiz|villa|tasinma|taşınma|kira-teslim|dis-cephe|dış-cephe|cam-temiz|cam-sil|plaza-dis|bosaltma|dezenfekt|leke|ev-temiz|deep-clean|fine-clean|periyodik-temiz|genel-ev|mutfak-banyo|banyo-temiz|zemin-temiz)/i;

const data = JSON.parse(
  fs.readFileSync('src/config/blog-offtopic-noindex.slugs.json', 'utf8')
);

const cleaningSamples = [
  'ofis-temizligi-fiyatlari-2026-istanbul',
  'insaat-sonrasi-temizlik-fiyatlari-2026',
  'cam-temizligi-fiyatlari-2026-istanbul',
  'kira-teslim-vs-genel-ev-temizligi-2026',
  'tasinma-oncesi-bosaltma-temizligi-kiraci-teslim-2026',
  'etiler-kira-teslim-temizlik-rehberi-2026',
  'istanbulda-kusursuz-bahar-temizligi-icin-iseye-nereden-baslamaliyiz',
];

const offtopicSamples = [
  'istanbul-sinema-bilet-fiyat-neden-artiyor-2026',
  'istanbul-dogalgaz-faturasi-ne-zaman-2026',
  'airpods-bir-taraf-ses-vermiyor',
  'kis-lastigi-zorunlulugu-2026-istanbul',
];

for (const slug of cleaningSamples) {
  assert.equal(data.slugs.includes(slug), false, `cleaning in noindex list: ${slug}`);
  assert.equal(CLEANING_RE.test(slug), true, `cleaning detect: ${slug}`);
}

for (const slug of offtopicSamples) {
  assert.equal(data.slugs.includes(slug), true, `missing offtopic: ${slug}`);
  assert.equal(CLEANING_RE.test(slug), false, `false cleaning on offtopic: ${slug}`);
}

for (const slug of data.slugs) {
  assert.equal(CLEANING_RE.test(slug), false, `list leak cleaning: ${slug}`);
  assert.equal(slug.includes('/'), false, `invalid nested slug: ${slug}`);
}

assert.ok(data.slugs.length >= 50, 'expected substantial offtopic set');
assert.ok(
  (data.protectedCleaningMislabelled || []).length >= 5,
  'expected protected cleaning mislabels'
);

console.log(
  JSON.stringify(
    {
      ok: true,
      offtopicCount: data.slugs.length,
      protectedCleaning: data.protectedCleaningMislabelled.length,
    },
    null,
    2
  )
);
