/**
 * 100 v11 money / lead blog — Google CTR + müşteri niyeti (inşaat HT + fiyat + Sarıyer).
 * Drip: 5/gün. Peyzaj yok. Run: node scripts/generate-v11-money-blog-content.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const IMG = {
  home: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200',
  office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200',
  sofa: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200',
  carpet: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200',
  window: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200',
  build: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200',
  villa: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
  city: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200',
};

const S = {
  ev: { href: '/hizmetler/ev-temizligi', label: 'Ev temizliği' },
  ofis: { href: '/hizmetler/ofis-temizligi', label: 'Ofis temizliği' },
  insaat: { href: '/hizmetler/insaat-sonrasi-temizlik', label: 'İnşaat sonrası temizlik' },
  koltuk: { href: '/hizmetler/koltuk-yikama', label: 'Koltuk yıkama' },
  hali: { href: '/hizmetler/hali-yikama', label: 'Halı yıkama' },
  cam: { href: '/hizmetler/cam-temizligi', label: 'Cam temizliği' },
  cephe: { href: '/hizmetler/dis-cephe-temizligi', label: 'Dış cephe temizliği' },
};

const A = {
  sariyer: { href: '/bolgeler/sariyer', label: 'Sarıyer temizlik' },
  zeker: { href: '/bolgeler/sariyer/zekeriyakoy', label: 'Zekeriyaköy temizlik' },
  maslak: { href: '/bolgeler/sariyer/maslak', label: 'Maslak temizlik' },
  tarabya: { href: '/bolgeler/sariyer/tarabya', label: 'Tarabya temizlik' },
  bahce: { href: '/bolgeler/sariyer/bahcekoy', label: 'Bahçeköy temizlik' },
  uskum: { href: '/bolgeler/sariyer/uskumrukoy', label: 'Uskumruköy temizlik' },
  sisli: { href: '/bolgeler/sisli', label: 'Şişli temizlik' },
  besiktas: { href: '/bolgeler/besiktas', label: 'Beşiktaş temizlik' },
  kadikoy: { href: '/bolgeler/kadikoy', label: 'Kadıköy temizlik' },
  umraniye: { href: '/bolgeler/umraniye', label: 'Ümraniye temizlik' },
  atasehir: { href: '/bolgeler/atasehir', label: 'Ataşehir temizlik' },
  bakirkoy: { href: '/bolgeler/bakirkoy', label: 'Bakırköy temizlik' },
  kagithane: { href: '/bolgeler/kagithane', label: 'Kağıthane temizlik' },
  uskudar: { href: '/bolgeler/uskudar', label: 'Üsküdar temizlik' },
  maltepe: { href: '/bolgeler/maltepe', label: 'Maltepe temizlik' },
  kartal: { href: '/bolgeler/kartal', label: 'Kartal temizlik' },
  pendik: { href: '/bolgeler/pendik', label: 'Pendik temizlik' },
  fatih: { href: '/bolgeler/fatih', label: 'Fatih temizlik' },
  eyup: { href: '/bolgeler/eyupsultan', label: 'Eyüpsultan temizlik' },
  zeytinburnu: { href: '/bolgeler/zeytinburnu', label: 'Zeytinburnu temizlik' },
};

const FACTORS = {
  ev: [
    'Net m² ve oda/banyo sayısı',
    'Dolu / boş ev',
    'Kirlilik ve ıslak hacim',
    'Kat, asansör, site girişi',
    'Ek işler: cam, koltuk',
  ],
  ofis: [
    'Ofis m² ve workstation',
    'Frekans (günlük/haftalık/tek)',
    'Mesai dışı / güvenlik izni',
    'Mutfak–çay ocağı',
    'Ortak alan dahil mi?',
  ],
  insaat: [
    'Brüt/net m² ve kirlilik sınıfı',
    'Alçı–ince toz yoğunluğu',
    'Pencere/pervaz ve ıslak hacim',
    'Mobilya öncesi mi sonrası mı',
    'Kat erişimi / havalandırma',
  ],
  koltuk: [
    'Takım / parça adedi',
    'Kumaş tipi ve leke yaşı',
    'Pet / koku ek işlemi',
    'Kuruma süresi planı',
    'Villa / apartman erişimi',
  ],
  hali: [
    'Halı m²',
    'Leke ve pet notu',
    'Evde yıkama vs taşıma',
    'Kuruma alanı',
    'Kat / asansör',
  ],
  cam: [
    'Cam paneli sayısı',
    'İç / dış erişim',
    'Yükseklik ve güvenlik',
    'Site / yönetici onayı',
    'Tuz–toz (Boğaz hattı)',
  ],
  cephe: [
    'Cephe alanı ve malzeme',
    'Erişim yöntemi',
    'Kir / tuz birikimi',
    'Site koordinasyonu',
    'Peyzaj yok — yalnız yüzey',
  ],
};

const SCENARIOS = {
  ev: [
    '1+1 kısa tur',
    '2+1–3+1 aile yarım–bir gün',
    'Villa / dubleks keşif',
    'Taşınma sonrası checklist',
  ],
  ofis: [
    'Butik ofis akşam turu',
    'Açık ofis gece',
    'Plaza güvenlik prosedürü',
    'Periyodik sözleşme',
  ],
  insaat: [
    'Yeni daire ince toz',
    'Ofis teslim mobilya öncesi',
    'Boya / tadilat sonrası',
    'Villa teslim m² planı',
  ],
  koltuk: [
    'Tek kanepe + kuruma',
    'Takım (3+1) yarım gün',
    'Leke odaklı lokal',
    'Pet koku ek süre',
  ],
  hali: [
    'Küçük kilim',
    'Salon hali ölçü',
    'Çoklu hali paket',
    'Kalın villa hali',
  ],
  cam: [
    'Daire iç cam',
    'Cam balkon sonrası',
    'Villa cephe cam',
    'Plaza cam onayı',
  ],
  cephe: [
    'Küçük villa cephe',
    'Site blok koordinasyon',
    'Boğaz tuzu bakım',
    'Boyasız yüzey temizliği',
  ],
};

/**
 * slug, title, keyword, category, hook, audience, duration, service, area, image, tag, compareNote
 * Öncelik: inşaat HT → fiyat lead → Sarıyer money → villa/ofis → dönüşüm checklist
 */
