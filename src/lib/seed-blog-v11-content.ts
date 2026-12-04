/**
 * 100 v11 money/lead blog — inşaat HT + fiyat + Sarıyer müşteri niyeti.
 * Drip 5/gün. Üretilir: node scripts/generate-v11-money-blog-content.mjs
 */
import type { BlogSeedPost } from './seed-blog';
import { makePricingGuidePost, type PricingGuideConfig } from './blog-commercial-html';

const IMG = {
  "home": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200",
  "office": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
  "sofa": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200",
  "carpet": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200",
  "window": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200",
  "build": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200",
  "villa": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
  "city": "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200"
} as const;
const SERVICE = {
  "ev": {
    "href": "/hizmetler/ev-temizligi",
    "label": "Ev temizliği"
  },
  "ofis": {
    "href": "/hizmetler/ofis-temizligi",
    "label": "Ofis temizliği"
  },
  "insaat": {
    "href": "/hizmetler/insaat-sonrasi-temizlik",
    "label": "İnşaat sonrası temizlik"
  },
  "koltuk": {
    "href": "/hizmetler/koltuk-yikama",
    "label": "Koltuk yıkama"
  },
  "hali": {
    "href": "/hizmetler/hali-yikama",
    "label": "Halı yıkama"
  },
  "cam": {
    "href": "/hizmetler/cam-temizligi",
    "label": "Cam temizliği"
  },
  "cephe": {
    "href": "/hizmetler/dis-cephe-temizligi",
    "label": "Dış cephe temizliği"
  }
} as const;
const AREA = {
  "sariyer": {
    "href": "/bolgeler/sariyer",
    "label": "Sarıyer temizlik"
  },
  "zeker": {
    "href": "/bolgeler/sariyer/zekeriyakoy",
    "label": "Zekeriyaköy temizlik"
  },
  "maslak": {
    "href": "/bolgeler/sariyer/maslak",
    "label": "Maslak temizlik"
  },
  "tarabya": {
    "href": "/bolgeler/sariyer/tarabya",
    "label": "Tarabya temizlik"
  },
  "bahce": {
    "href": "/bolgeler/sariyer/bahcekoy",
    "label": "Bahçeköy temizlik"
  },
  "uskum": {
    "href": "/bolgeler/sariyer/uskumrukoy",
    "label": "Uskumruköy temizlik"
  },
  "sisli": {
    "href": "/bolgeler/sisli",
    "label": "Şişli temizlik"
  },
  "besiktas": {
    "href": "/bolgeler/besiktas",
    "label": "Beşiktaş temizlik"
  },
  "kadikoy": {
    "href": "/bolgeler/kadikoy",
    "label": "Kadıköy temizlik"
  },
  "umraniye": {
    "href": "/bolgeler/umraniye",
    "label": "Ümraniye temizlik"
  },
  "atasehir": {
    "href": "/bolgeler/atasehir",
    "label": "Ataşehir temizlik"
  },
  "bakirkoy": {
    "href": "/bolgeler/bakirkoy",
    "label": "Bakırköy temizlik"
  },
  "kagithane": {
    "href": "/bolgeler/kagithane",
    "label": "Kağıthane temizlik"
  },
  "uskudar": {
    "href": "/bolgeler/uskudar",
    "label": "Üsküdar temizlik"
  },
  "maltepe": {
    "href": "/bolgeler/maltepe",
    "label": "Maltepe temizlik"
  },
  "kartal": {
    "href": "/bolgeler/kartal",
    "label": "Kartal temizlik"
  },
  "pendik": {
    "href": "/bolgeler/pendik",
    "label": "Pendik temizlik"
  },
  "fatih": {
    "href": "/bolgeler/fatih",
    "label": "Fatih temizlik"
  },
  "eyup": {
    "href": "/bolgeler/eyupsultan",
    "label": "Eyüpsultan temizlik"
  },
  "zeytinburnu": {
    "href": "/bolgeler/zeytinburnu",
    "label": "Zeytinburnu temizlik"
  }
} as const;

export type V11Topic = {
  slug: string;
  title: string;
  keyword: string;
  category: string;
  hook: string;
  audience: string;
  durationHint: string;
  service: keyof typeof SERVICE;
  area: keyof typeof AREA;
  image: keyof typeof IMG;
  compareNote: string;
  priceFactors: string[];
  scenarios: string[];
  scopeIn: string[];
  scopeOut: string[];
  steps: string[];
  mistakes: string[];
  priceNote: string;
  faq: Array<{ q: string; a: string }>;
  tags: string[];
};

