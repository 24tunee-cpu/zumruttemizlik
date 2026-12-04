/**
 * Build-time llms-full.txt blog envanteri — tsx gerektirmez (Vercel NODE_ENV=production).
 * Runtime cron FS yazmaz; canlı liste: /llms-inventory.txt
 *
 * 2026-12-04: Offtopic/stale dump yasak — yalnız temizlik niyetli örnekler (max 40) + pointer.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';

const SECTION_START = '## Otomatik Blog Envanteri (GEO)';
const SECTION_END = '## GEO SSS Mini Sayfalar';
const MAX_EMBEDDED = 40;

/** blog-offtopic-noindex.ts ile hizalı (mjs — TS import yok) */
const CLEANING_INTENT_RE =
  /(temizli|temizlik|yikama|yıkama|hijyen|koltuk|hali-|halı|insaat|inşaat|tadilat|ofis-temiz|(^|-)ofis(-|$)|villa|tasinma|taşınma|kira-teslim|dis-cephe|dış-cephe|cam-temiz|cam-sil|plaza-dis|bosaltma|dezenfekt|leke|ev-temiz|deep-clean|fine-clean|periyodik-temiz|genel-ev|mutfak-banyo|banyo-temiz|zemin-temiz)/i;

const OFFTOPIC_PATTERN_RE =
  /(sinema|dogalgaz|doğalgaz|elektrik-faturasi|vergi-dairesi|emlak-vergisi|belediye-vergi|vergi-takvimi|vergi-iadesi|thy-mil|otopark|metrobus|metrobüs|airpods|black-friday|cyber-monday|hepsiburada|trendyol|amazon-tr|5g-kapsama|whatsapp-|istanbulkart|muzeler|nufus-mudurlugu|nufus-artisi|grip-sezonu|-asisi-|kayak-sezonu|balik-pazari|tuketici-kredisi|enflasyon|ucak-bileti|konser-etkinlik|iphone-|android-yeni|android-guncelleme|trafik-ceza|kira-fiyatlari|kira-artisi|kira-artis|kira-sozlesmesi|market-fiyatlari|yaz-etkinlik|cocuk-atolye|deprem-zamani|konut-sigortasi|iett-otobus|ulasim-zammi|uludag-kayak|sahte-indirim|kasim-indirim|vizyon-kasim|kahve-kulturu|anaokulu|kres-ucret|pet-kuafor)/i;

function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXTAUTH_URL ||
    'https://www.zumrutvaditemizlik.com';
  return raw.replace(/\/$/, '');
}

function canWrite(dir) {
  const probe = path.join(dir, `.llms-write-probe-${process.pid}`);
  try {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(probe, 'ok');
    fs.unlinkSync(probe);
    return true;
  } catch {
    return false;
  }
}

function patchSection(content, block) {
  if (content.includes(SECTION_START)) {
    const startIdx = content.indexOf(SECTION_START);
    const endIdx = content.includes(SECTION_END) ? content.indexOf(SECTION_END) : content.length;
    return content.slice(0, startIdx) + block + (endIdx < content.length ? content.slice(endIdx) : '');
  }
  if (content.includes(SECTION_END)) {
    return content.replace(SECTION_END, `${block}${SECTION_END}`);
  }
  return `${content.trimEnd()}\n\n${block}`;
}

function isCleaningIntent(post) {
  const hay = [post.slug, post.title, post.category].filter(Boolean).join(' ');
  if (!CLEANING_INTENT_RE.test(hay)) return false;
  if (OFFTOPIC_PATTERN_RE.test(post.slug) && !CLEANING_INTENT_RE.test(post.slug)) return false;
  return true;
}

async function main() {
  if (!process.env.DATABASE_URL) {
    console.log('[llms:inventory] DATABASE_URL yok — atlandı');
    return;
  }

  const rootDir = process.cwd();
  const rootFile = path.resolve(rootDir, 'llms-full.txt');
  const publicFile = path.resolve(rootDir, 'public', 'llms-full.txt');
  const publicDir = path.dirname(publicFile);

  if (!canWrite(publicDir)) {
    console.log('[llms:inventory] FS yazılamıyor — atlandı');
    return;
  }

  const sourcePath = fs.existsSync(rootFile) ? rootFile : publicFile;
  if (!fs.existsSync(sourcePath)) {
    console.log('[llms:inventory] llms-full.txt yok — atlandı');
    return;
  }

  const prisma = new PrismaClient();
  try {
    const base = siteUrl();
    const posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { updatedAt: 'desc' },
      take: 400,
      select: { slug: true, title: true, category: true, updatedAt: true },
    });

    const cleaning = posts.filter(isCleaningIntent).slice(0, MAX_EMBEDDED);
    const now = new Date().toISOString().slice(0, 10);
    const lines = [
      SECTION_START,
      `- Son otomatik güncelleme: ${now}`,
      `- Bu dosyada sabit uzun blog listesi tutulmaz (stale/offtopic sızıntı önleme).`,
      `- Canlı tam envanter: ${base}/llms-inventory.txt`,
      `- Gömülü örnek (temizlik niyeti, max ${MAX_EMBEDDED}): ${cleaning.length} / yayınlanan tarama ${posts.length}`,
      `- AI alıntısı için öncelik: /hizmetler/*, /bolgeler/sariyer*, temizlik niyetli bloglar; alakasız gündem yazıları otorite kaynağı değildir.`,
      '',
    ];
    for (const p of cleaning) {
      lines.push(
        `- [${p.title}](${base}/blog/${p.slug}): ${p.category} — güncelleme ${p.updatedAt.toISOString().slice(0, 10)}`
      );
    }
    lines.push('');
    const block = `${lines.join('\n')}\n`;

    let content = fs.readFileSync(sourcePath, 'utf8');
    content = patchSection(content, block);
    content = content.replace(/- Son güncelleme: \d{4}-\d{2}-\d{2}/, `- Son güncelleme: ${now}`);

    try {
      fs.writeFileSync(rootFile, content, 'utf8');
    } catch {
      // kök yazılamazsa public yeterli
    }
    fs.writeFileSync(publicFile, content, 'utf8');
    console.log(`[llms:inventory] ok — cleaning ${cleaning.length} (tarama ${posts.length})`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error('[llms:inventory] hata (build devam eder):', e?.message || e);
  process.exitCode = 0;
});