const ROWS = [
  // —— İNŞAAT / TESLİM / TADİLAT (yüksek bilet) 30 ——
  ['insaat-teslim-oncesi-temizlik-kontrol-listesi-2026', 'İnşaat Teslim Öncesi Temizlik Kontrol Listesi 2026', 'inşaat teslim öncesi temizlik', 'Lead Money', 'Mobilyadan önce ince toz + pervaz + ıslak hacim checklist’i yazılmazsa teslim sonrası şikâyet büyür.', 'Yeni daire / müteahhit', 'm²+sınıf', 'insaat', 'sariyer', 'build', 'inşaat', 'Standart ev turu teslim tozunu bitirmez.'],
  ['sariyer-insaat-sonrasi-temizlik-teklif-rehberi-2026', 'Sarıyer İnşaat Sonrası Temizlik Teklifi: 2026 Rehber', 'Sarıyer inşaat sonrası temizlik', 'Lead Money', 'm² + kirlilik sınıfı + cam/pervaz; WhatsApp foto ile hızlanır, kesin rakam keşifle.', 'Sarıyer lead', 'Keşif', 'insaat', 'sariyer', 'build', 'sarıyer', 'Online sabit fiyat yanıltıcıdır.'],
  ['zekeriyakoy-villa-teslim-temizligi-maliyet-2026', 'Zekeriyaköy Villa Teslim Temizliği Maliyeti 2026', 'Zekeriyaköy villa teslim temizliği', 'Lead Money', 'Villa m², kat ve alçı tozu teklifi şişirir; peyzaj dahil değildir.', 'Villa teslim', 'Keşif', 'insaat', 'zeker', 'villa', 'villa', 'Apartman daire paketiyle kıyaslanmaz.'],
  ['tadilat-sonrasi-temizlik-fiyati-nasil-hesaplanir-2026', 'Tadilat Sonrası Temizlik Fiyatı Nasıl Hesaplanır?', 'tadilat sonrası temizlik fiyatı', 'Lead Money', 'Boya sıçrantısı, zemin koruma ve toz sınıfı ayrı satır ister; tek m² yetmez.', 'Tadilat bitiren', 'm²', 'insaat', 'kadikoy', 'build', 'tadilat', 'Usta “biz temizleriz” ile profesyonel tur farklıdır.'],
  ['sifir-daire-temizlik-ucreti-istanbul-2026', 'Sıfır Daire Temizlik Ücreti İstanbul 2026', 'sıfır daire temizlik ücreti', 'Lead Money', 'İnce alçı tozu + pencere içi; mobilya öncesi plan en ucuz yoldur.', 'Yeni teslim', 'm²', 'insaat', 'atasehir', 'build', 'sıfır daire', 'Oturulan ev paketi yeterli değildir.'],
  ['kaba-ve-ince-insaat-temizligi-fark-fiyat-2026', 'Kaba vs İnce İnşaat Temizliği: Fiyat Farkı', 'kaba ince inşaat temizliği fiyat', 'Lead Money', 'Kaba moloz sonrası ince tur ayrı gündür; tek fiyata sıkıştırmak risklidir.', 'Şantiye/teslim', 'Aşama', 'insaat', 'kagithane', 'build', 'kaba ince', 'Aynı gün iki aşama her m²’de olmaz.'],
  ['maslak-plaza-teslim-temizligi-lead-2026', 'Maslak Plaza Teslim Temizliği: Lead Rehberi', 'Maslak plaza teslim temizliği', 'Lead Money', 'Güvenlik + mesai dışı slot + toz sınıfı teklifi belirler.', 'Plaza / ofis', 'Keşif', 'insaat', 'maslak', 'office', 'maslak', 'Ev inşaat paketiyle karıştırılmaz.'],
  ['anahtar-teslim-daire-temizlik-ne-kadar-2026', 'Anahtar Teslim Daire Temizlik Ne Kadar? 2026', 'anahtar teslim daire temizlik', 'Lead Money', 'Oturuma hazır checklist; inşaat işçiliği ve peyzaj yok.', 'Anahtar teslim', 'm²', 'insaat', 'sariyer', 'build', 'anahtar', 'Online tahmin → keşif teyidi.'],
  ['boya-badana-sonrasi-temizlik-ucreti-2026', 'Boya Badana Sonrası Temizlik Ücreti 2026', 'boya badana sonrası temizlik ücreti', 'Lead Money', 'Sıçrantı kimyası yanlış seçilirse yüzey çizilir; keşif şart.', 'Boya bitimi', 'm²', 'insaat', 'sisli', 'build', 'boya', 'Standart silme yeterli olmayabilir.'],
  ['insaat-toz-temizligi-neden-pahali-2026', 'İnşaat Toz Temizliği Neden Daha Pahalı?', 'inşaat toz temizliği fiyat', 'Lead Money', 'İnce toz ekip + çok tur ister; tek geçiş “ucuz” genelde yetersiz kalır.', 'Fiyat soran', 'm²', 'insaat', 'besiktas', 'build', 'toz', 'm² tek başına sınıfı gizler.'],
  ['tarabya-yeni-konut-teslim-temizlik-2026', 'Tarabya Yeni Konut Teslim Temizliği 2026', 'Tarabya teslim temizliği', 'Lead Money', 'Boğaz hattı erişim + ince toz; sabah slotu genelde verimlidir.', 'Tarabya', 'Keşif', 'insaat', 'tarabya', 'build', 'tarabya', 'Aynı gün garanti değildir.'],
  ['bahcekoy-villa-insaat-temizlik-teklif-2026', 'Bahçeköy Villa İnşaat Temizlik Teklifi', 'Bahçeköy villa inşaat temizliği', 'Lead Money', 'Orman hattı rota + villa m² keşifte yazılır; bahçe düzenleme yok.', 'Villa', 'Keşif', 'insaat', 'bahce', 'villa', 'bahçeköy', 'Peyzaj yoktur.'],
  ['uskumrukoy-teslim-temizlik-randevu-2026', 'Uskumruköy Teslim Temizlik Randevusu 2026', 'Uskumruköy teslim temizliği', 'Lead Money', 'Erken rezervasyon rota çakışmasını önler.', 'Uskumruköy', 'Keşif', 'insaat', 'uskum', 'build', 'uskumruköy', 'Kış erişiminde sabah tercih.'],
  ['mutahhit-icin-insaat-temizlik-sozlesme-2026', 'Müteahhit İçin İnşaat Temizlik Sözleşmesi Notları', 'müteahhit inşaat temizliği', 'Lead Money', 'Yazılı checklist + aşama (kaba/ince) ihtilafı keser.', 'Müteahhit', 'Proje', 'insaat', 'sariyer', 'build', 'müteahhit', 'Sözlü “her şey dahil” tehlikeli.'],
  ['ofis-teslim-oncesi-temizlik-maliyeti-2026', 'Ofis Teslim Öncesi Temizlik Maliyeti 2026', 'ofis teslim öncesi temizlik', 'Lead Money', 'Workstation tozu + ıslak hacim + güvenlik izni fiyatı etkiler.', 'Ofis teslim', 'm²', 'insaat', 'maslak', 'office', 'ofis teslim', 'Mobilya sonrası tur daha pahalıya patlar.'],
  ['aluminyum-dograma-sonrasi-toz-temizlik-2026', 'Alüminyum Doğrama Sonrası Toz Temizliği', 'doğrama sonrası temizlik', 'Lead Money', 'Profil olukları ve cam kenarı atlanırsa toz geri döner.', 'Tadilat', 'Keşif', 'insaat', 'umraniye', 'build', 'doğrama', 'Cam paketi ayrı eklenebilir.'],
  ['seramik-doseme-sonrasi-temizlik-fiyat-2026', 'Seramik Döşeme Sonrası Temizlik Fiyatı', 'seramik sonrası temizlik', 'Lead Money', 'Harç artığı yanlış ürünle matlaşır; keşifte malzeme sorulur.', 'Döşeme bitimi', 'm²', 'insaat', 'kartal', 'build', 'seramik', 'Zemin cilası hizmeti değildir.'],
  ['insaat-sonrasi-cam-dahil-mi-fiyat-2026', 'İnşaat Sonrası Cam Dahil mi? Fiyat Etkisi', 'inşaat sonrası cam temizliği', 'Lead Money', 'Cam/pervaz ayrı satır olmazsa teklif şişer veya eksik kalır.', 'Teslim', 'm²+cam', 'insaat', 'sariyer', 'window', 'cam', 'İç/dış erişim süreye yansır.'],
  ['yenikoy-sifir-daire-temizlik-lead-2026', 'Yeniköy Sıfır Daire Temizlik: Lead Özeti', 'Yeniköy sıfır daire temizliği', 'Lead Money', 'Foto + m² WhatsApp’ta hızlandırır; kesin keşif sonrası.', 'Yeniköy', 'm²', 'insaat', 'sariyer', 'build', 'yeniköy', 'Sabit internet fiyatı yok.'],
  ['istinye-tadilat-temizlik-ucreti-2026', 'İstinye Tadilat Temizlik Ücreti 2026', 'İstinye tadilat temizliği', 'Lead Money', 'Site girişi + toz sınıfı; erken brifing sürprizi keser.', 'İstinye', 'Keşif', 'insaat', 'sariyer', 'build', 'istinye', 'Periyodik ev paketiyle aynı değil.'],
  ['kilyos-yazlik-teslim-temizlik-2026', 'Kilyos Yazlık Teslim Temizliği 2026', 'Kilyos yazlık teslim temizliği', 'Lead Money', 'Sezon öncesi slot erken dolar; toz + cam birlikte planlanır.', 'Yazlık', 'Keşif', 'insaat', 'sariyer', 'villa', 'kilyos', 'Aynı gün garanti değil.'],
  ['besiktas-insaat-sonrasi-temizlik-fiyat-2026', 'Beşiktaş İnşaat Sonrası Temizlik Fiyatı', 'Beşiktaş inşaat sonrası temizlik', 'Lead Money', 'Kat erişimi ve otopark notu teklifi etkiler.', 'Beşiktaş', 'm²', 'insaat', 'besiktas', 'build', 'beşiktaş', 'Online = tahmin.'],
  ['sisli-yeni-daire-temizlik-paketi-2026', 'Şişli Yeni Daire Temizlik Paketi 2026', 'Şişli yeni daire temizliği', 'Lead Money', 'İnce toz odaklı paket; mobilya taşıma dahil değil.', 'Şişli', 'm²', 'insaat', 'sisli', 'build', 'şişli', 'Taşınma sonrası ayrı niyet.'],
  ['kadikoy-tadilat-sonrasi-temizlik-lead-2026', 'Kadıköy Tadilat Sonrası Temizlik Lead Rehberi', 'Kadıköy tadilat temizliği', 'Lead Money', 'Anadolu Yakası rota planı randevuyu belirler.', 'Kadıköy', 'm²', 'insaat', 'kadikoy', 'build', 'kadıköy', 'Keşif dışı ekstra ayrı.'],
  ['umraniye-insaat-temizlik-ne-kadar-2026', 'Ümraniye İnşaat Temizlik Ne Kadar? 2026', 'Ümraniye inşaat temizliği', 'Lead Money', 'm² + sınıf + ıslak hacim; foto ile ön tahmin.', 'Ümraniye', 'm²', 'insaat', 'umraniye', 'build', 'ümraniye', 'Sabit tek rakam yok.'],
  ['atasehir-rezidans-teslim-temizlik-2026', 'Ataşehir Rezidans Teslim Temizliği 2026', 'Ataşehir rezidans teslim temizliği', 'Lead Money', 'Yönetim onayı + ince toz; plaza prosedürü benzeri.', 'Rezidans', 'Keşif', 'insaat', 'atasehir', 'build', 'ataşehir', 'Ev paketi yetmez.'],
  ['bakirkoy-sifir-konut-temizlik-fiyat-2026', 'Bakırköy Sıfır Konut Temizlik Fiyatı', 'Bakırköy sıfır konut temizliği', 'Lead Money', 'Teslim tozu mobilyadan önce çıkarılmalı.', 'Bakırköy', 'm²', 'insaat', 'bakirkoy', 'build', 'bakırköy', 'Kaba tur yetmez.'],
  ['fatih-eski-bina-tadilat-temizlik-2026', 'Fatih Eski Bina Tadilat Temizliği 2026', 'Fatih tadilat temizliği', 'Lead Money', 'Asansörsüz kat bilgisi süre ve fiyata yansır.', 'Fatih', 'Keşif', 'insaat', 'fatih', 'build', 'fatih', 'Önceden yazın.'],
  ['maltepe-insaat-sonrasi-temizlik-lead-2026', 'Maltepe İnşaat Sonrası Temizlik: Lead Notu', 'Maltepe inşaat sonrası temizlik', 'Lead Money', 'Cam balkon montaj tozu ayrı kalem olabilir.', 'Maltepe', 'm²', 'insaat', 'maltepe', 'build', 'maltepe', 'Standart camdan farklı.'],
  ['pendik-villa-teslim-temizlik-ucreti-2026', 'Pendik Villa Teslim Temizlik Ücreti 2026', 'Pendik villa teslim temizliği', 'Lead Money', 'Geniş ilçede rota + villa m² keşif ister.', 'Pendik villa', 'Keşif', 'insaat', 'pendik', 'villa', 'pendik', 'Peyzaj yok.'],

  // —— FİYAT / NE KADAR / MALİYET (CTR + lead) 25 ——
  ['ev-temizligi-fiyatlari-istanbul-2026-lead', 'Ev Temizliği Fiyatları İstanbul 2026: Lead Tablo', 'ev temizliği fiyatları İstanbul', 'Lead Money', 'm², dolu/boş ve ıslak hacim teklifi belirler; “sabit ucuz” tuzağına düşmeyin.', 'Fiyat arayan', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'fiyat', 'Online hesap = tahmin.'],
  ['temizlikci-fiyatlari-2026-gercekci-aralik', 'Temizlikçi Fiyatları 2026: Gerçekçi Aralık', 'temizlikçi fiyatları', 'Lead Money', 'Saatlik ile paket m² farklıdır; kapsam yazılmadan kıyas yanıltır.', 'Karşılaştıran', '—', 'ev', 'sariyer', 'city', 'temizlikçi', 'Platform en ucuz ≠ en iyi.'],
  ['ofis-temizligi-fiyatlari-aylik-ne-kadar-2026', 'Ofis Temizliği Fiyatları: Aylık Ne Kadar?', 'ofis temizliği fiyatları aylık', 'Lead Money', 'Frekans birim maliyeti düşürür; tek sefer açılış ayrı pakettir.', 'Ofis yöneticisi', 'Frekans', 'ofis', 'maslak', 'office', 'ofis fiyat', 'Gece slotu ek maliyet olabilir.'],
  ['koltuk-yikama-fiyati-2026-hesap-rehberi', 'Koltuk Yıkama Fiyatı 2026: Hesap Rehberi', 'koltuk yıkama fiyatı', 'Lead Money', 'Parça/takım + leke + erişim; tek kanepe ile L takım aynı kalem değil.', 'Salon', 'Takıma göre', 'koltuk', 'sariyer', 'sofa', 'koltuk fiyat', 'm² mantığı hâkim değildir.'],
  ['hali-yikama-fiyatlari-m2-2026-lead', 'Halı Yıkama Fiyatları m² 2026 Lead', 'halı yıkama fiyatları', 'Lead Money', 'm² + leke/pet + kuruma alanı; evde vs atölye farklıdır.', 'Halı', 'm²', 'hali', 'sariyer', 'carpet', 'halı', 'Taşıma ayrı not.'],
  ['cam-temizligi-fiyati-daire-villa-2026', 'Cam Temizliği Fiyatı: Daire vs Villa 2026', 'cam temizliği fiyatı', 'Lead Money', 'Panel sayısı + dış erişim + yükseklik; Boğaz tuzu ek süre doğurabilir.', 'Cam', 'Panele göre', 'cam', 'sariyer', 'window', 'cam fiyat', 'Plaza onayı ayrı.'],
  ['villa-temizlik-fiyati-sariyer-2026-lead', 'Villa Temizlik Fiyatı Sarıyer 2026', 'villa temizlik fiyatı Sarıyer', 'Lead Money', 'Kat, bahçe kenarı yüzey (peyzaj değil) ve erişim keşifte yazılır.', 'Villa', 'Keşif', 'ev', 'zeker', 'villa', 'villa fiyat', 'Apartman paketiyle kıyaslama.'],
  ['derin-temizlik-fiyati-ne-kadar-2026', 'Derin Temizlik Fiyatı Ne Kadar? 2026', 'derin temizlik fiyatı', 'Lead Money', 'Standart turdan daha uzun checklist; “her yer parlatma” vaadi yok.', 'Derin temizlik', 'Bir gün+', 'ev', 'sariyer', 'home', 'derin', 'Kapsam yazılı olmalı.'],
  ['tasinma-sonrasi-temizlik-ucreti-2026-lead', 'Taşınma Sonrası Temizlik Ücreti 2026', 'taşınma sonrası temizlik ücreti', 'Lead Money', 'Boş ev avantajı vardır; inşaat tozu varsa paket değişir.', 'Taşınma', 'm²', 'ev', 'kadikoy', 'home', 'taşınma', 'Depozito iadesi için checklist.'],
  ['saatlik-temizlik-mi-paket-mi-ucuz-2026', 'Saatlik Temizlik mi Paket mi Daha Ucuz?', 'saatlik temizlik paket fiyat', 'Lead Money', 'Kapsam netse paket öngörülebilir; saatlik sürpriz süre şişirebilir.', 'Karar', '—', 'ev', 'sariyer', 'city', 'saatlik', 'Yazılı iş listesi şart.'],
  ['temizlik-sirketi-fiyatlari-karsilastirma-2026', 'Temizlik Şirketi Fiyatları Karşılaştırma 2026', 'temizlik şirketi fiyatları', 'Lead Money', 'En düşük teklif değil; kapsam + sigorta + checklist kıyaslayın.', 'Firma seçen', '—', 'ev', 'sariyer', 'city', 'şirket', 'Sözlü vaat yeterli değil.'],
  ['ucretsiz-kesif-temizlik-fiyat-mantigi-2026', 'Ücretsiz Keşif Temizlik: Fiyat Mantığı', 'ücretsiz keşif temizlik', 'Lead Money', 'Keşif satış baskısı değil; kirlilik ve erişim için bilgi turudur.', 'İlk kez', 'Kısa keşif', 'ev', 'sariyer', 'city', 'keşif', 'Online tahmin sözleşme değildir.'],
  ['fiyat-hesaplama-sonrasi-neden-degisir-2026', 'Fiyat Hesaplama Sonrası Neden Değişir?', 'fiyat hesaplama temizlik', 'Lead Money', 'Foto/m² eksikliği ve gizli kirlilik sapmayı büyütür.', 'Online kullanan', '—', 'ev', 'sariyer', 'city', 'hesaplama', 'Keşif teyidi normaldir.'],
  ['dis-cephe-temizlik-fiyati-2026-lead', 'Dış Cephe Temizlik Fiyatı 2026 Lead', 'dış cephe temizlik fiyatı', 'Lead Money', 'Alan + malzeme + erişim; peyzaj/bahçe düzenleme yoktur.', 'Cephe', 'Keşif', 'cephe', 'sariyer', 'villa', 'cephe', 'Yalnız yüzey temizliği.'],
  ['periyodik-ev-temizlik-aylik-ucret-2026', 'Periyodik Ev Temizlik Aylık Ücret 2026', 'periyodik ev temizlik aylık', 'Lead Money', 'Haftalık/aylık frekans birim fiyatı düşürür; ilk tur derin olabilir.', 'Abonelik', 'Frekans', 'ev', 'sariyer', 'home', 'periyodik', 'İptal/erteleme yazılı.'],
  ['ofis-temizlik-sozlesme-fiyat-2026', 'Ofis Temizlik Sözleşme Fiyatı 2026', 'ofis temizlik sözleşme fiyatı', 'Lead Money', 'm² + frekans + mesai dışı; ortak alan ayrı satır olabilir.', 'FM / yönetici', 'Sözleşme', 'ofis', 'maslak', 'office', 'sözleşme', 'Tek sefer ≠ abonelik.'],
  ['kose-koltuk-yikama-fiyat-hesabi-2026', 'Köşe Koltuk Yıkama Fiyat Hesabı 2026', 'köşe koltuk yıkama fiyat', 'Lead Money', 'L/köşe yüzey ve minder sayısı tekli kanepeden fazladır.', 'Köşe takım', 'Yarım gün+', 'koltuk', 'sariyer', 'sofa', 'köşe', '×3 formülü yanlış.'],
  ['3-1-koltuk-takimi-yikama-fiyat-2026', '3+1 Koltuk Takımı Yıkama Fiyatı 2026', '3+1 koltuk takımı yıkama fiyatı', 'Lead Money', 'Takım paketi parça toplamından farklı fiyatlanabilir.', 'Salon takımı', 'Yarım gün', 'koltuk', 'besiktas', 'sofa', 'takım', 'Kuruma planı şart.'],
  ['yuksek-kat-cam-temizlik-fiyat-2026', 'Yüksek Kat Cam Temizlik Fiyatı 2026', 'yüksek kat cam temizliği fiyat', 'Lead Money', 'Güvenlik + dış erişim maliyeti artırır; site onayı önceden.', 'Yüksek kat', 'Keşif', 'cam', 'sisli', 'window', 'yüksek kat', 'DIY riskli.'],
  ['site-ortak-alan-temizlik-fiyat-2026', 'Site Ortak Alan Temizlik Fiyatı 2026', 'site ortak alan temizlik fiyatı', 'Lead Money', 'Merdiven, asansör holü, çöp odası ayrı checklist ister.', 'Site yönetimi', 'Keşif', 'ofis', 'sariyer', 'city', 'site', 'Daire içi paket değildir.'],
  ['insaat-sonrasi-temizlik-m2-fiyat-2026', 'İnşaat Sonrası Temizlik m² Fiyat 2026', 'inşaat sonrası temizlik m² fiyat', 'Lead Money', 'm² taban + sınıf çarpanı; cam/pervaz eklenince sapar.', 'm² soran', 'm²', 'insaat', 'sariyer', 'build', 'm² fiyat', 'Tek rakam her şantiyeye uymaz.'],
  ['temizlik-fiyatini-dusuren-5-ipuucu-2026', 'Temizlik Fiyatını Düşüren 5 İpucu 2026', 'temizlik fiyatını düşürme', 'Lead Money', 'Boş ev, net kapsam, esnek slot ve frekans maliyeti düşürür; kaliteyi kesmek değil.', 'Bütçe', '—', 'ev', 'sariyer', 'home', 'ipucu', 'Kapsamı budamak ≠ ucuzluk.'],
  ['ucuz-temizlik-neden-pahaliya-patlar-2026', 'Ucuz Temizlik Neden Pahalıya Patlar?', 'ucuz temizlik riski', 'Lead Money', 'Eksik checklist ve yanlış kimyasal yeniden iş + hasar demektir.', 'Kalite', '—', 'ev', 'sariyer', 'city', 'ucuz', 'En düşük teklif tuzak olabilir.'],
  ['whatsapp-temizlik-teklifi-nasil-alinir-2026', 'WhatsApp Temizlik Teklifi Nasıl Alınır?', 'WhatsApp temizlik teklifi', 'Lead Money', 'm²/foto/parça + adres hattı; net rakam çoğu zaman keşif ister.', 'Hızlı lead', 'Brifing', 'ev', 'sariyer', 'city', 'whatsapp', 'Eksik bilgi sapmayı büyütür.'],
  ['randevu-oncesi-temizlik-fiyat-netlestirme-2026', 'Randevu Öncesi Temizlik Fiyatı Netleştirme', 'randevu temizlik fiyat', 'Lead Money', 'Yazılı kapsam onaylanmadan ekip yola çıkmaz; sürpriz dil yok.', 'Randevu', '—', 'ev', 'sariyer', 'city', 'randevu', 'Keşif dışı ekstra ayrı teklif.'],

  // —— SARIYER / YEREL MONEY 20 ——
  ['sariyer-ev-temizligi-musteri-rehberi-2026', 'Sarıyer Ev Temizliği: Müşteri Rehberi 2026', 'Sarıyer ev temizliği', 'Lead Money', 'Zekeriyaköy–Boğaz hattı öncelikli; yazılı checklist + keşif.', 'Sarıyer', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'sarıyer', 'İlçe geneli tek fiyat yok.'],
  ['zekeriyakoy-ev-temizligi-neden-biz-2026', 'Zekeriyaköy Ev Temizliği: Neden Yerel Ekip?', 'Zekeriyaköy ev temizliği', 'Lead Money', 'Villa erişimi ve rota bilgisi randevuyu hızlandırır.', 'Zekeriyaköy', 'Keşif', 'ev', 'zeker', 'villa', 'zekeriyaköy', 'Peyzaj dahil değil.'],
  ['maslak-ofis-temizligi-lead-paket-2026', 'Maslak Ofis Temizliği Lead Paket 2026', 'Maslak ofis temizliği', 'Lead Money', 'Plaza güvenlik + gece slotu; frekans teklifi düşürür.', 'Maslak ofis', 'Frekans', 'ofis', 'maslak', 'office', 'maslak ofis', 'Açılış turu ayrı.'],
  ['sariyer-koltuk-yikama-teklif-2026-lead', 'Sarıyer Koltuk Yıkama Teklifi 2026', 'Sarıyer koltuk yıkama teklifi', 'Lead Money', 'Parça foto + kumaş notu WhatsApp’ta yeterli ön bilgi verir.', 'Sarıyer', 'Takıma göre', 'koltuk', 'sariyer', 'sofa', 'koltuk', 'Kuruma 4–12 saat tipik.'],
  ['tarabya-ev-temizlik-randevu-lead-2026', 'Tarabya Ev Temizlik Randevu Lead 2026', 'Tarabya ev temizliği', 'Lead Money', 'Trafik slot seçimini etkiler; sabah genelde verimli.', 'Tarabya', 'Yarım–bir gün', 'ev', 'tarabya', 'home', 'tarabya', 'Aynı gün garanti değil.'],
  ['bahcekoy-villa-temizlik-fiyat-lead-2026', 'Bahçeköy Villa Temizlik Fiyat Lead', 'Bahçeköy villa temizliği', 'Lead Money', 'Orman hattı + villa m²; bahçe düzenleme hizmeti yok.', 'Bahçeköy', 'Keşif', 'ev', 'bahce', 'villa', 'bahçeköy', 'Yüzey kenarı ≠ peyzaj.'],
  ['uskumrukoy-ev-temizlik-erken-rezervasyon-2026', 'Uskumruköy Ev Temizlik: Erken Rezervasyon', 'Uskumruköy ev temizliği', 'Lead Money', 'Rota planı yoğun günde slotu korur.', 'Uskumruköy', 'Keşif', 'ev', 'uskum', 'home', 'uskumruköy', 'Kış sabahı tercih.'],
  ['sariyer-cam-temizligi-bogaz-tuzu-2026', 'Sarıyer Cam Temizliği: Boğaz Tuzu Etkisi', 'Sarıyer cam temizliği', 'Lead Money', 'Tuz filmi periyodik bakım ister; tek tur mucize değildir.', 'Boğaz hattı', 'Panele göre', 'cam', 'sariyer', 'window', 'cam', 'Dış erişim onaylı.'],
  ['ferahevler-temizlik-hizmeti-yakin-2026', 'Ferahevler Temizlik Hizmeti: Yakın Ekip 2026', 'Ferahevler temizlik', 'Lead Money', 'Sarıyer üs hattı; hızlı keşif için m²/foto paylaşın.', 'Ferahevler', 'Keşif', 'ev', 'sariyer', 'home', 'ferahevler', 'NAP: Şen Aydın No:10.'],
  ['emirgan-ev-temizligi-lead-2026', 'Emirgan Ev Temizliği Lead 2026', 'Emirgan ev temizliği', 'Lead Money', 'Sahil hattı erişim notu randevuyu netleştirir.', 'Emirgan', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'emirgan', 'Cam tuzu ek olabilir.'],
  ['reuiterkoy-villa-temizlik-2026-lead', 'Reşitpaşa / Reuter köy hattı villa temizlik lead — skip bad slug', 'placeholder', 'Lead Money', 'x', 'x', 'x', 'ev', 'sariyer', 'home', 'x', 'x'],
];