const TOPICS: V11Topic[] = [
  {
    "slug": "insaat-teslim-oncesi-temizlik-kontrol-listesi-2026",
    "title": "İnşaat Teslim Öncesi Temizlik Kontrol Listesi 2026",
    "keyword": "inşaat teslim öncesi temizlik",
    "category": "Lead Money",
    "hook": "Mobilyadan önce ince toz + pervaz + ıslak hacim checklist’i yazılmazsa teslim sonrası şikâyet büyür.",
    "audience": "Yeni daire / müteahhit",
    "durationHint": "m²+sınıf",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Standart ev turu teslim tozunu bitirmez.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "inşaat teslim öncesi temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "inşaat teslim öncesi temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "inşaat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-insaat-sonrasi-temizlik-teklif-rehberi-2026",
    "title": "Sarıyer İnşaat Sonrası Temizlik Teklifi: 2026 Rehber",
    "keyword": "Sarıyer inşaat sonrası temizlik",
    "category": "Lead Money",
    "hook": "m² + kirlilik sınıfı + cam/pervaz; WhatsApp foto ile hızlanır, kesin rakam keşifle.",
    "audience": "Sarıyer lead",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Online sabit fiyat yanıltıcıdır.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer inşaat sonrası temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer inşaat sonrası temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "sarıyer",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "zekeriyakoy-villa-teslim-temizligi-maliyet-2026",
    "title": "Zekeriyaköy Villa Teslim Temizliği Maliyeti 2026",
    "keyword": "Zekeriyaköy villa teslim temizliği",
    "category": "Lead Money",
    "hook": "Villa m², kat ve alçı tozu teklifi şişirir; peyzaj dahil değildir.",
    "audience": "Villa teslim",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "zeker",
    "image": "villa",
    "compareNote": "Apartman daire paketiyle kıyaslanmaz.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Zekeriyaköy villa teslim temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Zekeriyaköy villa teslim temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "villa",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "tadilat-sonrasi-temizlik-fiyati-nasil-hesaplanir-2026",
    "title": "Tadilat Sonrası Temizlik Fiyatı Nasıl Hesaplanır?",
    "keyword": "tadilat sonrası temizlik fiyatı",
    "category": "Lead Money",
    "hook": "Boya sıçrantısı, zemin koruma ve toz sınıfı ayrı satır ister; tek m² yetmez.",
    "audience": "Tadilat bitiren",
    "durationHint": "m²",
    "service": "insaat",
    "area": "kadikoy",
    "image": "build",
    "compareNote": "Usta “biz temizleriz” ile profesyonel tur farklıdır.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "tadilat sonrası temizlik fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "tadilat sonrası temizlik fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "tadilat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sifir-daire-temizlik-ucreti-istanbul-2026",
    "title": "Sıfır Daire Temizlik Ücreti İstanbul 2026",
    "keyword": "sıfır daire temizlik ücreti",
    "category": "Lead Money",
    "hook": "İnce alçı tozu + pencere içi; mobilya öncesi plan en ucuz yoldur.",
    "audience": "Yeni teslim",
    "durationHint": "m²",
    "service": "insaat",
    "area": "atasehir",
    "image": "build",
    "compareNote": "Oturulan ev paketi yeterli değildir.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "sıfır daire temizlik ücreti için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "sıfır daire temizlik ücreti ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "sıfır daire",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "kaba-ve-ince-insaat-temizligi-fark-fiyat-2026",
    "title": "Kaba vs İnce İnşaat Temizliği: Fiyat Farkı",
    "keyword": "kaba ince inşaat temizliği fiyat",
    "category": "Lead Money",
    "hook": "Kaba moloz sonrası ince tur ayrı gündür; tek fiyata sıkıştırmak risklidir.",
    "audience": "Şantiye/teslim",
    "durationHint": "Aşama",
    "service": "insaat",
    "area": "kagithane",
    "image": "build",
    "compareNote": "Aynı gün iki aşama her m²’de olmaz.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "kaba ince inşaat temizliği fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "kaba ince inşaat temizliği fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kaba ince",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "maslak-plaza-teslim-temizligi-lead-2026",
    "title": "Maslak Plaza Teslim Temizliği: Lead Rehberi",
    "keyword": "Maslak plaza teslim temizliği",
    "category": "Lead Money",
    "hook": "Güvenlik + mesai dışı slot + toz sınıfı teklifi belirler.",
    "audience": "Plaza / ofis",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "maslak",
    "image": "office",
    "compareNote": "Ev inşaat paketiyle karıştırılmaz.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Maslak plaza teslim temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Maslak plaza teslim temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "maslak",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "anahtar-teslim-daire-temizlik-ne-kadar-2026",
    "title": "Anahtar Teslim Daire Temizlik Ne Kadar? 2026",
    "keyword": "anahtar teslim daire temizlik",
    "category": "Lead Money",
    "hook": "Oturuma hazır checklist; inşaat işçiliği ve peyzaj yok.",
    "audience": "Anahtar teslim",
    "durationHint": "m²",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Online tahmin → keşif teyidi.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "anahtar teslim daire temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "anahtar teslim daire temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "anahtar",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "boya-badana-sonrasi-temizlik-ucreti-2026",
    "title": "Boya Badana Sonrası Temizlik Ücreti 2026",
    "keyword": "boya badana sonrası temizlik ücreti",
    "category": "Lead Money",
    "hook": "Sıçrantı kimyası yanlış seçilirse yüzey çizilir; keşif şart.",
    "audience": "Boya bitimi",
    "durationHint": "m²",
    "service": "insaat",
    "area": "sisli",
    "image": "build",
    "compareNote": "Standart silme yeterli olmayabilir.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "boya badana sonrası temizlik ücreti için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "boya badana sonrası temizlik ücreti ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "boya",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "insaat-toz-temizligi-neden-pahali-2026",
    "title": "İnşaat Toz Temizliği Neden Daha Pahalı?",
    "keyword": "inşaat toz temizliği fiyat",
    "category": "Lead Money",
    "hook": "İnce toz ekip + çok tur ister; tek geçiş “ucuz” genelde yetersiz kalır.",
    "audience": "Fiyat soran",
    "durationHint": "m²",
    "service": "insaat",
    "area": "besiktas",
    "image": "build",
    "compareNote": "m² tek başına sınıfı gizler.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "inşaat toz temizliği fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "inşaat toz temizliği fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "toz",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "tarabya-yeni-konut-teslim-temizlik-2026",
    "title": "Tarabya Yeni Konut Teslim Temizliği 2026",
    "keyword": "Tarabya teslim temizliği",
    "category": "Lead Money",
    "hook": "Boğaz hattı erişim + ince toz; sabah slotu genelde verimlidir.",
    "audience": "Tarabya",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "tarabya",
    "image": "build",
    "compareNote": "Aynı gün garanti değildir.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Tarabya teslim temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Tarabya teslim temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "tarabya",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "bahcekoy-villa-insaat-temizlik-teklif-2026",
    "title": "Bahçeköy Villa İnşaat Temizlik Teklifi",
    "keyword": "Bahçeköy villa inşaat temizliği",
    "category": "Lead Money",
    "hook": "Orman hattı rota + villa m² keşifte yazılır; bahçe düzenleme yok.",
    "audience": "Villa",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "bahce",
    "image": "villa",
    "compareNote": "Peyzaj yoktur.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Bahçeköy villa inşaat temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Bahçeköy villa inşaat temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "bahçeköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "uskumrukoy-teslim-temizlik-randevu-2026",
    "title": "Uskumruköy Teslim Temizlik Randevusu 2026",
    "keyword": "Uskumruköy teslim temizliği",
    "category": "Lead Money",
    "hook": "Erken rezervasyon rota çakışmasını önler.",
    "audience": "Uskumruköy",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "uskum",
    "image": "build",
    "compareNote": "Kış erişiminde sabah tercih.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Uskumruköy teslim temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Uskumruköy teslim temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "uskumruköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "mutahhit-icin-insaat-temizlik-sozlesme-2026",
    "title": "Müteahhit İçin İnşaat Temizlik Sözleşmesi Notları",
    "keyword": "müteahhit inşaat temizliği",
    "category": "Lead Money",
    "hook": "Yazılı checklist + aşama (kaba/ince) ihtilafı keser.",
    "audience": "Müteahhit",
    "durationHint": "Proje",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Sözlü “her şey dahil” tehlikeli.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "müteahhit inşaat temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "müteahhit inşaat temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "müteahhit",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ofis-teslim-oncesi-temizlik-maliyeti-2026",
    "title": "Ofis Teslim Öncesi Temizlik Maliyeti 2026",
    "keyword": "ofis teslim öncesi temizlik",
    "category": "Lead Money",
    "hook": "Workstation tozu + ıslak hacim + güvenlik izni fiyatı etkiler.",
    "audience": "Ofis teslim",
    "durationHint": "m²",
    "service": "insaat",
    "area": "maslak",
    "image": "office",
    "compareNote": "Mobilya sonrası tur daha pahalıya patlar.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "ofis teslim öncesi temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "ofis teslim öncesi temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "ofis teslim",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "aluminyum-dograma-sonrasi-toz-temizlik-2026",
    "title": "Alüminyum Doğrama Sonrası Toz Temizliği",
    "keyword": "doğrama sonrası temizlik",
    "category": "Lead Money",
    "hook": "Profil olukları ve cam kenarı atlanırsa toz geri döner.",
    "audience": "Tadilat",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "umraniye",
    "image": "build",
    "compareNote": "Cam paketi ayrı eklenebilir.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "doğrama sonrası temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "doğrama sonrası temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "doğrama",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "seramik-doseme-sonrasi-temizlik-fiyat-2026",
    "title": "Seramik Döşeme Sonrası Temizlik Fiyatı",
    "keyword": "seramik sonrası temizlik",
    "category": "Lead Money",
    "hook": "Harç artığı yanlış ürünle matlaşır; keşifte malzeme sorulur.",
    "audience": "Döşeme bitimi",
    "durationHint": "m²",
    "service": "insaat",
    "area": "kartal",
    "image": "build",
    "compareNote": "Zemin cilası hizmeti değildir.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "seramik sonrası temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "seramik sonrası temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "seramik",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "insaat-sonrasi-cam-dahil-mi-fiyat-2026",
    "title": "İnşaat Sonrası Cam Dahil mi? Fiyat Etkisi",
    "keyword": "inşaat sonrası cam temizliği",
    "category": "Lead Money",
    "hook": "Cam/pervaz ayrı satır olmazsa teklif şişer veya eksik kalır.",
    "audience": "Teslim",
    "durationHint": "m²+cam",
    "service": "insaat",
    "area": "sariyer",
    "image": "window",
    "compareNote": "İç/dış erişim süreye yansır.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "inşaat sonrası cam temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "inşaat sonrası cam temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "cam",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "yenikoy-sifir-daire-temizlik-lead-2026",
    "title": "Yeniköy Sıfır Daire Temizlik: Lead Özeti",
    "keyword": "Yeniköy sıfır daire temizliği",
    "category": "Lead Money",
    "hook": "Foto + m² WhatsApp’ta hızlandırır; kesin keşif sonrası.",
    "audience": "Yeniköy",
    "durationHint": "m²",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Sabit internet fiyatı yok.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Yeniköy sıfır daire temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Yeniköy sıfır daire temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "yeniköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "istinye-tadilat-temizlik-ucreti-2026",
    "title": "İstinye Tadilat Temizlik Ücreti 2026",
    "keyword": "İstinye tadilat temizliği",
    "category": "Lead Money",
    "hook": "Site girişi + toz sınıfı; erken brifing sürprizi keser.",
    "audience": "İstinye",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Periyodik ev paketiyle aynı değil.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "İstinye tadilat temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "İstinye tadilat temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "istinye",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "kilyos-yazlik-teslim-temizlik-2026",
    "title": "Kilyos Yazlık Teslim Temizliği 2026",
    "keyword": "Kilyos yazlık teslim temizliği",
    "category": "Lead Money",
    "hook": "Sezon öncesi slot erken dolar; toz + cam birlikte planlanır.",
    "audience": "Yazlık",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "sariyer",
    "image": "villa",
    "compareNote": "Aynı gün garanti değil.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Kilyos yazlık teslim temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Kilyos yazlık teslim temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kilyos",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "besiktas-insaat-sonrasi-temizlik-fiyat-2026",
    "title": "Beşiktaş İnşaat Sonrası Temizlik Fiyatı",
    "keyword": "Beşiktaş inşaat sonrası temizlik",
    "category": "Lead Money",
    "hook": "Kat erişimi ve otopark notu teklifi etkiler.",
    "audience": "Beşiktaş",
    "durationHint": "m²",
    "service": "insaat",
    "area": "besiktas",
    "image": "build",
    "compareNote": "Online = tahmin.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Beşiktaş inşaat sonrası temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Beşiktaş inşaat sonrası temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "beşiktaş",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sisli-yeni-daire-temizlik-paketi-2026",
    "title": "Şişli Yeni Daire Temizlik Paketi 2026",
    "keyword": "Şişli yeni daire temizliği",
    "category": "Lead Money",
    "hook": "İnce toz odaklı paket; mobilya taşıma dahil değil.",
    "audience": "Şişli",
    "durationHint": "m²",
    "service": "insaat",
    "area": "sisli",
    "image": "build",
    "compareNote": "Taşınma sonrası ayrı niyet.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Şişli yeni daire temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Şişli yeni daire temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "şişli",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "kadikoy-tadilat-sonrasi-temizlik-lead-2026",
    "title": "Kadıköy Tadilat Sonrası Temizlik Lead Rehberi",
    "keyword": "Kadıköy tadilat temizliği",
    "category": "Lead Money",
    "hook": "Anadolu Yakası rota planı randevuyu belirler.",
    "audience": "Kadıköy",
    "durationHint": "m²",
    "service": "insaat",
    "area": "kadikoy",
    "image": "build",
    "compareNote": "Keşif dışı ekstra ayrı.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Kadıköy tadilat temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Kadıköy tadilat temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kadıköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "umraniye-insaat-temizlik-ne-kadar-2026",
    "title": "Ümraniye İnşaat Temizlik Ne Kadar? 2026",
    "keyword": "Ümraniye inşaat temizliği",
    "category": "Lead Money",
    "hook": "m² + sınıf + ıslak hacim; foto ile ön tahmin.",
    "audience": "Ümraniye",
    "durationHint": "m²",
    "service": "insaat",
    "area": "umraniye",
    "image": "build",
    "compareNote": "Sabit tek rakam yok.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Ümraniye inşaat temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Ümraniye inşaat temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "ümraniye",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "atasehir-rezidans-teslim-temizlik-2026",
    "title": "Ataşehir Rezidans Teslim Temizliği 2026",
    "keyword": "Ataşehir rezidans teslim temizliği",
    "category": "Lead Money",
    "hook": "Yönetim onayı + ince toz; plaza prosedürü benzeri.",
    "audience": "Rezidans",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "atasehir",
    "image": "build",
    "compareNote": "Ev paketi yetmez.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Ataşehir rezidans teslim temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Ataşehir rezidans teslim temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "ataşehir",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "bakirkoy-sifir-konut-temizlik-fiyat-2026",
    "title": "Bakırköy Sıfır Konut Temizlik Fiyatı",
    "keyword": "Bakırköy sıfır konut temizliği",
    "category": "Lead Money",
    "hook": "Teslim tozu mobilyadan önce çıkarılmalı.",
    "audience": "Bakırköy",
    "durationHint": "m²",
    "service": "insaat",
    "area": "bakirkoy",
    "image": "build",
    "compareNote": "Kaba tur yetmez.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Bakırköy sıfır konut temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Bakırköy sıfır konut temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "bakırköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "fatih-eski-bina-tadilat-temizlik-2026",
    "title": "Fatih Eski Bina Tadilat Temizliği 2026",
    "keyword": "Fatih tadilat temizliği",
    "category": "Lead Money",
    "hook": "Asansörsüz kat bilgisi süre ve fiyata yansır.",
    "audience": "Fatih",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "fatih",
    "image": "build",
    "compareNote": "Önceden yazın.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Fatih tadilat temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Fatih tadilat temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "fatih",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "maltepe-insaat-sonrasi-temizlik-lead-2026",
    "title": "Maltepe İnşaat Sonrası Temizlik: Lead Notu",
    "keyword": "Maltepe inşaat sonrası temizlik",
    "category": "Lead Money",
    "hook": "Cam balkon montaj tozu ayrı kalem olabilir.",
    "audience": "Maltepe",
    "durationHint": "m²",
    "service": "insaat",
    "area": "maltepe",
    "image": "build",
    "compareNote": "Standart camdan farklı.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Maltepe inşaat sonrası temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Maltepe inşaat sonrası temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "maltepe",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "pendik-villa-teslim-temizlik-ucreti-2026",
    "title": "Pendik Villa Teslim Temizlik Ücreti 2026",
    "keyword": "Pendik villa teslim temizliği",
    "category": "Lead Money",
    "hook": "Geniş ilçede rota + villa m² keşif ister.",
    "audience": "Pendik villa",
    "durationHint": "Keşif",
    "service": "insaat",
    "area": "pendik",
    "image": "villa",
    "compareNote": "Peyzaj yok.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Pendik villa teslim temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Pendik villa teslim temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "pendik",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ev-temizligi-fiyatlari-istanbul-2026-lead",
    "title": "Ev Temizliği Fiyatları İstanbul 2026: Lead Tablo",
    "keyword": "ev temizliği fiyatları İstanbul",
    "category": "Lead Money",
    "hook": "m², dolu/boş ve ıslak hacim teklifi belirler; “sabit ucuz” tuzağına düşmeyin.",
    "audience": "Fiyat arayan",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Online hesap = tahmin.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "ev temizliği fiyatları İstanbul için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "ev temizliği fiyatları İstanbul ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "fiyat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "temizlikci-fiyatlari-2026-gercekci-aralik",
    "title": "Temizlikçi Fiyatları 2026: Gerçekçi Aralık",
    "keyword": "temizlikçi fiyatları",
    "category": "Lead Money",
    "hook": "Saatlik ile paket m² farklıdır; kapsam yazılmadan kıyas yanıltır.",
    "audience": "Karşılaştıran",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Platform en ucuz ≠ en iyi.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "temizlikçi fiyatları için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "temizlikçi fiyatları ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "temizlikçi",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ofis-temizligi-fiyatlari-aylik-ne-kadar-2026",
    "title": "Ofis Temizliği Fiyatları: Aylık Ne Kadar?",
    "keyword": "ofis temizliği fiyatları aylık",
    "category": "Lead Money",
    "hook": "Frekans birim maliyeti düşürür; tek sefer açılış ayrı pakettir.",
    "audience": "Ofis yöneticisi",
    "durationHint": "Frekans",
    "service": "ofis",
    "area": "maslak",
    "image": "office",
    "compareNote": "Gece slotu ek maliyet olabilir.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "ofis temizliği fiyatları aylık için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "ofis temizliği fiyatları aylık ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "ofis fiyat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "koltuk-yikama-fiyati-2026-hesap-rehberi",
    "title": "Koltuk Yıkama Fiyatı 2026: Hesap Rehberi",
    "keyword": "koltuk yıkama fiyatı",
    "category": "Lead Money",
    "hook": "Parça/takım + leke + erişim; tek kanepe ile L takım aynı kalem değil.",
    "audience": "Salon",
    "durationHint": "Takıma göre",
    "service": "koltuk",
    "area": "sariyer",
    "image": "sofa",
    "compareNote": "m² mantığı hâkim değildir.",
    "priceFactors": [
      "Takım / parça adedi",
      "Kumaş tipi ve leke yaşı",
      "Pet / koku ek işlemi",
      "Kuruma süresi planı",
      "Villa / apartman erişimi"
    ],
    "scenarios": [
      "Tek kanepe + kuruma",
      "Takım (3+1) yarım gün",
      "Leke odaklı lokal",
      "Pet koku ek süre"
    ],
    "scopeIn": [
      "Yerinde yıkama",
      "Kumaşa uygun ürün",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "koltuk yıkama fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "koltuk yıkama fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "koltuk fiyat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "hali-yikama-fiyatlari-m2-2026-lead",
    "title": "Halı Yıkama Fiyatları m² 2026 Lead",
    "keyword": "halı yıkama fiyatları",
    "category": "Lead Money",
    "hook": "m² + leke/pet + kuruma alanı; evde vs atölye farklıdır.",
    "audience": "Halı",
    "durationHint": "m²",
    "service": "hali",
    "area": "sariyer",
    "image": "carpet",
    "compareNote": "Taşıma ayrı not.",
    "priceFactors": [
      "Halı m²",
      "Leke ve pet notu",
      "Evde yıkama vs taşıma",
      "Kuruma alanı",
      "Kat / asansör"
    ],
    "scenarios": [
      "Küçük kilim",
      "Salon hali ölçü",
      "Çoklu hali paket",
      "Kalın villa hali"
    ],
    "scopeIn": [
      "Ölçüye göre yıkama",
      "Leke kontrolü",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "halı yıkama fiyatları için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "halı yıkama fiyatları ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "halı",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "cam-temizligi-fiyati-daire-villa-2026",
    "title": "Cam Temizliği Fiyatı: Daire vs Villa 2026",
    "keyword": "cam temizliği fiyatı",
    "category": "Lead Money",
    "hook": "Panel sayısı + dış erişim + yükseklik; Boğaz tuzu ek süre doğurabilir.",
    "audience": "Cam",
    "durationHint": "Panele göre",
    "service": "cam",
    "area": "sariyer",
    "image": "window",
    "compareNote": "Plaza onayı ayrı.",
    "priceFactors": [
      "Cam paneli sayısı",
      "İç / dış erişim",
      "Yükseklik ve güvenlik",
      "Site / yönetici onayı",
      "Tuz–toz (Boğaz hattı)"
    ],
    "scenarios": [
      "Daire iç cam",
      "Cam balkon sonrası",
      "Villa cephe cam",
      "Plaza cam onayı"
    ],
    "scopeIn": [
      "Panel temizliği",
      "İç/dış plan",
      "Güvenli erişim"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "cam temizliği fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "cam temizliği fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "cam fiyat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "villa-temizlik-fiyati-sariyer-2026-lead",
    "title": "Villa Temizlik Fiyatı Sarıyer 2026",
    "keyword": "villa temizlik fiyatı Sarıyer",
    "category": "Lead Money",
    "hook": "Kat, bahçe kenarı yüzey (peyzaj değil) ve erişim keşifte yazılır.",
    "audience": "Villa",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "zeker",
    "image": "villa",
    "compareNote": "Apartman paketiyle kıyaslama.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "villa temizlik fiyatı Sarıyer için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "villa temizlik fiyatı Sarıyer ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "villa fiyat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "derin-temizlik-fiyati-ne-kadar-2026",
    "title": "Derin Temizlik Fiyatı Ne Kadar? 2026",
    "keyword": "derin temizlik fiyatı",
    "category": "Lead Money",
    "hook": "Standart turdan daha uzun checklist; “her yer parlatma” vaadi yok.",
    "audience": "Derin temizlik",
    "durationHint": "Bir gün+",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Kapsam yazılı olmalı.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "derin temizlik fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "derin temizlik fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "derin",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "tasinma-sonrasi-temizlik-ucreti-2026-lead",
    "title": "Taşınma Sonrası Temizlik Ücreti 2026",
    "keyword": "taşınma sonrası temizlik ücreti",
    "category": "Lead Money",
    "hook": "Boş ev avantajı vardır; inşaat tozu varsa paket değişir.",
    "audience": "Taşınma",
    "durationHint": "m²",
    "service": "ev",
    "area": "kadikoy",
    "image": "home",
    "compareNote": "Depozito iadesi için checklist.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "taşınma sonrası temizlik ücreti için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "taşınma sonrası temizlik ücreti ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "taşınma",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "saatlik-temizlik-mi-paket-mi-ucuz-2026",
    "title": "Saatlik Temizlik mi Paket mi Daha Ucuz?",
    "keyword": "saatlik temizlik paket fiyat",
    "category": "Lead Money",
    "hook": "Kapsam netse paket öngörülebilir; saatlik sürpriz süre şişirebilir.",
    "audience": "Karar",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Yazılı iş listesi şart.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "saatlik temizlik paket fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "saatlik temizlik paket fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "saatlik",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "temizlik-sirketi-fiyatlari-karsilastirma-2026",
    "title": "Temizlik Şirketi Fiyatları Karşılaştırma 2026",
    "keyword": "temizlik şirketi fiyatları",
    "category": "Lead Money",
    "hook": "En düşük teklif değil; kapsam + checklist kıyaslayın.",
    "audience": "Firma seçen",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Sözlü vaat yeterli değil.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "temizlik şirketi fiyatları için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "temizlik şirketi fiyatları ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "şirket",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ucretsiz-kesif-temizlik-fiyat-mantigi-2026",
    "title": "Ücretsiz Keşif Temizlik: Fiyat Mantığı",
    "keyword": "ücretsiz keşif temizlik",
    "category": "Lead Money",
    "hook": "Keşif satış baskısı değil; kirlilik ve erişim için bilgi turudur.",
    "audience": "İlk kez",
    "durationHint": "Kısa keşif",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Online tahmin sözleşme değildir.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "ücretsiz keşif temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "ücretsiz keşif temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "keşif",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "fiyat-hesaplama-sonrasi-neden-degisir-2026",
    "title": "Fiyat Hesaplama Sonrası Neden Değişir?",
    "keyword": "fiyat hesaplama temizlik",
    "category": "Lead Money",
    "hook": "Foto/m² eksikliği ve gizli kirlilik sapmayı büyütür.",
    "audience": "Online kullanan",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Keşif teyidi normaldir.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "fiyat hesaplama temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "fiyat hesaplama temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "hesaplama",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "dis-cephe-temizlik-fiyati-2026-lead",
    "title": "Dış Cephe Temizlik Fiyatı 2026 Lead",
    "keyword": "dış cephe temizlik fiyatı",
    "category": "Lead Money",
    "hook": "Alan + malzeme + erişim; peyzaj/bahçe düzenleme yoktur.",
    "audience": "Cephe",
    "durationHint": "Keşif",
    "service": "cephe",
    "area": "sariyer",
    "image": "villa",
    "compareNote": "Yalnız yüzey temizliği.",
    "priceFactors": [
      "Cephe alanı ve malzeme",
      "Erişim yöntemi",
      "Kir / tuz birikimi",
      "Site koordinasyonu",
      "Peyzaj yok — yalnız yüzey"
    ],
    "scenarios": [
      "Küçük villa cephe",
      "Site blok koordinasyon",
      "Boğaz tuzu bakım",
      "Boyasız yüzey temizliği"
    ],
    "scopeIn": [
      "Yüzey temizliği",
      "Erişim planı",
      "Malzeme uyumu"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "dış cephe temizlik fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "dış cephe temizlik fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "cephe",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "periyodik-ev-temizlik-aylik-ucret-2026",
    "title": "Periyodik Ev Temizlik Aylık Ücret 2026",
    "keyword": "periyodik ev temizlik aylık",
    "category": "Lead Money",
    "hook": "Haftalık/aylık frekans birim fiyatı düşürür; ilk tur derin olabilir.",
    "audience": "Abonelik",
    "durationHint": "Frekans",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "İptal/erteleme yazılı.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "periyodik ev temizlik aylık için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "periyodik ev temizlik aylık ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "periyodik",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ofis-temizlik-sozlesme-fiyat-2026",
    "title": "Ofis Temizlik Sözleşme Fiyatı 2026",
    "keyword": "ofis temizlik sözleşme fiyatı",
    "category": "Lead Money",
    "hook": "m² + frekans + mesai dışı; ortak alan ayrı satır olabilir.",
    "audience": "FM / yönetici",
    "durationHint": "Sözleşme",
    "service": "ofis",
    "area": "maslak",
    "image": "office",
    "compareNote": "Tek sefer ≠ abonelik.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "ofis temizlik sözleşme fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "ofis temizlik sözleşme fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "sözleşme",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "kose-koltuk-yikama-fiyat-hesabi-2026",
    "title": "Köşe Koltuk Yıkama Fiyat Hesabı 2026",
    "keyword": "köşe koltuk yıkama fiyat",
    "category": "Lead Money",
    "hook": "L/köşe yüzey ve minder sayısı tekli kanepeden fazladır.",
    "audience": "Köşe takım",
    "durationHint": "Yarım gün+",
    "service": "koltuk",
    "area": "sariyer",
    "image": "sofa",
    "compareNote": "×3 formülü yanlış.",
    "priceFactors": [
      "Takım / parça adedi",
      "Kumaş tipi ve leke yaşı",
      "Pet / koku ek işlemi",
      "Kuruma süresi planı",
      "Villa / apartman erişimi"
    ],
    "scenarios": [
      "Tek kanepe + kuruma",
      "Takım (3+1) yarım gün",
      "Leke odaklı lokal",
      "Pet koku ek süre"
    ],
    "scopeIn": [
      "Yerinde yıkama",
      "Kumaşa uygun ürün",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "köşe koltuk yıkama fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "köşe koltuk yıkama fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "köşe",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "3-1-koltuk-takimi-yikama-fiyat-2026",
    "title": "3+1 Koltuk Takımı Yıkama Fiyatı 2026",
    "keyword": "3+1 koltuk takımı yıkama fiyatı",
    "category": "Lead Money",
    "hook": "Takım paketi parça toplamından farklı fiyatlanabilir.",
    "audience": "Salon takımı",
    "durationHint": "Yarım gün",
    "service": "koltuk",
    "area": "besiktas",
    "image": "sofa",
    "compareNote": "Kuruma planı şart.",
    "priceFactors": [
      "Takım / parça adedi",
      "Kumaş tipi ve leke yaşı",
      "Pet / koku ek işlemi",
      "Kuruma süresi planı",
      "Villa / apartman erişimi"
    ],
    "scenarios": [
      "Tek kanepe + kuruma",
      "Takım (3+1) yarım gün",
      "Leke odaklı lokal",
      "Pet koku ek süre"
    ],
    "scopeIn": [
      "Yerinde yıkama",
      "Kumaşa uygun ürün",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "3+1 koltuk takımı yıkama fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "3+1 koltuk takımı yıkama fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "takım",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "yuksek-kat-cam-temizlik-fiyat-2026",
    "title": "Yüksek Kat Cam Temizlik Fiyatı 2026",
    "keyword": "yüksek kat cam temizliği fiyat",
    "category": "Lead Money",
    "hook": "Güvenlik + dış erişim maliyeti artırır; site onayı önceden.",
    "audience": "Yüksek kat",
    "durationHint": "Keşif",
    "service": "cam",
    "area": "sisli",
    "image": "window",
    "compareNote": "DIY riskli.",
    "priceFactors": [
      "Cam paneli sayısı",
      "İç / dış erişim",
      "Yükseklik ve güvenlik",
      "Site / yönetici onayı",
      "Tuz–toz (Boğaz hattı)"
    ],
    "scenarios": [
      "Daire iç cam",
      "Cam balkon sonrası",
      "Villa cephe cam",
      "Plaza cam onayı"
    ],
    "scopeIn": [
      "Panel temizliği",
      "İç/dış plan",
      "Güvenli erişim"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "yüksek kat cam temizliği fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "yüksek kat cam temizliği fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "yüksek kat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "site-ortak-alan-temizlik-fiyat-2026",
    "title": "Site Ortak Alan Temizlik Fiyatı 2026",
    "keyword": "site ortak alan temizlik fiyatı",
    "category": "Lead Money",
    "hook": "Merdiven, asansör holü, çöp odası ayrı checklist ister.",
    "audience": "Site yönetimi",
    "durationHint": "Keşif",
    "service": "ofis",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Daire içi paket değildir.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "site ortak alan temizlik fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "site ortak alan temizlik fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "site",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "insaat-sonrasi-temizlik-m2-fiyat-2026",
    "title": "İnşaat Sonrası Temizlik m² Fiyat 2026",
    "keyword": "inşaat sonrası temizlik m² fiyat",
    "category": "Lead Money",
    "hook": "m² taban + sınıf çarpanı; cam/pervaz eklenince sapar.",
    "audience": "m² soran",
    "durationHint": "m²",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Tek rakam her şantiyeye uymaz.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "inşaat sonrası temizlik m² fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "inşaat sonrası temizlik m² fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "m² fiyat",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "temizlik-fiyatini-dusuren-5-ipuucu-2026",
    "title": "Temizlik Fiyatını Düşüren 5 İpucu 2026",
    "keyword": "temizlik fiyatını düşürme",
    "category": "Lead Money",
    "hook": "Boş ev, net kapsam, esnek slot ve frekans maliyeti düşürür.",
    "audience": "Bütçe",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Kapsamı budamak ≠ ucuzluk.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "temizlik fiyatını düşürme için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "temizlik fiyatını düşürme ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "ipucu",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ucuz-temizlik-neden-pahaliya-patlar-2026",
    "title": "Ucuz Temizlik Neden Pahalıya Patlar?",
    "keyword": "ucuz temizlik riski",
    "category": "Lead Money",
    "hook": "Eksik checklist ve yanlış kimyasal yeniden iş + hasar demektir.",
    "audience": "Kalite",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "En düşük teklif tuzak olabilir.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "ucuz temizlik riski için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "ucuz temizlik riski ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "ucuz",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "whatsapp-temizlik-teklifi-nasil-alinir-2026",
    "title": "WhatsApp Temizlik Teklifi Nasıl Alınır?",
    "keyword": "WhatsApp temizlik teklifi",
    "category": "Lead Money",
    "hook": "m²/foto/parça + adres hattı; net rakam çoğu zaman keşif ister.",
    "audience": "Hızlı lead",
    "durationHint": "Brifing",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Eksik bilgi sapmayı büyütür.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "WhatsApp temizlik teklifi için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "WhatsApp temizlik teklifi ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "whatsapp",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "randevu-oncesi-temizlik-fiyat-netlestirme-2026",
    "title": "Randevu Öncesi Temizlik Fiyatı Netleştirme",
    "keyword": "randevu temizlik fiyat",
    "category": "Lead Money",
    "hook": "Yazılı kapsam onaylanmadan ekip yola çıkmaz; sürpriz dil yok.",
    "audience": "Randevu",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Keşif dışı ekstra ayrı teklif.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "randevu temizlik fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "randevu temizlik fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "randevu",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-ev-temizligi-musteri-rehberi-2026",
    "title": "Sarıyer Ev Temizliği: Müşteri Rehberi 2026",
    "keyword": "Sarıyer ev temizliği",
    "category": "Lead Money",
    "hook": "Zekeriyaköy–Boğaz hattı öncelikli; yazılı checklist + keşif.",
    "audience": "Sarıyer",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "İlçe geneli tek fiyat yok.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "sarıyer",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "zekeriyakoy-ev-temizligi-neden-yerel-2026",
    "title": "Zekeriyaköy Ev Temizliği: Neden Yerel Ekip?",
    "keyword": "Zekeriyaköy ev temizliği",
    "category": "Lead Money",
    "hook": "Villa erişimi ve rota bilgisi randevuyu hızlandırır.",
    "audience": "Zekeriyaköy",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "zeker",
    "image": "villa",
    "compareNote": "Peyzaj dahil değil.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Zekeriyaköy ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Zekeriyaköy ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "zekeriyaköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "maslak-ofis-temizligi-lead-paket-2026",
    "title": "Maslak Ofis Temizliği Lead Paket 2026",
    "keyword": "Maslak ofis temizliği",
    "category": "Lead Money",
    "hook": "Plaza güvenlik + gece slotu; frekans teklifi düşürür.",
    "audience": "Maslak ofis",
    "durationHint": "Frekans",
    "service": "ofis",
    "area": "maslak",
    "image": "office",
    "compareNote": "Açılış turu ayrı.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Maslak ofis temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Maslak ofis temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "maslak ofis",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-koltuk-yikama-teklif-2026-lead",
    "title": "Sarıyer Koltuk Yıkama Teklifi 2026",
    "keyword": "Sarıyer koltuk yıkama teklifi",
    "category": "Lead Money",
    "hook": "Parça foto + kumaş notu WhatsApp’ta yeterli ön bilgi verir.",
    "audience": "Sarıyer",
    "durationHint": "Takıma göre",
    "service": "koltuk",
    "area": "sariyer",
    "image": "sofa",
    "compareNote": "Kuruma 4–12 saat tipik.",
    "priceFactors": [
      "Takım / parça adedi",
      "Kumaş tipi ve leke yaşı",
      "Pet / koku ek işlemi",
      "Kuruma süresi planı",
      "Villa / apartman erişimi"
    ],
    "scenarios": [
      "Tek kanepe + kuruma",
      "Takım (3+1) yarım gün",
      "Leke odaklı lokal",
      "Pet koku ek süre"
    ],
    "scopeIn": [
      "Yerinde yıkama",
      "Kumaşa uygun ürün",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer koltuk yıkama teklifi için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer koltuk yıkama teklifi ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "koltuk",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "tarabya-ev-temizlik-randevu-lead-2026",
    "title": "Tarabya Ev Temizlik Randevu Lead 2026",
    "keyword": "Tarabya ev temizliği",
    "category": "Lead Money",
    "hook": "Trafik slot seçimini etkiler; sabah genelde verimli.",
    "audience": "Tarabya",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "tarabya",
    "image": "home",
    "compareNote": "Aynı gün garanti değil.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Tarabya ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Tarabya ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "tarabya",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "bahcekoy-villa-temizlik-fiyat-lead-2026",
    "title": "Bahçeköy Villa Temizlik Fiyat Lead",
    "keyword": "Bahçeköy villa temizliği",
    "category": "Lead Money",
    "hook": "Orman hattı + villa m²; bahçe düzenleme hizmeti yok.",
    "audience": "Bahçeköy",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "bahce",
    "image": "villa",
    "compareNote": "Yüzey kenarı ≠ peyzaj.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Bahçeköy villa temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Bahçeköy villa temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "bahçeköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "uskumrukoy-ev-temizlik-erken-rezervasyon-2026",
    "title": "Uskumruköy Ev Temizlik: Erken Rezervasyon",
    "keyword": "Uskumruköy ev temizliği",
    "category": "Lead Money",
    "hook": "Rota planı yoğun günde slotu korur.",
    "audience": "Uskumruköy",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "uskum",
    "image": "home",
    "compareNote": "Kış sabahı tercih.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Uskumruköy ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Uskumruköy ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "uskumruköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-cam-temizligi-bogaz-tuzu-2026",
    "title": "Sarıyer Cam Temizliği: Boğaz Tuzu Etkisi",
    "keyword": "Sarıyer cam temizliği",
    "category": "Lead Money",
    "hook": "Tuz filmi periyodik bakım ister; tek tur mucize değildir.",
    "audience": "Boğaz hattı",
    "durationHint": "Panele göre",
    "service": "cam",
    "area": "sariyer",
    "image": "window",
    "compareNote": "Dış erişim onaylı.",
    "priceFactors": [
      "Cam paneli sayısı",
      "İç / dış erişim",
      "Yükseklik ve güvenlik",
      "Site / yönetici onayı",
      "Tuz–toz (Boğaz hattı)"
    ],
    "scenarios": [
      "Daire iç cam",
      "Cam balkon sonrası",
      "Villa cephe cam",
      "Plaza cam onayı"
    ],
    "scopeIn": [
      "Panel temizliği",
      "İç/dış plan",
      "Güvenli erişim"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer cam temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer cam temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "cam",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ferahevler-temizlik-hizmeti-yakin-2026",
    "title": "Ferahevler Temizlik Hizmeti: Yakın Ekip 2026",
    "keyword": "Ferahevler temizlik",
    "category": "Lead Money",
    "hook": "Sarıyer üs hattı; hızlı keşif için m²/foto paylaşın.",
    "audience": "Ferahevler",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Adres hattı site-contact ile uyumlu.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Ferahevler temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Ferahevler temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "ferahevler",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "emirgan-ev-temizligi-lead-2026",
    "title": "Emirgan Ev Temizliği Lead 2026",
    "keyword": "Emirgan ev temizliği",
    "category": "Lead Money",
    "hook": "Sahil hattı erişim notu randevuyu netleştirir.",
    "audience": "Emirgan",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Cam tuzu ek olabilir.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Emirgan ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Emirgan ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "emirgan",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "resitpasa-ev-temizlik-lead-2026",
    "title": "Reşitpaşa Ev Temizlik Lead 2026",
    "keyword": "Reşitpaşa ev temizliği",
    "category": "Lead Money",
    "hook": "Sarıyer iç hat; dolu/boş ev bilgisi teklifi hızlandırır.",
    "audience": "Reşitpaşa",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Online tahmin keşifle.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Reşitpaşa ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Reşitpaşa ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "reşitpaşa",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-hali-yikama-musteri-2026",
    "title": "Sarıyer Halı Yıkama Müşteri Rehberi 2026",
    "keyword": "Sarıyer halı yıkama",
    "category": "Lead Money",
    "hook": "m² + leke; kuruma alanı randevu gününe yazılır.",
    "audience": "Sarıyer",
    "durationHint": "m²",
    "service": "hali",
    "area": "sariyer",
    "image": "carpet",
    "compareNote": "Pet notu ek süre.",
    "priceFactors": [
      "Halı m²",
      "Leke ve pet notu",
      "Evde yıkama vs taşıma",
      "Kuruma alanı",
      "Kat / asansör"
    ],
    "scenarios": [
      "Küçük kilim",
      "Salon hali ölçü",
      "Çoklu hali paket",
      "Kalın villa hali"
    ],
    "scopeIn": [
      "Ölçüye göre yıkama",
      "Leke kontrolü",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer halı yıkama için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer halı yıkama ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "halı",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "zekeriyakoy-koltuk-yikama-villa-lead-2026",
    "title": "Zekeriyaköy Koltuk Yıkama Villa Lead",
    "keyword": "Zekeriyaköy koltuk yıkama villa",
    "category": "Lead Money",
    "hook": "Villa erişimi + kuruma alanı; peyzaj yok.",
    "audience": "Villa",
    "durationHint": "Keşif",
    "service": "koltuk",
    "area": "zeker",
    "image": "sofa",
    "compareNote": "Apartman turundan farklı.",
    "priceFactors": [
      "Takım / parça adedi",
      "Kumaş tipi ve leke yaşı",
      "Pet / koku ek işlemi",
      "Kuruma süresi planı",
      "Villa / apartman erişimi"
    ],
    "scenarios": [
      "Tek kanepe + kuruma",
      "Takım (3+1) yarım gün",
      "Leke odaklı lokal",
      "Pet koku ek süre"
    ],
    "scopeIn": [
      "Yerinde yıkama",
      "Kumaşa uygun ürün",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Zekeriyaköy koltuk yıkama villa için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Zekeriyaköy koltuk yıkama villa ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "zekeriyaköy",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "maslak-cam-temizlik-plaza-lead-2026",
    "title": "Maslak Cam Temizlik Plaza Lead 2026",
    "keyword": "Maslak cam temizliği",
    "category": "Lead Money",
    "hook": "Yönetici onayı olmadan dış cam planlanmaz.",
    "audience": "Plaza",
    "durationHint": "Keşif",
    "service": "cam",
    "area": "maslak",
    "image": "window",
    "compareNote": "Güvenlik prosedürü.",
    "priceFactors": [
      "Cam paneli sayısı",
      "İç / dış erişim",
      "Yükseklik ve güvenlik",
      "Site / yönetici onayı",
      "Tuz–toz (Boğaz hattı)"
    ],
    "scenarios": [
      "Daire iç cam",
      "Cam balkon sonrası",
      "Villa cephe cam",
      "Plaza cam onayı"
    ],
    "scopeIn": [
      "Panel temizliği",
      "İç/dış plan",
      "Güvenli erişim"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Maslak cam temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Maslak cam temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "maslak cam",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-villa-temizlik-paketi-lead-2026",
    "title": "Sarıyer Villa Temizlik Paketi Lead 2026",
    "keyword": "Sarıyer villa temizlik paketi",
    "category": "Lead Money",
    "hook": "Kat + ıslak hacim + cam opsiyon; bahçe düzenleme yok.",
    "audience": "Villa",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "sariyer",
    "image": "villa",
    "compareNote": "Keşif şart.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer villa temizlik paketi için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer villa temizlik paketi ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "villa paket",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "bogaz-hatti-temizlik-firmasi-secimi-2026",
    "title": "Boğaz Hattı Temizlik Firması Seçimi 2026",
    "keyword": "Boğaz hattı temizlik firması",
    "category": "Lead Money",
    "hook": "Yazılı kapsam, yerel rota ve Maps yorumu; ucuzluk tek kriter değil.",
    "audience": "Firma seçen",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Peyzaj vaadi kırmızı bayrak.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Boğaz hattı temizlik firması için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Boğaz hattı temizlik firması ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "firma",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-temizlik-sirketi-neden-yerel-2026",
    "title": "Sarıyer Temizlik Şirketi: Neden Yerel?",
    "keyword": "Sarıyer temizlik şirketi",
    "category": "Lead Money",
    "hook": "Aynı gün slot ihtimali ve semt bilgisi avantajdır; garanti değildir.",
    "audience": "Sarıyer",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Kapasiteye bağlı.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer temizlik şirketi için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer temizlik şirketi ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "şirket",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "istinyepark-yakin-ofis-temizlik-2026",
    "title": "İstinye Civarı Ofis Temizlik Lead 2026",
    "keyword": "İstinye ofis temizliği",
    "category": "Lead Money",
    "hook": "Mesai dışı + güvenlik; frekans birim fiyatı düşürür.",
    "audience": "Ofis",
    "durationHint": "Frekans",
    "service": "ofis",
    "area": "sariyer",
    "image": "office",
    "compareNote": "Tek sefer açılış ayrı.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "İstinye ofis temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "İstinye ofis temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "istinye ofis",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-derin-temizlik-musteri-2026",
    "title": "Sarıyer Derin Temizlik Müşteri Notu 2026",
    "keyword": "Sarıyer derin temizlik",
    "category": "Lead Money",
    "hook": "Checklist uzunluğu fiyatı belirler; abartılı “steril” iddia yok.",
    "audience": "Derin",
    "durationHint": "Bir gün+",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Yazılı kapsam.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer derin temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer derin temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "derin",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "zeytinburnu-aile-evi-temizlik-fiyat-lead-2026",
    "title": "Zeytinburnu Aile Evi Temizlik Fiyat Lead",
    "keyword": "Zeytinburnu ev temizliği fiyat",
    "category": "Lead Money",
    "hook": "Mutfak-banyo odaklı plan; periyodik seçenek sunulabilir.",
    "audience": "Zeytinburnu",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "zeytinburnu",
    "image": "home",
    "compareNote": "Cam eklenirse süre uzar.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Zeytinburnu ev temizliği fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Zeytinburnu ev temizliği fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "zeytinburnu",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "villa-temizlik-firmasi-nasil-secilir-2026",
    "title": "Villa Temizlik Firması Nasıl Seçilir? 2026",
    "keyword": "villa temizlik firması",
    "category": "Lead Money",
    "hook": "Keşif, yazılı checklist, sigorta sorusu; peyzaj vaadi olmayanı seçin.",
    "audience": "Villa sahibi",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "zeker",
    "image": "villa",
    "compareNote": "En ucuz teklif tuzak.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "villa temizlik firması için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "villa temizlik firması ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "villa firma",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "dubleks-temizlik-fiyati-ne-kadar-2026",
    "title": "Dubleks Temizlik Fiyatı Ne Kadar? 2026",
    "keyword": "dubleks temizlik fiyatı",
    "category": "Lead Money",
    "hook": "İki kat + merdiven süresi; standart 2+1 ile kıyaslanmaz.",
    "audience": "Dubleks",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Cam ayrı kalem.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "dubleks temizlik fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "dubleks temizlik fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "dubleks",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "site-yonetimi-temizlik-teklifi-2026",
    "title": "Site Yönetimi Temizlik Teklifi 2026",
    "keyword": "site yönetimi temizlik teklifi",
    "category": "Lead Money",
    "hook": "Ortak alan checklist + frekans; daire içi ayrı sözleşmedir.",
    "audience": "Yönetici",
    "durationHint": "Keşif",
    "service": "ofis",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Yazılı kapsam şart.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "site yönetimi temizlik teklifi için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "site yönetimi temizlik teklifi ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "site yönetim",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "plaza-ofis-temizlik-gece-vardiya-2026",
    "title": "Plaza Ofis Temizlik Gece Vardiya 2026",
    "keyword": "plaza ofis temizlik gece",
    "category": "Lead Money",
    "hook": "Güvenlik kartı + mesai dışı maliyeti; frekansla amorti edilir.",
    "audience": "Plaza",
    "durationHint": "Gece",
    "service": "ofis",
    "area": "maslak",
    "image": "office",
    "compareNote": "Tek sefer ≠ abonelik.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "plaza ofis temizlik gece için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "plaza ofis temizlik gece ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "gece",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "acilis-oncesi-ofis-temizlik-paketi-2026",
    "title": "Açılış Öncesi Ofis Temizlik Paketi 2026",
    "keyword": "açılış öncesi ofis temizliği",
    "category": "Lead Money",
    "hook": "İnşaat/toz artığı varsa ev ofis paketinden ayrılır.",
    "audience": "Açılış",
    "durationHint": "m²",
    "service": "ofis",
    "area": "sisli",
    "image": "office",
    "compareNote": "Mobilya öncesi ideal.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "açılış öncesi ofis temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "açılış öncesi ofis temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "açılış",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "evden-ofise-temizlik-karsilastirma-2026",
    "title": "Evden Ofise Temizlik Karşılaştırma 2026",
    "keyword": "ev ofis temizlik farkı",
    "category": "Lead Money",
    "hook": "Frekans, güvenlik ve workstation checklist ofisi ayırır.",
    "audience": "Karar",
    "durationHint": "—",
    "service": "ofis",
    "area": "besiktas",
    "image": "office",
    "compareNote": "Tek fiyat listesi yetmez.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "ev ofis temizlik farkı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "ev ofis temizlik farkı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "karşılaştırma",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "temizlik-oncesi-hazirlik-listesi-lead-2026",
    "title": "Temizlik Öncesi Hazırlık Listesi (Lead)",
    "keyword": "temizlik öncesi hazırlık",
    "category": "Lead Money",
    "hook": "Değerli eşya, pet, otopark notu süreyi korur; fiyat sapmasını düşürür.",
    "audience": "Müşteri",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Hazırlık = daha net teklif.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "temizlik öncesi hazırlık için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "temizlik öncesi hazırlık ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "hazırlık",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "temizlik-sonrasi-kontrol-listesi-2026",
    "title": "Temizlik Sonrası Kontrol Listesi 2026",
    "keyword": "temizlik sonrası kontrol listesi",
    "category": "Lead Money",
    "hook": "Yazılı checklist ile teslim; sözlü “bitti” yeterli değildir.",
    "audience": "Kalite",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Keşif dışı iş ayrı.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "temizlik sonrası kontrol listesi için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "temizlik sonrası kontrol listesi ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kontrol",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "guvenilir-temizlikci-nasil-anlasilir-2026",
    "title": "Güvenilir Temizlikçi Nasıl Anlaşılır? 2026",
    "keyword": "güvenilir temizlikçi",
    "category": "Lead Money",
    "hook": "Referans, kapsam yazısı, ürün uyumu; yalnızca fiyata bakmayın.",
    "audience": "Güven",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Sahte şube/yorum yok.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "güvenilir temizlikçi için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "güvenilir temizlikçi ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "güven",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "ayni-gun-temizlik-mumkun-mu-lead-2026",
    "title": "Aynı Gün Temizlik Mümkün mü? Lead Cevap",
    "keyword": "aynı gün temizlik",
    "category": "Lead Money",
    "hook": "Kapasite uygunsa açılır; yoğun günde ertesi gün gerçekçidir.",
    "audience": "Acil",
    "durationHint": "Aynı gün?",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Garanti slot değildir.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "aynı gün temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "aynı gün temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "acil",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "hafta-sonu-temizlik-fiyat-farki-2026",
    "title": "Hafta Sonu Temizlik Fiyat Farkı 2026",
    "keyword": "hafta sonu temizlik fiyatı",
    "category": "Lead Money",
    "hook": "Yoğun slot maliyeti artırabilir; esnek gün birim fiyatı düşürür.",
    "audience": "Hafta sonu",
    "durationHint": "—",
    "service": "ev",
    "area": "kadikoy",
    "image": "home",
    "compareNote": "Önceden sorun.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "hafta sonu temizlik fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "hafta sonu temizlik fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "hafta sonu",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "petli-ev-temizlik-ek-ucret-2026",
    "title": "Petli Ev Temizlik Ek Ücret 2026",
    "keyword": "petli ev temizlik",
    "category": "Lead Money",
    "hook": "Tüy/koku ek süre doğurabilir; koltuk/halı ayrı paketlenebilir.",
    "audience": "Pet",
    "durationHint": "Ek süre",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Mucize koku iddiası yok.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "petli ev temizlik için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "petli ev temizlik ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "pet",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "bebekli-ev-temizlik-hijyen-lead-2026",
    "title": "Bebekli Ev Temizlik Hijyen Lead 2026",
    "keyword": "bebekli ev temizliği",
    "category": "Lead Money",
    "hook": "Sık dokunulan yüzey öncelikli; tıbbi sterilizasyon iddiası yok.",
    "audience": "Bebekli aile",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "sariyer",
    "image": "home",
    "compareNote": "Ürün uyumu sorun.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "bebekli ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "bebekli ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "bebek",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "kiralik-daire-cikis-temizlik-depozito-2026",
    "title": "Kiralık Daire Çıkış Temizlik Depozito 2026",
    "keyword": "kiralık daire çıkış temizliği",
    "category": "Lead Money",
    "hook": "Depozito checklist’i yazılı olmalı; inşaat tozu varsa paket değişir.",
    "audience": "Kiracı",
    "durationHint": "m²",
    "service": "ev",
    "area": "umraniye",
    "image": "home",
    "compareNote": "Emlakçı listesi isteyin.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "kiralık daire çıkış temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "kiralık daire çıkış temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "depozito",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "airbnb-temizlik-frekans-fiyat-2026",
    "title": "Kısa Dönem / Airbnb Temizlik Frekans Fiyat",
    "keyword": "Airbnb temizlik fiyatı",
    "category": "Lead Money",
    "hook": "Devir hızı frekansı belirler; çamaşır dahil değilse yazın.",
    "audience": "Kısa dönem",
    "durationHint": "Frekans",
    "service": "ev",
    "area": "besiktas",
    "image": "home",
    "compareNote": "Standart evden farklı.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Airbnb temizlik fiyatı için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Airbnb temizlik fiyatı ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "airbnb",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "koltuk-yikama-oncesi-insaat-toz-sirasi-2026",
    "title": "Önce İnşaat Tozu mu Koltuk mu? Sıra 2026",
    "keyword": "inşaat sonrası koltuk sırası",
    "category": "Lead Money",
    "hook": "Toz bitmeden koltuk yıkamak lekeleri sabitleyebilir; sıra kritik.",
    "audience": "Kombine",
    "durationHint": "Ayrı randevu",
    "service": "insaat",
    "area": "sariyer",
    "image": "build",
    "compareNote": "Önce toz, sonra koltuk.",
    "priceFactors": [
      "Brüt/net m² ve kirlilik sınıfı",
      "Alçı–ince toz yoğunluğu",
      "Pencere/pervaz ve ıslak hacim",
      "Mobilya öncesi mi sonrası mı",
      "Kat erişimi / havalandırma"
    ],
    "scenarios": [
      "Yeni daire ince toz",
      "Ofis teslim mobilya öncesi",
      "Boya / tadilat sonrası",
      "Villa teslim m² planı"
    ],
    "scopeIn": [
      "İnce/kalın toz turu",
      "Pervaz ve ıslak hacim",
      "Zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "inşaat sonrası koltuk sırası için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "inşaat sonrası koltuk sırası ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "sıra",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "hali-ve-koltuk-ayni-gun-mi-2026",
    "title": "Halı ve Koltuk Aynı Gün mü? 2026",
    "keyword": "halı koltuk aynı gün",
    "category": "Lead Money",
    "hook": "Kuruma alanı yeterliyse planlanır; yoksa ayrı gün daha güvenli.",
    "audience": "Salon",
    "durationHint": "Plan",
    "service": "koltuk",
    "area": "sariyer",
    "image": "sofa",
    "compareNote": "Kapasiteye bağlı.",
    "priceFactors": [
      "Takım / parça adedi",
      "Kumaş tipi ve leke yaşı",
      "Pet / koku ek işlemi",
      "Kuruma süresi planı",
      "Villa / apartman erişimi"
    ],
    "scenarios": [
      "Tek kanepe + kuruma",
      "Takım (3+1) yarım gün",
      "Leke odaklı lokal",
      "Pet koku ek süre"
    ],
    "scopeIn": [
      "Yerinde yıkama",
      "Kumaşa uygun ürün",
      "Kuruma planı"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "halı koltuk aynı gün için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "halı koltuk aynı gün ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kombine",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "cam-ve-ev-temizlik-paket-indirim-mantigi-2026",
    "title": "Cam + Ev Temizlik Paket Mantığı 2026",
    "keyword": "cam ev temizlik paket",
    "category": "Lead Money",
    "hook": "Aynı ziyarette birleşince rota maliyeti düşebilir; garanti indirim yok.",
    "audience": "Paket",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "sariyer",
    "image": "window",
    "compareNote": "Yazılı teklifte görünür.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "cam ev temizlik paket için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "cam ev temizlik paket ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "paket",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "google-maps-yorumlu-temizlik-firmasi-2026",
    "title": "Google Maps Yorumlu Temizlik Firması Seçimi",
    "keyword": "Google Maps temizlik firması",
    "category": "Lead Money",
    "hook": "Gerçek yorum + NAP tutarlılığı; sahte şube kırmızı bayrak.",
    "audience": "Güven",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Puan tek başına yetmez.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Google Maps temizlik firması için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Google Maps temizlik firması ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "maps",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "yerel-seo-temizlik-musteri-yolu-2026",
    "title": "Yerel Aramadan Müşteriye: Temizlik Yolu 2026",
    "keyword": "yerel temizlik arama",
    "category": "Lead Money",
    "hook": "Semt + hizmet sayfası + keşif CTA; abartılı sıralama iddiası yok.",
    "audience": "İşletme sahibi",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "İçerik = operasyon gerçeği.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "yerel temizlik arama için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "yerel temizlik arama ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "yerel",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "sariyer-vs-sisli-temizlik-fiyat-farki-2026",
    "title": "Sarıyer vs Şişli Temizlik Fiyat Farkı",
    "keyword": "Sarıyer Şişli temizlik fiyat",
    "category": "Lead Money",
    "hook": "Erişim ve villa yoğunluğu fark yaratır; ilçe tek liste değildir.",
    "audience": "Kıyas",
    "durationHint": "—",
    "service": "ev",
    "area": "sariyer",
    "image": "city",
    "compareNote": "Keşif her iki hatta da.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Sarıyer Şişli temizlik fiyat için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Sarıyer Şişli temizlik fiyat ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kıyas",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "kartal-ev-temizlik-fiyat-lead-2026",
    "title": "Kartal Ev Temizlik Fiyat Lead 2026",
    "keyword": "Kartal ev temizliği",
    "category": "Lead Money",
    "hook": "Anadolu Yakası rota planı slotu etkiler.",
    "audience": "Kartal",
    "durationHint": "Yarım–bir gün",
    "service": "ev",
    "area": "kartal",
    "image": "home",
    "compareNote": "Cam ek kalem.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Kartal ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Kartal ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kartal",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "uskudar-bogaz-ev-temizlik-lead-2026",
    "title": "Üsküdar Boğaz Ev Temizlik Lead 2026",
    "keyword": "Üsküdar ev temizliği",
    "category": "Lead Money",
    "hook": "Sahil/iç mahalle erişimi planı etkiler; dubleks keşif ister.",
    "audience": "Üsküdar",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "uskudar",
    "image": "home",
    "compareNote": "Tuz filmi camda.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Üsküdar ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Üsküdar ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "üsküdar",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "eyupsultan-yeni-konut-temizlik-lead-2026",
    "title": "Eyüpsultan Yeni Konut Temizlik Lead",
    "keyword": "Eyüpsultan ev temizliği",
    "category": "Lead Money",
    "hook": "Yeni teslim tozu ile oturulan daire checklist’i farklıdır.",
    "audience": "Eyüpsultan",
    "durationHint": "Keşif",
    "service": "ev",
    "area": "eyup",
    "image": "home",
    "compareNote": "İnşaat paketi ayrı.",
    "priceFactors": [
      "Net m² ve oda/banyo sayısı",
      "Dolu / boş ev",
      "Kirlilik ve ıslak hacim",
      "Kat, asansör, site girişi",
      "Ek işler: cam, koltuk"
    ],
    "scenarios": [
      "1+1 kısa tur",
      "2+1–3+1 aile yarım–bir gün",
      "Villa / dubleks keşif",
      "Taşınma sonrası checklist"
    ],
    "scopeIn": [
      "Mutfak/banyo",
      "Zemin",
      "Toz alma",
      "Yazılı checklist"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Eyüpsultan ev temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Eyüpsultan ev temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "eyüpsultan",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  },
  {
    "slug": "kagithane-ofis-temizlik-fiyat-lead-2026",
    "title": "Kağıthane Ofis Temizlik Fiyat Lead 2026",
    "keyword": "Kağıthane ofis temizliği",
    "category": "Lead Money",
    "hook": "Yeni ofis stoğu + frekans; açılış turu ayrı fiyatlanır.",
    "audience": "Ofis",
    "durationHint": "Frekans",
    "service": "ofis",
    "area": "kagithane",
    "image": "office",
    "compareNote": "Güvenlik izni.",
    "priceFactors": [
      "Ofis m² ve workstation",
      "Frekans (günlük/haftalık/tek)",
      "Mesai dışı / güvenlik izni",
      "Mutfak–çay ocağı",
      "Ortak alan dahil mi?"
    ],
    "scenarios": [
      "Butik ofis akşam turu",
      "Açık ofis gece",
      "Plaza güvenlik prosedürü",
      "Periyodik sözleşme"
    ],
    "scopeIn": [
      "Çalışma yüzeyleri",
      "Mutfak/çay ocağı",
      "Islak hacim",
      "Çöp/zemin"
    ],
    "scopeOut": [
      "Peyzaj/bahçe düzenleme",
      "İnşaat işçiliği",
      "Mobilya taşıma"
    ],
    "steps": [
      "Online tahmin veya foto/m² / parça bilgisi paylaş",
      "Keşif / brifing ile kapsam yaz",
      "Teklif onayı",
      "Checklist’li uygulama"
    ],
    "mistakes": [
      "Keşifsiz sabit fiyat dayatmak",
      "Kapsamı sözlü bırakmak",
      "Kuruma / erişim bilgisini vermemek"
    ],
    "priceNote": "Kağıthane ofis temizliği için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.",
    "faq": [
      {
        "q": "Kağıthane ofis temizliği ne kadar tutar?",
        "a": "Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir."
      },
      {
        "q": "Fiyat garanti mi?",
        "a": "Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir."
      },
      {
        "q": "Peyzaj dahil mi?",
        "a": "Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur."
      }
    ],
    "tags": [
      "kağıthane",
      "lead",
      "money",
      "istanbul",
      "2026",
      "temizlik"
    ]
  }
];

function metaDesc(keyword: string, hook: string): string {
  const base = `${keyword}: ${hook}`;
  return base.length <= 158 ? base : `${base.slice(0, 157).trimEnd()}…`;
}

function expand(t: V11Topic): PricingGuideConfig {
  const service = SERVICE[t.service];
  const area = AREA[t.area];
  const intro = `${t.hook} ${area.label} ve İstanbul genelinde ${t.keyword} için tıklanma ve dönüşüm odaklı, şeffaf rehber.`;
  return {
    slug: t.slug,
    title: t.title,
    metaTitle: t.title.length <= 60 ? t.title : `${t.title.slice(0, 59).trimEnd()}…`,
    metaDesc: metaDesc(t.keyword, t.hook),
    excerpt: t.hook,
    image: IMG[t.image],
    category: t.category,
    tags: [...new Set([...t.tags, 'lead money', 'istanbul'])].slice(0, 8),
    keyword: t.keyword,
    intro,
    audience: t.audience,
    durationHint: t.durationHint,
    serviceHref: service.href,
    serviceLabel: service.label,
    areaHref: area.href,
    areaLabel: area.label,
    scopeIn: t.scopeIn,
    scopeOut: t.scopeOut,
    steps: t.steps,
    mistakes: t.mistakes,
    priceNote: t.priceNote,
    faq: t.faq,
    priceFactors: t.priceFactors,
    scenarios: t.scenarios,
    compareNote: t.compareNote,
    sections: [
      {
        heading: `${t.keyword} — Zümrüt Vadi notu`,
        paragraphs: [
          `Sarıyer / Zekeriyaköy öncelikli operasyonla ${service.label.toLowerCase()} paketlerinde yazılı kapsam sunuyoruz.`,
          'Peyzaj yoktur. Telefon / WhatsApp: 0551 925 09 43. Lead niyetiyle gelenler için net CTA: keşif / fiyat / randevu.',
        ],
        bullets: ['Online fiyat = tahmin', 'Ücretsiz keşif', 'Checklist teslim', 'İnşaat + fiyat + yerel money köprüsü'],
      },
    ],
  };
}

export function generateAllV11Posts(): BlogSeedPost[] {
  if (TOPICS.length !== 100) throw new Error(`V11 sayı hatası: ${TOPICS.length}/100`);
  return TOPICS.map((t) => makePricingGuidePost(expand(t)));
}

export function listV11Slugs(): string[] {
  return TOPICS.map((t) => t.slug);
}
