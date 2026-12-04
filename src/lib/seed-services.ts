/**
 * Kanonik hizmet seed verisi — doğru Türkçe ve SEO odaklı metinler.
 * `prisma/seed.ts` ve `api/seed-admin` aynı kaynağı kullanır.
 */
import type { Prisma, PrismaClient } from '@prisma/client';

export type ServiceSeedRow = Omit<Prisma.ServiceCreateInput, 'id'> & {
  slug: string;
};

export const SERVICE_SEED_DATA: ServiceSeedRow[] = [
  {
    title: 'Ev Temizliği',
    slug: 'ev-temizligi',
    shortDesc:
      'Sarıyer ve Zekeriyaköy odaklı detaylı ev temizliği: mutfak, banyo, zemin ve seçilen alanlar. Tek seferlik veya düzenli paket; kapsam keşifte yazılır.',
    description: `Zekeriyaköy–Sarıyer hattında villa, müstakil ve site dairelerinde mutfak, banyo, yaşam alanı toz/yüzey/zemin temizliğini checklist ile uygularız. Öncelik alanları keşif veya brieften netleşir.

Tek seferlik derin temizlik veya haftalık/aylık paket planlanabilir. Cam, koltuk veya halı temizliği ayrı hizmet olarak eklenebilir.

Çocuklu / evcil hayvanlı hanelerde yüzeye uygun ürün seçilir. Online hesaplayıcı tahmini aralık verir; kesin bedel ücretsiz keşif sonrası yazılır.`,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    icon: 'Home',
    features: [
      'Mutfak ve banyo detay temizliği',
      'Toz alma ve zemin bakımı',
      'Düzenli veya tek seferlik paketler',
      'Sarıyer–Zekeriyaköy odaklı planlama',
      'Keşif sonrası yazılı kapsam',
    ],
    priceRange: 'Ücretsiz keşif sonrası net teklif',
    order: 1,
    isActive: true,
    metaTitle: 'Ev Temizliği İstanbul | Villa & Daire',
    metaDesc:
      'İstanbul ev temizliği: Zekeriyaköy–Sarıyer villa ve daire. Mutfak–banyo detay, ücretsiz keşif. Fiyat hesapla veya hemen ara.',
  },
  {
    title: 'Ofis Temizliği',
    slug: 'ofis-temizligi',
    shortDesc:
      'Mesai dışı plaza ve iş yeri hijyeni: ortak alan, toplantı odası, mutfakette. Maslak–Sarıyer hattı; kapsam keşifte yazılır.',
    description: `Plaza katı, açık ofis ve butik iş yerlerinde masa çevresi, toplantı odası, mutfakette, tuvalet ve ortak koridor checklist’i ile çalışırız. Mesai dışı veya hafta sonu slot tercih edilebilir.

Periyodik (haftalık/aylık) sözleşme veya tek seferlik derin temizlik / taşınma teslimi planlanır. Ofis camı ayrı kalem olabilir.

Maslak–Sarıyer hattı önceliklidir; kesin bedel ücretsiz keşif sonrası yazılır. Online araç yalnızca tahmini aralık verir.`,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    icon: 'Building2',
    features: [
      'Mesai dışı / hafta sonu plan',
      'Ortak alan ve mutfakette hijyeni',
      'Periyodik veya tek seferlik paket',
      'Maslak–Sarıyer plaza hattı',
      'Yazılı kapsam ve keşif teklifi',
    ],
    priceRange: 'Ücretsiz keşif sonrası net teklif',
    order: 2,
    isActive: true,
    metaTitle: 'Ofis Temizliği İstanbul | Plaza & İş Yeri',
    metaDesc:
      'İstanbul ofis ve iş yeri temizliği: plaza, mesai dışı, periyodik paket. Maslak–Sarıyer. Ücretsiz keşif — kurumsal teklif.',
  },
  {
    title: 'Koltuk Yıkama',
    slug: 'koltuk-yikama',
    shortDesc:
      'Koltuk, kanepe ve sandalye yıkama: leke çıkarma, koku giderme ve kumaş tipine özel derinlemesine temizlik. Ev ve ofis için yerinde profesyonel hizmet.',
    description: `Koltuk ve kanepe yıkama hizmetimizle oturma gruplarınızın ömrünü uzatırken yaşam kalitesini artırıyoruz. Gıda lekeleri, evcil hayvan izleri, toz akarları ve kötü kokulara karşı kumaş analiziyle uygun deterjan ve ekstraksiyon yöntemi seçiyoruz.

Profesyonel makinelerle derinlemesine yıkama, emiş gücü yüksek vakumlama ve kontrollü kurutma süreçleri uygulanır. Deri, süet, keten veya sentetik döşemelerde yüzeye zarar vermeden çalışıyoruz.

İstanbul içinde yerinde hizmet ile mobilyalarınızı taşıma zorunluluğu olmadan evinizde veya ofisinizde temizliyoruz. Periyodik yıkama önerileri ve leke önleyici bakım tavsiyeleriyle uzun vadede tasarruf sağlamanıza yardımcı oluyoruz.`,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    icon: 'Sofa',
    features: [
      'Leke ve koku giderme',
      'Kumaş tipine özel ürün seçimi',
      'Ekstraksiyon ile derinlemesine yıkama',
      'Yerinde servis (İstanbul)',
      'Hızlı kuruma süreci',
    ],
    priceRange: 'Ücretsiz keşif sonrası net teklif',
    order: 3,
    isActive: true,
    metaTitle: 'Koltuk Yıkama İstanbul | Kanepe ve Döşeme Temizliği',
    metaDesc:
      'Profesyonel koltuk yıkama ve kanepe temizliği İstanbul’da. Leke çıkarma, koku giderme, yerinde hizmet. Hemen fiyat alın.',
  },
  {
    title: 'Halı Temizliği',
    slug: 'hali-temizligi',
    shortDesc:
      'Halı ve kilim yıkama: makine ve el dokuma halılara özel yöntemler, alerjen ve toz giderme. İstanbul’da yerinde veya fabrika tipi profesyonel temizlik.',
    description: `Halı ve kilimlerinizde biriken toz, alerjen, leke ve kötü kokulara karşı profesyonel halı temizliği sunuyoruz. Makine halılarından el dokuma ürünlere kadar lif yapısına uygun sıcaklık, deterjan ve kurutma süreçleri uygulanır.

Derinlemesine yıkama ile halı ömrünü uzatırken iç mekan hava kalitesini iyileştirirsiniz. Ofis ve ev tipi halılarda ayrı iş akışları; gerekirse yerinde ön işlem veya toplama–teslimat seçenekleriyle esnek hizmet veriyoruz.

İstanbul’da halı yıkama ve halı temizliği arayan müşterilerimize şeffaf metrekare fiyatları ve ücretsiz bilgilendirme sunuyoruz. Lekeli bölgeler için ön değerlendirme ve renk sabitliği testleriyle güvenli sonuç hedefliyoruz.`,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
    icon: 'Square',
    features: [
      'Makine ve el halısına özel işlem',
      'Alerjen ve toz giderme',
      'Leke ön işlem ve derin yıkama',
      'Kontrollü kurutma',
      'İstanbul geneli hizmet',
    ],
    priceRange: 'Ücretsiz keşif sonrası net teklif',
    order: 4,
    isActive: true,
    metaTitle: 'Halı Temizliği İstanbul | Profesyonel Halı Yıkama',
    metaDesc:
      'İstanbul halı temizliği ve halı yıkama. El dokuma ve makine halısına özel yöntemler, leke ve alerjen giderme. Ücretsiz bilgi için arayın.',
  },
  {
    title: 'İnşaat Sonrası Temizlik',
    slug: 'insaat-sonrasi-temizlik',
    shortDesc:
      'Tadilat ve inşaat sonrası detaylı temizlik: inşaat tozu, boya ve sıva izleri, cam ve zemin. Teslime hazır, yaşanabilir mekan için profesyonel ekip.',
    description: `Yeni yapılan veya tadilat görmüş mekânlarda inşaat tozu, boya sıçramaları, çimento ve seramik artıkları ciddi hijyen ve estetik sorunu yaratır. İnşaat sonrası temizlik hizmetimizle daire, villa, ofis veya ticari alanları yaşanabilir seviyeye getiriyoruz.

Endüstriyel süpürgeler, yüzey uyumlu kimyasallar ve detay fırçaları ile fayans derzleri, pimapenler, iç camlar ve teknik hacimler dahil kapsamlı temizlik yapıyoruz. Gerekirse birden fazla gün ve ekip ile teslim tarihine uygun planlama sunuyoruz.

İstanbul’da inşaat sonrası temizlik şirketi arayan müteahhit, ev sahibi ve kiracılara deneyimli kadro ve sigortalı çalışma ile güvence veriyoruz. Teslim öncesi kontrol listesi ile eksiksiz sonuç hedefliyoruz.`,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
    icon: 'HardHat',
    features: [
      'İnşaat tozu ve artık giderme',
      'Boya / sıva lekesi temizliği',
      'Cam, zemin ve banyo detayı',
      'Teslime hazır teslim',
      'İstanbul geneli proje desteği',
    ],
    priceRange: 'Ücretsiz keşif sonrası net teklif',
    order: 5,
    isActive: true,
    metaTitle: 'İnşaat Sonrası Temizlik İstanbul | Fiyat & Teslim',
    metaDesc:
      'İstanbul inşaat sonrası temizlik: ince toz, tadilat teslim. Sarıyer odaklı ekip, ücretsiz keşif, şeffaf kapsam ve fiyat.',
  },
  {
    title: 'Cam Temizliği',
    slug: 'cam-temizligi',
    shortDesc:
      'İç/dış cam, villa, ofis ve vitrin yüzeylerinde lekesiz cam temizliği. Erişim keşifte planlanır; bina cephesi (taş/kompozit) ayrı dış cephe hizmetidir.',
    description: `Villa, site ve ofislerde iç/dış cam, kış bahçesi camı ve vitrin yüzeylerini profesyonel silecek ve iz bırakmayan ürünlerle temizliyoruz. Çerçeve ve pervaz detayı checklist’e dahildir.

Yüksek veya zor erişimli camlarda güvenlik aparatları keşifte belirlenir. Periyodik paketlerle ofis ve site cam bakımı planlanabilir.

Bina taşı / kompozit / boyalı cephe yüzeyi bu hizmetin dışında kalır; o işler dış cephe temizliği olarak ayrı teklif edilir. Kesin bedel ücretsiz keşif sonrası yazılır; online araç yalnızca tahmini aralık verir.`,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
    icon: 'PanelTop',
    features: [
      'İç ve dış cam yüzeyleri',
      'Villa, ofis ve vitrin camı',
      'Güvenli erişim planı',
      'Çerçeve ve pervaz detayı',
      'Periyodik bakım seçeneği',
    ],
    priceRange: 'Ücretsiz keşif sonrası net teklif',
    order: 6,
    isActive: true,
    metaTitle: 'Cam Temizliği İstanbul | Villa & Ofis Cam',
    metaDesc:
      'İstanbul cam temizliği: villa, kış bahçesi, ofis/vitrin. İç/dış yüzey, ücretsiz keşif. Sarıyer hattı — hesapla veya ara.',
  },
  {
    title: 'Dış Cephe Temizliği',
    slug: 'dis-cephe-temizligi',
    shortDesc:
      'Bina ve plaza dış yüzeylerinde güvenli erişimli cephe temizliği. Cam paneller ayrı planlanır; malzeme ve yükseklik keşifte netleşir.',
    description: `Villa, site ve işyeri bina cephelerinde (taş, kompozit, boyalı yüzey vb.) biriken kir, yosun ve şehir kirliliğini yüzeye uygun yöntemle temizliyoruz. Yüksek erişim ve çevre koruması keşifte planlanır.

Cam paneller ayrı cam temizliği kalemi olabilir; kombine işlerde checklist ayrılır. Plaza ve site yönetimleri için sezonluk bakım planı sunulabilir.

Kesin bedel ücretsiz keşif sonrası yazılır; online hesaplayıcı yalnızca tahmini aralık verir. Bahçe düzenleme hizmeti sunulmaz; yalnızca yüzey temizliği yapılır.`,
    image: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=800',
    icon: 'Droplets',
    features: [
      'Bina ve plaza cephe yüzeyi',
      'Güvenli erişim ve çevre koruması',
      'Malzeme uyumlu uygulama',
      'Cam paneller ayrı planlanabilir',
      'Keşif sonrası yazılı teklif',
    ],
    priceRange: 'Ücretsiz keşif sonrası net teklif',
    order: 7,
    isActive: true,
    metaTitle: 'Dış Cephe Temizliği İstanbul | Bina & Plaza',
    metaDesc:
      'İstanbul dış cephe temizliği: bina ve plaza yüzeyi, güvenli erişim. Cam ayrı planlanır. Ücretsiz keşif — teklif için ara.',
  },
];

const LEGACY_SLUGS_TO_DEACTIVATE = ['hali-yikama'] as const;

export async function upsertCanonicalServices(prisma: PrismaClient): Promise<number> {
  for (const row of SERVICE_SEED_DATA) {
    const { slug, ...rest } = row;
    await prisma.service.upsert({
      where: { slug },
      create: { slug, ...rest },
      update: {
        title: rest.title,
        description: rest.description,
        shortDesc: rest.shortDesc,
        image: rest.image ?? null,
        icon: rest.icon,
        features: rest.features,
        priceRange: rest.priceRange ?? null,
        order: rest.order,
        isActive: rest.isActive,
        metaTitle: rest.metaTitle ?? null,
        metaDesc: rest.metaDesc ?? null,
      },
    });
  }

  await prisma.service.updateMany({
    where: { slug: { in: [...LEGACY_SLUGS_TO_DEACTIVATE] } },
    data: { isActive: false },
  });

  return SERVICE_SEED_DATA.length;
}