// Fix: I accidentally put a bad row - need to replace last and complete to 100
// Rebuild ROWS properly without the bad entry
ROWS.length = 0;

const MONEY_ROWS = [
  // İnşaat 30
  ['insaat-teslim-oncesi-temizlik-kontrol-listesi-2026', 'İnşaat Teslim Öncesi Temizlik Kontrol Listesi 2026', 'inşaat teslim öncesi temizlik', 'Lead Money', 'Mobilyadan önce ince toz + pervaz + ıslak hacim checklist’i yazılmazsa teslim sonrası şikâyet büyür.', 'Yeni daire / müteahhit', 'm²+sınıf', 'insaat', 'sariyer', 'build', 'inşaat', 'Standart ev turu teslim tozunu bitirmez.'],
  ['sariyer-insaat-sonrasi-temizlik-teklif-rehberi-2026', 'Sarıyer İnşaat Sonrası Temizlik Teklifi: 2026 Rehber', 'Sarıyer inşaat sonrası temizlik', 'Lead Money', 'm² + kirlilik sınıfı + cam/pervaz; WhatsApp foto ile hızlanır, kesin rakam keşifle.', 'Sarıyer lead', 'Keşif', 'insaat', 'sariyer', 'build', 'sarıyer', 'Online sabit fiyat yanıltıcıdır.'],
  ['zekeriyakoy-villa-teslim-temizligi-maliyet-2026', 'Zekeriyaköy Villa Teslim Temizliği Maliyeti 2026', 'Zekeriyaköy villa teslim temizliği', 'Lead Money', 'Villa m², kat ve alçı tozu teklifi şişirir; peyzaj dahil değildir.', 'Villa teslim', 'Keşif', 'insaat', 'zeker', 'villa', 'villa', 'Apartman daire paketiyle kıyaslanmaz.'],
  ['tadilat-sonrasi-temizlik-fiyati-nasil-hesaplanir-2026', 'Tadilat Sonrası Temizlik Fiyatı Nasıl Hesaplanır?', 'tadilat sonrası temizlik fiyatı', 'Lead Money', 'Boya sıçrantısı, zemin koruma ve toz sınıfı ayrı satır ister; tek m² yetmez.', 'Tadilat bitiren', 'm²', 'insaat', 'kadikoy', 'build', 'tadilat', 'Usta “biz temizleriz” ile profesyonel tur farklıdır.'],
  ['sifir-daire-temizlik-ucreti-istanbul-2026', 'Sıfır Daire Temizlik Ücreti İstanbul 2026', 'sıfır daire temizlik ücreti', 'Lead Money', 'İnce alçı tozu + pencere içi; mobilya öncesi plan en ucuz yoldur.', 'Yeni teslim', 'm²', 'insaat', 'atasehir', 'build', 'sıfır daire', 'Oturulan ev paketi yeterli değildir.'],
  ['kaba-ve-ince-insaat-temizligi-fark-fiyat-2026', 'Kaba vs İnce İnşaat Temizliği: Fiyat Farkı', 'kaba ince inşaat temizliği fiyat', 'Lead Money', 'Kaba moloz sonrası ince tur ayrı gündür; tek fiyata sıkıştırmak risklidir.', 'Şantiye/teslim', 'Aşama', 'insaat', 'kagithane', 'build', 'kaba ince', 'Aynı gün iki aşama her m²’de olmaz.'],
  ['maslak-plaza-teslim-temizligi-lead-2026', 'Maslak Plaza Teslim Temizliği: Lead Rehberi', 'Maslak plaza teslim temizliği', 'Lead Money', 'Güvenlik + mesai dışı slot + toz sınıfı teklifi belirler.', 'Plaza / ofis', 'Keşif', 'insaat', 'maslak', 'office', 'maslak', 'Ev inşaat paketiyle karıştırılmaz.'],
  ['anahtar-teslim-daire-temizlik-ne-kadar-2026', 'Anahtar Teslim Daire Temizlik Ne Kadar? 2026', 'anahtar teslim daire temizlik', 'Lead Money', 'Oturuma hazır checklist; inşaat işçiliği ve peyzaj yok.', 'Anahtar teslim', 'm²', 'insaat', 'sariyer', 'build', 'anahtar', 'Online tahmin → keşif teyidi.'],
  ['boya-badana-sonrasi-temizlik-ucreti-2026', 'Boya Badana Sonrası Temizlik Ücreti 2026', 'boya badana sonrası temizlik ücreti', 'Lead Money', 'Sıçrantı kimyası yanlış seçilirse yüzey çizilir; keşif şart.', 'Boya bitimi', 'm²', 'insaat', 'sisli', 'build', 'boya', 'Standart silme yeterli olmayabilir.'],
  ['insaat-toz-temizligi-neden-pahali-2026', 'İnşaat Toz Temizliği Neden Daha Pahalı?', 'inşaat toz temizliği fiyat', 'Lead Money', 'İnce toz ekip + çok tur ister; tek geçiş “ucuz” genelde yetersiz kalır.', 'Fiyat soran', 'm²', 'insaat', 'besiktas', 'build', 'toz', 'm² tek başına sınıfı gizler.'],
  ['tarabya-yeni-konut-teslim-temizlik-2026', 'Tarabya Yeni Konut Teslim Temizliği 2026', 'Tarabya teslim temizliği', 'Lead Money', 'Boğaz hattı erişim + ince toz; sabah slotu genelde verimlidir.', 'Tarabya', 'Keşif', 'insaat', 'tarabya', 'build', 'tarabya', 'Aynı gün garanti değildir.'],
  ['bahcekoy-villa-insaat-temizlik-teklif-2026', 'Bahçeköy Villa İnşaat Temizlik Teklifi', 'Bahçeköy villa inşaat temizliği', 'Lead Money', 'Orman hattı rota + villa m² keşifte yazılır; bahçe düzenleme yok.', 'Villa', 'Keşif', 'insaat', 'bahce', 'villa', 'bahçeköy', 'Peyzaj yoktur.'],
  ['uskumrukoy-teslim-temizlik-randevu-2026', 'Uskumruköy Teslim Temizlik Randevusu 2026', 'Uskumruköy teslim temizliği', 'Lead Money', 'Erken rezervasyon rota çakışmasını önler.', 'Uskumruköy', 'Keşif', 'insaat', 'uskum', 'build', 'uskumruköy', 'Kış erişiminde sabah tercih.'],
  ['mutahhit-icin-insaat-temizlik-sozlesme-2026', 'Müteahhit İçin İnşaat Temizlik Sözleşmesi Notları', 'müteahhit inşaat temizliği', 'Lead Money', 'Yazılı checklist + aşama (kaba/ince) ihtilafı keser.', 'Müteahhit', 'Proje', 'insaat', 'sariyer', 'build', 'müteahhit', 'Sözlü “her şey dahil” tehlikeli.'],
  ['ofis-teslim-oncesi-temizlik-maliyeti-2026', 'Ofis Teslim Öncesi Temizlik Maliyeti 2026', 'ofis teslim öncesi temizlik', 'Lead Money', 'Workstation tozu + ıslak hacim + güvenlik izni fiyatı etkiler.', 'Ofis teslim', 'm²', 'insaat', 'maslak', 'office', 'ofis teslim', 'Mobilya sonrası tur daha pahalıya patlar.'],
  ['aluminyum-dograma-sonrasi-toz-temizlik-2026', 'Alüminyum Doğrama Sonrası Toz Temizliği', 'doğrama sonrası temizlik', 'Lead Money', 'Profil olukları ve cam kenarı atlanırsa toz geri döner.', 'Tadilat', 'Keşif', 'insaat', 'umraniye', 'build', 'doğrama', 'Cam paketi ayrı eklenebilir.'],
  ['seramik-doseme-sonrasi-temizlik-fiyat-2026', 'Seramik Döşeme Sonrası Temizlik Fiyatı', 'seramik sonrası temizlik', 'Lead Money', 'Harç artığı yanlış ürünle matlaşır; keşifte malzeme sorulur.', 'Döşeme bitimi', 'm²', 'insaat', 'kartal', 'build', 'seramik', 'Zemin cilası hizmeti değildir.'],
  ['insaat-sonrasi-cam-dahil-mi-fiyat-2026', 'İnşaat Sonrası Cam Dahil mi? Fiyat Etkisi', 'inşaat sonrası cam temizliği', 'Lead Money', 'Cam/pervaz ayrı satır olmazsa teklif şişer veya eksik kalır.', 'Teslim', 'm²+cam', 'insaat', 'sariyer', 'window', 'cam', 'İç/dış erişim süreye yansır.'],
  ['yenikoy-sifir-daire-temizlik-lead-2026', 'Yeniköy Sıfır Daire Temizlik: Lead Özeti', 'Yeniköy sıfır daire temizliği', 'Lead Money', 'Foto + m² WhatsApp’ta hızlandırır; kesin keşif sonrası.', 'Yeniköy', 'm²', 'insaat', 'sariyer', 'build', 'yeniköy', 'Sabit internet fiyatı yok.'],
  ['istinye-tadilat-temizlik-ucreti-2026', 'İstinye Tadilat Temizlik Ücreti 2026', 'İstinye tadilat temizliği', 'Lead Money', 'Site girişi + toz sınıfı; erken brifing sürprizi keser.', 'İstinye', 'Keşif', 'insaat', 'sariyer', 'build', 'istinye', 'Periyodik ev paketiyle aynı değil.'],
  ['kilyos-yazlik-teslim-temizlik-2026', 'Kilyos Yazlık Teslim Temizliği 2026', 'Kilyos yazlık teslim temizliği', 'Lead Money', 'Sezon öncesi slot erken dolar; toz + cam birlikte planlanır.', 'Yazlık', 'Keşif', 'insaat', 'sariyer', 'villa', 'kilyos', 'Aynı gün garanti değil.'],
  ['besiktas-insaat-sonrasi-temizlik-fiyat-2026', 'Beşiktaş İnşaat Sonrası Temizlik Fiyatı', 'Beşiktaş inşaat sonrası temizlik', 'Lead Money', 'Kat erişimi ve otopark notu teklifi etkiler.', 'Beşiktaş', 'm²', 'insaat', 'besiktas', 'build', 'beşiktaş', 'Online = tahmin.'],
  ['sisli-yeni-daire-temizlik-paketi-2026', 'Şişli Yeni Daire Temizlik Paketi 2026', 'Şişli yeni daire temizliği', 'Lead Money', 'İnce toz odaklı paket; mobilya taşıma dahil değil.', 'Şişli', 'm²', 'insaat', 'sisli', 'build', 'şişli', 'Taşınma sonrası ayrı niyet.'],
  ['kadikoy-tadilat-sonrasi-temizlik-lead-2026', 'Kadıköy Tadilat Sonrası Temizlik Lead Rehberi', 'Kadıköy tadilat temizliği', 'Lead Money', 'Anadolu Yakası rota planı randevuyu belirler.', 'Kadıköy', 'm²', 'insaat', 'kadikoy', 'build', 'kadıköy', 'Keşif dışı ekstra ayrı.'],
  ['umraniye-insaat-temizlik-ne-kadar-2026', 'Ümraniye İnşaat Temizlik Ne Kadar? 2026', 'Ümraniye inşaat temizliği', 'Lead Money', 'm² + sınıf + ıslak hacim; foto ile ön tahmin.', 'Ümraniye', 'm²', 'insaat', 'umraniye', 'build', 'ümraniye', 'Sabit tek rakam yok.'],
  ['atasehir-rezidans-teslim-temizlik-2026', 'Ataşehir Rezidans Teslim Temizliği 2026', 'Ataşehir rezidans teslim temizliği', 'Lead Money', 'Yönetim onayı + ince toz; plaza prosedürü benzeri.', 'Rezidans', 'Keşif', 'insaat', 'atasehir', 'build', 'ataşehir', 'Ev paketi yetmez.'],
  ['bakirkoy-sifir-konut-temizlik-fiyat-2026', 'Bakırköy Sıfır Konut Temizlik Fiyatı', 'Bakırköy sıfır konut temizliği', 'Lead Money', 'Teslim tozu mobilyadan önce çıkarılmalı.', 'Bakırköy', 'm²', 'insaat', 'bakirkoy', 'build', 'bakırköy', 'Kaba tur yetmez.'],
  ['fatih-eski-bina-tadilat-temizlik-2026', 'Fatih Eski Bina Tadilat Temizliği 2026', 'Fatih tadilat temizliği', 'Lead Money', 'Asansörsüz kat bilgisi süre ve fiyata yansır.', 'Fatih', 'Keşif', 'insaat', 'fatih', 'build', 'fatih', 'Önceden yazın.'],
  ['maltepe-insaat-sonrasi-temizlik-lead-2026', 'Maltepe İnşaat Sonrası Temizlik: Lead Notu', 'Maltepe inşaat sonrası temizlik', 'Lead Money', 'Cam balkon montaj tozu ayrı kalem olabilir.', 'Maltepe', 'm²', 'insaat', 'maltepe', 'build', 'maltepe', 'Standart camdan farklı.'],
  ['pendik-villa-teslim-temizlik-ucreti-2026', 'Pendik Villa Teslim Temizlik Ücreti 2026', 'Pendik villa teslim temizliği', 'Lead Money', 'Geniş ilçede rota + villa m² keşif ister.', 'Pendik villa', 'Keşif', 'insaat', 'pendik', 'villa', 'pendik', 'Peyzaj yok.'],
  // Fiyat 25
  ['ev-temizligi-fiyatlari-istanbul-2026-lead', 'Ev Temizliği Fiyatları İstanbul 2026: Lead Tablo', 'ev temizliği fiyatları İstanbul', 'Lead Money', 'm², dolu/boş ve ıslak hacim teklifi belirler; “sabit ucuz” tuzağına düşmeyin.', 'Fiyat arayan', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'fiyat', 'Online hesap = tahmin.'],
  ['temizlikci-fiyatlari-2026-gercekci-aralik', 'Temizlikçi Fiyatları 2026: Gerçekçi Aralık', 'temizlikçi fiyatları', 'Lead Money', 'Saatlik ile paket m² farklıdır; kapsam yazılmadan kıyas yanıltır.', 'Karşılaştıran', '—', 'ev', 'sariyer', 'city', 'temizlikçi', 'Platform en ucuz ≠ en iyi.'],
  ['ofis-temizligi-fiyatlari-aylik-ne-kadar-2026', 'Ofis Temizliği Fiyatları: Aylık Ne Kadar?', 'ofis temizliği fiyatları aylık', 'Lead Money', 'Frekans birim maliyeti düşürür; tek sefer açılış ayrı pakettir.', 'Ofis yöneticisi', 'Frekans', 'ofis', 'maslak', 'office', 'ofis fiyat', 'Gece slotu ek maliyet olabilir.'],
  ['koltuk-yikama-fiyati-2026-hesap-rehberi', 'Koltuk Yıkama Fiyatı 2026: Hesap Rehberi', 'koltuk yıkama fiyatı', 'Lead Money', 'Parça/takım + leke + erişim; tek kanepe ile L takım aynı kalem değil.', 'Salon', 'Takıma göre', 'koltuk', 'sariyer', 'sofa', 'koltuk fiyat', 'm² mantığı hâkim değildir.'],
  ['hali-yikama-fiyatlari-m2-2026-lead', 'Halı Yıkama Fiyatları m² 2026 Lead', 'halı yıkama fiyatları', 'Lead Money', 'm² + leke/pet + kuruma alanı; evde vs atölye farklıdır.', 'Halı', 'm²', 'hali', 'sariyer', 'carpet', 'halı', 'Taşıma ayrı not.'],
  ['cam-temizligi-fiyati-daire-villa-2026', 'Cam Temizliği Fiyatı: Daire vs Villa 2026', 'cam temizliği fiyatı', 'Lead Money', 'Panel sayısı + dış erişim + yükseklik; Boğaz tuzu ek süre doğurabilir.', 'Cam', 'Panele göre', 'cam', 'sariyer', 'window', 'cam fiyat', 'Plaza onayı ayrı.'],
  ['villa-temizlik-fiyati-sariyer-2026-lead', 'Villa Temizlik Fiyatı Sarıyer 2026', 'villa temizlik fiyatı Sarıyer', 'Lead Money', 'Kat, bahçe kenarı yüzey (peyzaj değil) ve erişim keşifte yazılır.', 'Villa', 'Keşif', 'ev', 'zeker', 'villa', 'villa fiyat', 'Apartman paketiyle kıyaslama.'],
  ['derin-temizlik-fiyati-ne-kadar-2026', 'Derin Temizlik Fiyatı Ne Kadar? 2026', 'derin temizlik fiyatı', 'Lead Money', 'Standart turdan daha uzun checklist; “her yer parlatma” vaadi yok.', 'Derin temizlik', 'Bir gün+', 'ev', 'sariyer', 'home', 'derin', 'Kapsam yazılı olmalı.'],
  ['tasinma-sonrasi-temizlik-ucreti-2026-lead', 'Taşınma Sonrası Temizlik Ücreti 2026', 'taşınma sonrası temizlik ücreti', 'Lead Money', 'Boş ev avantajı vardır; inşaat tozu varsa paket değişir.', 'Taşınma', 'm²', 'ev', 'kadikoy', 'home', 'taşınma', 'Depozito iadesi için checklist.'],
  ['saatlik-temizlik-mi-paket-mi-ucuz-2026', 'Saatlik Temizlik mi Paket mi Daha Ucuz?', 'saatlik temizlik paket fiyat', 'Lead Money', 'Kapsam netse paket öngörülebilir; saatlik sürpriz süre şişirebilir.', 'Karar', '—', 'ev', 'sariyer', 'city', 'saatlik', 'Yazılı iş listesi şart.'],
  ['temizlik-sirketi-fiyatlari-karsilastirma-2026', 'Temizlik Şirketi Fiyatları Karşılaştırma 2026', 'temizlik şirketi fiyatları', 'Lead Money', 'En düşük teklif değil; kapsam + checklist kıyaslayın.', 'Firma seçen', '—', 'ev', 'sariyer', 'city', 'şirket', 'Sözlü vaat yeterli değil.'],
  ['ucretsiz-kesif-temizlik-fiyat-mantigi-2026', 'Ücretsiz Keşif Temizlik: Fiyat Mantığı', 'ücretsiz keşif temizlik', 'Lead Money', 'Keşif satış baskısı değil; kirlilik ve erişim için bilgi turudur.', 'İlk kez', 'Kısa keşif', 'ev', 'sariyer', 'city', 'keşif', 'Online tahmin sözleşme değildir.'],
  ['fiyat-hesaplama-sonrasi-neden-degisir-2026', 'Fiyat Hesaplama Sonrası Neden Değişir?', 'fiyat hesaplama temizlik', 'Lead Money', 'Foto/m² eksikliği ve gizli kirlilik sapmayı büyütür.', 'Online kullanan', '—', 'ev', 'sariyer', 'city', 'hesaplama', 'Keşif teyidi normaldir.'],
  ['dis-cephe-temizlik-fiyati-2026-lead', 'Dış Cephe Temizlik Fiyatı 2026 Lead', 'dış cephe temizlik fiyatı', 'Lead Money', 'Alan + malzeme + erişim; peyzaj/bahçe düzenleme yoktur.', 'Cephe', 'Keşif', 'cephe', 'sariyer', 'villa', 'cephe', 'Yalnız yüzey temizliği.'],
  ['periyodik-ev-temizlik-aylik-ucret-2026', 'Periyodik Ev Temizlik Aylık Ücret 2026', 'periyodik ev temizlik aylık', 'Lead Money', 'Haftalık/aylık frekans birim fiyatı düşürür; ilk tur derin olabilir.', 'Abonelik', 'Frekans', 'ev', 'sariyer', 'home', 'periyodik', 'İptal/erteleme yazılı.'],
  ['ofis-temizlik-sozlesme-fiyat-2026', 'Ofis Temizlik Sözleşme Fiyatı 2026', 'ofis temizlik sözleşme fiyatı', 'Lead Money', 'm² + frekans + mesai dışı; ortak alan ayrı satır olabilir.', 'FM / yönetici', 'Sözleşme', 'ofis', 'maslak', 'office', 'sözleşme', 'Tek sefer ≠ abonelik.'],
  ['kose-koltuk-yikama-fiyat-hesabi-2026', 'Köşe Koltuk Yıkama Fiyat Hesabı 2026', 'köşe koltuk yıkama fiyat', 'Lead Money', 'L/köşe yüzey ve minder sayısı tekli kanepeden fazladır.', 'Köşe takım', 'Yarım gün+', 'koltuk', 'sariyer', 'sofa', 'köşe', '×3 formülü yanlış.'],
  ['3-1-koltuk-takimi-yikama-fiyat-2026', '3+1 Koltuk Takımı Yıkama Fiyatı 2026', '3+1 koltuk takımı yıkama fiyatı', 'Lead Money', 'Takım paketi parça toplamından farklı fiyatlanabilir.', 'Salon takımı', 'Yarım gün', 'koltuk', 'besiktas', 'sofa', 'takım', 'Kuruma planı şart.'],
  ['yuksek-kat-cam-temizlik-fiyat-2026', 'Yüksek Kat Cam Temizlik Fiyatı 2026', 'yüksek kat cam temizliği fiyat', 'Lead Money', 'Güvenlik + dış erişim maliyeti artırır; site onayı önceden.', 'Yüksek kat', 'Keşif', 'cam', 'sisli', 'window', 'yüksek kat', 'DIY riskli.'],
  ['site-ortak-alan-temizlik-fiyat-2026', 'Site Ortak Alan Temizlik Fiyatı 2026', 'site ortak alan temizlik fiyatı', 'Lead Money', 'Merdiven, asansör holü, çöp odası ayrı checklist ister.', 'Site yönetimi', 'Keşif', 'ofis', 'sariyer', 'city', 'site', 'Daire içi paket değildir.'],
  ['insaat-sonrasi-temizlik-m2-fiyat-2026', 'İnşaat Sonrası Temizlik m² Fiyat 2026', 'inşaat sonrası temizlik m² fiyat', 'Lead Money', 'm² taban + sınıf çarpanı; cam/pervaz eklenince sapar.', 'm² soran', 'm²', 'insaat', 'sariyer', 'build', 'm² fiyat', 'Tek rakam her şantiyeye uymaz.'],
  ['temizlik-fiyatini-dusuren-5-ipuucu-2026', 'Temizlik Fiyatını Düşüren 5 İpucu 2026', 'temizlik fiyatını düşürme', 'Lead Money', 'Boş ev, net kapsam, esnek slot ve frekans maliyeti düşürür.', 'Bütçe', '—', 'ev', 'sariyer', 'home', 'ipucu', 'Kapsamı budamak ≠ ucuzluk.'],
  ['ucuz-temizlik-neden-pahaliya-patlar-2026', 'Ucuz Temizlik Neden Pahalıya Patlar?', 'ucuz temizlik riski', 'Lead Money', 'Eksik checklist ve yanlış kimyasal yeniden iş + hasar demektir.', 'Kalite', '—', 'ev', 'sariyer', 'city', 'ucuz', 'En düşük teklif tuzak olabilir.'],
  ['whatsapp-temizlik-teklifi-nasil-alinir-2026', 'WhatsApp Temizlik Teklifi Nasıl Alınır?', 'WhatsApp temizlik teklifi', 'Lead Money', 'm²/foto/parça + adres hattı; net rakam çoğu zaman keşif ister.', 'Hızlı lead', 'Brifing', 'ev', 'sariyer', 'city', 'whatsapp', 'Eksik bilgi sapmayı büyütür.'],
  ['randevu-oncesi-temizlik-fiyat-netlestirme-2026', 'Randevu Öncesi Temizlik Fiyatı Netleştirme', 'randevu temizlik fiyat', 'Lead Money', 'Yazılı kapsam onaylanmadan ekip yola çıkmaz; sürpriz dil yok.', 'Randevu', '—', 'ev', 'sariyer', 'city', 'randevu', 'Keşif dışı ekstra ayrı teklif.'],
  // Yerel 20
  ['sariyer-ev-temizligi-musteri-rehberi-2026', 'Sarıyer Ev Temizliği: Müşteri Rehberi 2026', 'Sarıyer ev temizliği', 'Lead Money', 'Zekeriyaköy–Boğaz hattı öncelikli; yazılı checklist + keşif.', 'Sarıyer', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'sarıyer', 'İlçe geneli tek fiyat yok.'],
  ['zekeriyakoy-ev-temizligi-neden-yerel-2026', 'Zekeriyaköy Ev Temizliği: Neden Yerel Ekip?', 'Zekeriyaköy ev temizliği', 'Lead Money', 'Villa erişimi ve rota bilgisi randevuyu hızlandırır.', 'Zekeriyaköy', 'Keşif', 'ev', 'zeker', 'villa', 'zekeriyaköy', 'Peyzaj dahil değil.'],
  ['maslak-ofis-temizligi-lead-paket-2026', 'Maslak Ofis Temizliği Lead Paket 2026', 'Maslak ofis temizliği', 'Lead Money', 'Plaza güvenlik + gece slotu; frekans teklifi düşürür.', 'Maslak ofis', 'Frekans', 'ofis', 'maslak', 'office', 'maslak ofis', 'Açılış turu ayrı.'],
  ['sariyer-koltuk-yikama-teklif-2026-lead', 'Sarıyer Koltuk Yıkama Teklifi 2026', 'Sarıyer koltuk yıkama teklifi', 'Lead Money', 'Parça foto + kumaş notu WhatsApp’ta yeterli ön bilgi verir.', 'Sarıyer', 'Takıma göre', 'koltuk', 'sariyer', 'sofa', 'koltuk', 'Kuruma 4–12 saat tipik.'],
  ['tarabya-ev-temizlik-randevu-lead-2026', 'Tarabya Ev Temizlik Randevu Lead 2026', 'Tarabya ev temizliği', 'Lead Money', 'Trafik slot seçimini etkiler; sabah genelde verimli.', 'Tarabya', 'Yarım–bir gün', 'ev', 'tarabya', 'home', 'tarabya', 'Aynı gün garanti değil.'],
  ['bahcekoy-villa-temizlik-fiyat-lead-2026', 'Bahçeköy Villa Temizlik Fiyat Lead', 'Bahçeköy villa temizliği', 'Lead Money', 'Orman hattı + villa m²; bahçe düzenleme hizmeti yok.', 'Bahçeköy', 'Keşif', 'ev', 'bahce', 'villa', 'bahçeköy', 'Yüzey kenarı ≠ peyzaj.'],
  ['uskumrukoy-ev-temizlik-erken-rezervasyon-2026', 'Uskumruköy Ev Temizlik: Erken Rezervasyon', 'Uskumruköy ev temizliği', 'Lead Money', 'Rota planı yoğun günde slotu korur.', 'Uskumruköy', 'Keşif', 'ev', 'uskum', 'home', 'uskumruköy', 'Kış sabahı tercih.'],
  ['sariyer-cam-temizligi-bogaz-tuzu-2026', 'Sarıyer Cam Temizliği: Boğaz Tuzu Etkisi', 'Sarıyer cam temizliği', 'Lead Money', 'Tuz filmi periyodik bakım ister; tek tur mucize değildir.', 'Boğaz hattı', 'Panele göre', 'cam', 'sariyer', 'window', 'cam', 'Dış erişim onaylı.'],
  ['ferahevler-temizlik-hizmeti-yakin-2026', 'Ferahevler Temizlik Hizmeti: Yakın Ekip 2026', 'Ferahevler temizlik', 'Lead Money', 'Sarıyer üs hattı; hızlı keşif için m²/foto paylaşın.', 'Ferahevler', 'Keşif', 'ev', 'sariyer', 'home', 'ferahevler', 'Adres hattı site-contact ile uyumlu.'],
  ['emirgan-ev-temizligi-lead-2026', 'Emirgan Ev Temizliği Lead 2026', 'Emirgan ev temizliği', 'Lead Money', 'Sahil hattı erişim notu randevuyu netleştirir.', 'Emirgan', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'emirgan', 'Cam tuzu ek olabilir.'],
  ['resitpasa-ev-temizlik-lead-2026', 'Reşitpaşa Ev Temizlik Lead 2026', 'Reşitpaşa ev temizliği', 'Lead Money', 'Sarıyer iç hat; dolu/boş ev bilgisi teklifi hızlandırır.', 'Reşitpaşa', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'reşitpaşa', 'Online tahmin keşifle.'],
  ['sariyer-hali-yikama-musteri-2026', 'Sarıyer Halı Yıkama Müşteri Rehberi 2026', 'Sarıyer halı yıkama', 'Lead Money', 'm² + leke; kuruma alanı randevu gününe yazılır.', 'Sarıyer', 'm²', 'hali', 'sariyer', 'carpet', 'halı', 'Pet notu ek süre.'],
  ['zekeriyakoy-koltuk-yikama-villa-lead-2026', 'Zekeriyaköy Koltuk Yıkama Villa Lead', 'Zekeriyaköy koltuk yıkama villa', 'Lead Money', 'Villa erişimi + kuruma alanı; peyzaj yok.', 'Villa', 'Keşif', 'koltuk', 'zeker', 'sofa', 'zekeriyaköy', 'Apartman turundan farklı.'],
  ['maslak-cam-temizlik-plaza-lead-2026', 'Maslak Cam Temizlik Plaza Lead 2026', 'Maslak cam temizliği', 'Lead Money', 'Yönetici onayı olmadan dış cam planlanmaz.', 'Plaza', 'Keşif', 'cam', 'maslak', 'window', 'maslak cam', 'Güvenlik prosedürü.'],
  ['sariyer-villa-temizlik-paketi-lead-2026', 'Sarıyer Villa Temizlik Paketi Lead 2026', 'Sarıyer villa temizlik paketi', 'Lead Money', 'Kat + ıslak hacim + cam opsiyon; bahçe düzenleme yok.', 'Villa', 'Keşif', 'ev', 'sariyer', 'villa', 'villa paket', 'Keşif şart.'],
  ['bogaz-hatti-temizlik-firmasi-secimi-2026', 'Boğaz Hattı Temizlik Firması Seçimi 2026', 'Boğaz hattı temizlik firması', 'Lead Money', 'Yazılı kapsam, yerel rota ve Maps yorumu; ucuzluk tek kriter değil.', 'Firma seçen', '—', 'ev', 'sariyer', 'city', 'firma', 'Peyzaj vaadi kırmızı bayrak.'],
  ['sariyer-temizlik-sirketi-neden-yerel-2026', 'Sarıyer Temizlik Şirketi: Neden Yerel?', 'Sarıyer temizlik şirketi', 'Lead Money', 'Aynı gün slot ihtimali ve semt bilgisi avantajdır; garanti değildir.', 'Sarıyer', '—', 'ev', 'sariyer', 'city', 'şirket', 'Kapasiteye bağlı.'],
  ['istinyepark-yakin-ofis-temizlik-2026', 'İstinye Civarı Ofis Temizlik Lead 2026', 'İstinye ofis temizliği', 'Lead Money', 'Mesai dışı + güvenlik; frekans birim fiyatı düşürür.', 'Ofis', 'Frekans', 'ofis', 'sariyer', 'office', 'istinye ofis', 'Tek sefer açılış ayrı.'],
  ['sariyer-derin-temizlik-musteri-2026', 'Sarıyer Derin Temizlik Müşteri Notu 2026', 'Sarıyer derin temizlik', 'Lead Money', 'Checklist uzunluğu fiyatı belirler; abartılı “steril” iddia yok.', 'Derin', 'Bir gün+', 'ev', 'sariyer', 'home', 'derin', 'Yazılı kapsam.'],
  ['zeytinburnu-aile-evi-temizlik-fiyat-lead-2026', 'Zeytinburnu Aile Evi Temizlik Fiyat Lead', 'Zeytinburnu ev temizliği fiyat', 'Lead Money', 'Mutfak-banyo odaklı plan; periyodik seçenek sunulabilir.', 'Zeytinburnu', 'Yarım–bir gün', 'ev', 'zeytinburnu', 'home', 'zeytinburnu', 'Cam eklenirse süre uzar.'],
  // Villa / ofis / dönüşüm 25
  ['villa-temizlik-firmasi-nasil-secilir-2026', 'Villa Temizlik Firması Nasıl Seçilir? 2026', 'villa temizlik firması', 'Lead Money', 'Keşif, yazılı checklist, sigorta sorusu; peyzaj vaadi olmayanı seçin.', 'Villa sahibi', 'Keşif', 'ev', 'zeker', 'villa', 'villa firma', 'En ucuz teklif tuzak.'],
  ['dubleks-temizlik-fiyati-ne-kadar-2026', 'Dubleks Temizlik Fiyatı Ne Kadar? 2026', 'dubleks temizlik fiyatı', 'Lead Money', 'İki kat + merdiven süresi; standart 2+1 ile kıyaslanmaz.', 'Dubleks', 'Keşif', 'ev', 'sariyer', 'home', 'dubleks', 'Cam ayrı kalem.'],
  ['site-yonetimi-temizlik-teklifi-2026', 'Site Yönetimi Temizlik Teklifi 2026', 'site yönetimi temizlik teklifi', 'Lead Money', 'Ortak alan checklist + frekans; daire içi ayrı sözleşmedir.', 'Yönetici', 'Keşif', 'ofis', 'sariyer', 'city', 'site yönetim', 'Yazılı kapsam şart.'],
  ['plaza-ofis-temizlik-gece-vardiya-2026', 'Plaza Ofis Temizlik Gece Vardiya 2026', 'plaza ofis temizlik gece', 'Lead Money', 'Güvenlik kartı + mesai dışı maliyeti; frekansla amorti edilir.', 'Plaza', 'Gece', 'ofis', 'maslak', 'office', 'gece', 'Tek sefer ≠ abonelik.'],
  ['acilis-oncesi-ofis-temizlik-paketi-2026', 'Açılış Öncesi Ofis Temizlik Paketi 2026', 'açılış öncesi ofis temizliği', 'Lead Money', 'İnşaat/toz artığı varsa ev ofis paketinden ayrılır.', 'Açılış', 'm²', 'ofis', 'sisli', 'office', 'açılış', 'Mobilya öncesi ideal.'],
  ['evden-ofise-temizlik-karsilastirma-2026', 'Evden Ofise Temizlik Karşılaştırma 2026', 'ev ofis temizlik farkı', 'Lead Money', 'Frekans, güvenlik ve workstation checklist ofisi ayırır.', 'Karar', '—', 'ofis', 'besiktas', 'office', 'karşılaştırma', 'Tek fiyat listesi yetmez.'],
  ['temizlik-oncesi-hazirlik-listesi-lead-2026', 'Temizlik Öncesi Hazırlık Listesi (Lead)', 'temizlik öncesi hazırlık', 'Lead Money', 'Değerli eşya, pet, otopark notu süreyi korur; fiyat sapmasını düşürür.', 'Müşteri', '—', 'ev', 'sariyer', 'home', 'hazırlık', 'Hazırlık = daha net teklif.'],
  ['temizlik-sonrasi-kontrol-listesi-2026', 'Temizlik Sonrası Kontrol Listesi 2026', 'temizlik sonrası kontrol listesi', 'Lead Money', 'Yazılı checklist ile teslim; sözlü “bitti” yeterli değildir.', 'Kalite', '—', 'ev', 'sariyer', 'home', 'kontrol', 'Keşif dışı iş ayrı.'],
  ['guvenilir-temizlikci-nasil-anlasilir-2026', 'Güvenilir Temizlikçi Nasıl Anlaşılır? 2026', 'güvenilir temizlikçi', 'Lead Money', 'Referans, kapsam yazısı, ürün uyumu; yalnızca fiyata bakmayın.', 'Güven', '—', 'ev', 'sariyer', 'city', 'güven', 'Sahte şube/yorum yok.'],
  ['ayni-gun-temizlik-mumkun-mu-lead-2026', 'Aynı Gün Temizlik Mümkün mü? Lead Cevap', 'aynı gün temizlik', 'Lead Money', 'Kapasite uygunsa açılır; yoğun günde ertesi gün gerçekçidir.', 'Acil', 'Aynı gün?', 'ev', 'sariyer', 'city', 'acil', 'Garanti slot değildir.'],
  ['hafta-sonu-temizlik-fiyat-farki-2026', 'Hafta Sonu Temizlik Fiyat Farkı 2026', 'hafta sonu temizlik fiyatı', 'Lead Money', 'Yoğun slot maliyeti artırabilir; esnek gün birim fiyatı düşürür.', 'Hafta sonu', '—', 'ev', 'kadikoy', 'home', 'hafta sonu', 'Önceden sorun.'],
  ['petli-ev-temizlik-ek-ucret-2026', 'Petli Ev Temizlik Ek Ücret 2026', 'petli ev temizlik', 'Lead Money', 'Tüy/koku ek süre doğurabilir; koltuk/halı ayrı paketlenebilir.', 'Pet', 'Ek süre', 'ev', 'sariyer', 'home', 'pet', 'Mucize koku iddiası yok.'],
  ['bebekli-ev-temizlik-hijyen-lead-2026', 'Bebekli Ev Temizlik Hijyen Lead 2026', 'bebekli ev temizliği', 'Lead Money', 'Sık dokunulan yüzey öncelikli; tıbbi sterilizasyon iddiası yok.', 'Bebekli aile', 'Yarım–bir gün', 'ev', 'sariyer', 'home', 'bebek', 'Ürün uyumu sorun.'],
  ['kiralik-daire-cikis-temizlik-depozito-2026', 'Kiralık Daire Çıkış Temizlik Depozito 2026', 'kiralık daire çıkış temizliği', 'Lead Money', 'Depozito checklist’i yazılı olmalı; inşaat tozu varsa paket değişir.', 'Kiracı', 'm²', 'ev', 'umraniye', 'home', 'depozito', 'Emlakçı listesi isteyin.'],
  ['airbnb-temizlik-frekans-fiyat-2026', 'Kısa Dönem / Airbnb Temizlik Frekans Fiyat', 'Airbnb temizlik fiyatı', 'Lead Money', 'Devir hızı frekansı belirler; çamaşır dahil değilse yazın.', 'Kısa dönem', 'Frekans', 'ev', 'besiktas', 'home', 'airbnb', 'Standart evden farklı.'],
  ['koltuk-yikama-oncesi-insaat-toz-sirasi-2026', 'Önce İnşaat Tozu mu Koltuk mu? Sıra 2026', 'inşaat sonrası koltuk sırası', 'Lead Money', 'Toz bitmeden koltuk yıkamak lekeleri sabitleyebilir; sıra kritik.', 'Kombine', 'Ayrı randevu', 'insaat', 'sariyer', 'build', 'sıra', 'Önce toz, sonra koltuk.'],
  ['hali-ve-koltuk-ayni-gun-mi-2026', 'Halı ve Koltuk Aynı Gün mü? 2026', 'halı koltuk aynı gün', 'Lead Money', 'Kuruma alanı yeterliyse planlanır; yoksa ayrı gün daha güvenli.', 'Salon', 'Plan', 'koltuk', 'sariyer', 'sofa', 'kombine', 'Kapasiteye bağlı.'],
  ['cam-ve-ev-temizlik-paket-indirim-mantigi-2026', 'Cam + Ev Temizlik Paket Mantığı 2026', 'cam ev temizlik paket', 'Lead Money', 'Aynı ziyarette birleşince rota maliyeti düşebilir; garanti indirim yok.', 'Paket', 'Keşif', 'ev', 'sariyer', 'window', 'paket', 'Yazılı teklifte görünür.'],
  ['google-maps-yorumlu-temizlik-firmasi-2026', 'Google Maps Yorumlu Temizlik Firması Seçimi', 'Google Maps temizlik firması', 'Lead Money', 'Gerçek yorum + NAP tutarlılığı; sahte şube kırmızı bayrak.', 'Güven', '—', 'ev', 'sariyer', 'city', 'maps', 'Puan tek başına yetmez.'],
  ['yerel-seo-temizlik-musteri-yolu-2026', 'Yerel Aramadan Müşteriye: Temizlik Yolu 2026', 'yerel temizlik arama', 'Lead Money', 'Semt + hizmet sayfası + keşif CTA; abartılı sıralama iddiası yok.', 'İşletme sahibi', '—', 'ev', 'sariyer', 'city', 'yerel', 'İçerik = operasyon gerçeği.'],
  ['sariyer-vs-sisli-temizlik-fiyat-farki-2026', 'Sarıyer vs Şişli Temizlik Fiyat Farkı', 'Sarıyer Şişli temizlik fiyat', 'Lead Money', 'Erişim ve villa yoğunluğu fark yaratır; ilçe tek liste değildir.', 'Kıyas', '—', 'ev', 'sariyer', 'city', 'kıyas', 'Keşif her iki hatta da.'],
  ['kartal-ev-temizlik-fiyat-lead-2026', 'Kartal Ev Temizlik Fiyat Lead 2026', 'Kartal ev temizliği', 'Lead Money', 'Anadolu Yakası rota planı slotu etkiler.', 'Kartal', 'Yarım–bir gün', 'ev', 'kartal', 'home', 'kartal', 'Cam ek kalem.'],
  ['uskudar-bogaz-ev-temizlik-lead-2026', 'Üsküdar Boğaz Ev Temizlik Lead 2026', 'Üsküdar ev temizliği', 'Lead Money', 'Sahil/iç mahalle erişimi planı etkiler; dubleks keşif ister.', 'Üsküdar', 'Keşif', 'ev', 'uskudar', 'home', 'üsküdar', 'Tuz filmi camda.'],
  ['eyupsultan-yeni-konut-temizlik-lead-2026', 'Eyüpsultan Yeni Konut Temizlik Lead', 'Eyüpsultan ev temizliği', 'Lead Money', 'Yeni teslim tozu ile oturulan daire checklist’i farklıdır.', 'Eyüpsultan', 'Keşif', 'ev', 'eyup', 'home', 'eyüpsultan', 'İnşaat paketi ayrı.'],
  ['kagithane-ofis-temizlik-fiyat-lead-2026', 'Kağıthane Ofis Temizlik Fiyat Lead 2026', 'Kağıthane ofis temizliği', 'Lead Money', 'Yeni ofis stoğu + frekans; açılış turu ayrı fiyatlanır.', 'Ofis', 'Frekans', 'ofis', 'kagithane', 'office', 'kağıthane', 'Güvenlik izni.'],
];

ROWS.push(...MONEY_ROWS);

if (ROWS.length !== 100) {
  console.error('Expected 100 rows, got', ROWS.length);
  process.exit(1);
}

const topics = ROWS.map((row) => {
  const [slug, title, keyword, category, hook, audience, durationHint, service, area, image, tag, compareNote] = row;
  const factors = FACTORS[service] ?? FACTORS.ev;
  const scenarios = SCENARIOS[service] ?? SCENARIOS.ev;
  return {
    slug,
    title,
    keyword,
    category,
    hook,
    audience,
    durationHint,
    service,
    area,
    image,
    compareNote,
    priceFactors: factors,
    scenarios,
    scopeIn:
      service === 'insaat'
        ? ['İnce/kalın toz turu', 'Pervaz ve ıslak hacim', 'Zemin']
        : service === 'koltuk'
          ? ['Yerinde yıkama', 'Kumaşa uygun ürün', 'Kuruma planı']
          : service === 'ofis'
            ? ['Çalışma yüzeyleri', 'Mutfak/çay ocağı', 'Islak hacim', 'Çöp/zemin']
            : service === 'hali'
              ? ['Ölçüye göre yıkama', 'Leke kontrolü', 'Kuruma planı']
              : service === 'cam'
                ? ['Panel temizliği', 'İç/dış plan', 'Güvenli erişim']
                : service === 'cephe'
                  ? ['Yüzey temizliği', 'Erişim planı', 'Malzeme uyumu']
                  : ['Mutfak/banyo', 'Zemin', 'Toz alma', 'Yazılı checklist'],
    scopeOut: ['Peyzaj/bahçe düzenleme', 'İnşaat işçiliği', 'Mobilya taşıma'],
    steps: [
      'Online tahmin veya foto/m² / parça bilgisi paylaş',
      'Keşif / brifing ile kapsam yaz',
      'Teklif onayı',
      'Checklist’li uygulama',
    ],
    mistakes: [
      'Keşifsiz sabit fiyat dayatmak',
      'Kapsamı sözlü bırakmak',
      'Kuruma / erişim bilgisini vermemek',
    ],
    priceNote: `${keyword} için online hesaplama tahmindir; kesin teklif keşif veya kısa brifing sonrası yazılı verilir.`,
    faq: [
      {
        q: `${keyword} ne kadar tutar?`,
        a: 'Kapsam, kirlilik/leke, erişim ve ek işlere göre değişir. Online hesaplayıcı tahmin verir; kesin rakam keşifle netleşir.',
      },
      {
        q: 'Fiyat garanti mi?',
        a: 'Garanti sınırı yazılı kapsamdaki işlerdir. Keşif dışı ekstra ayrıca teklif edilir.',
      },
      {
        q: 'Peyzaj dahil mi?',
        a: 'Hayır. Peyzaj/bahçe düzenleme hizmetimiz yoktur.',
      },
    ],
    tags: [tag, 'lead', 'money', 'istanbul', '2026', 'temizlik'],
  };
});

const seen = new Set();
for (const t of topics) {
  if (seen.has(t.slug)) throw new Error('dup ' + t.slug);
  seen.add(t.slug);
  if (!/^[a-z0-9-]+$/.test(t.slug)) throw new Error('bad slug ' + t.slug);
  if (!t.slug.includes('2026')) throw new Error('no year ' + t.slug);
}

const out = `/**
 * 100 v11 money/lead blog — inşaat HT + fiyat + Sarıyer müşteri niyeti.
 * Drip 5/gün. Üretilir: node scripts/generate-v11-money-blog-content.mjs
 */
import type { BlogSeedPost } from './seed-blog';
import { makePricingGuidePost, type PricingGuideConfig } from './blog-commercial-html';

const IMG = ${JSON.stringify(IMG, null, 2)} as const;
const SERVICE = ${JSON.stringify(S, null, 2)} as const;
const AREA = ${JSON.stringify(A, null, 2)} as const;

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

const TOPICS: V11Topic[] = ${JSON.stringify(topics, null, 2)};

function metaDesc(keyword: string, hook: string): string {
  const base = \`\${keyword}: \${hook}\`;
  return base.length <= 158 ? base : \`\${base.slice(0, 157).trimEnd()}…\`;
}

function expand(t: V11Topic): PricingGuideConfig {
  const service = SERVICE[t.service];
  const area = AREA[t.area];
  const intro = \`\${t.hook} \${area.label} ve İstanbul genelinde \${t.keyword} için tıklanma ve dönüşüm odaklı, şeffaf rehber.\`;
  return {
    slug: t.slug,
    title: t.title,
    metaTitle: t.title.length <= 60 ? t.title : \`\${t.title.slice(0, 59).trimEnd()}…\`,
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
        heading: \`\${t.keyword} — Zümrüt Vadi notu\`,
        paragraphs: [
          \`Sarıyer / Zekeriyaköy öncelikli operasyonla \${service.label.toLowerCase()} paketlerinde yazılı kapsam sunuyoruz.\`,
          'Peyzaj yoktur. Telefon / WhatsApp: 0551 925 09 43. Lead niyetiyle gelenler için net CTA: keşif / fiyat / randevu.',
        ],
        bullets: ['Online fiyat = tahmin', 'Ücretsiz keşif', 'Checklist teslim', 'İnşaat + fiyat + yerel money köprüsü'],
      },
    ],
  };
}

export function generateAllV11Posts(): BlogSeedPost[] {
  if (TOPICS.length !== 100) throw new Error(\`V11 sayı hatası: \${TOPICS.length}/100\`);
  return TOPICS.map((t) => makePricingGuidePost(expand(t)));
}

export function listV11Slugs(): string[] {
  return TOPICS.map((t) => t.slug);
}
`;

fs.writeFileSync(path.join(root, 'src/lib/seed-blog-v11-content.ts'), out, 'utf8');
console.log('OK wrote 100 → src/lib/seed-blog-v11-content.ts');
