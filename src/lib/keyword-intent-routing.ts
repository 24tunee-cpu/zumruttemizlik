type IntentLink = {
  href: string;
  label: string;
  terms: string[];
};

const DEFAULT_INTENT_LINKS: Omit<IntentLink, 'terms'>[] = [
  { href: '/randevu', label: 'Ücretsiz keşif ve randevu' },
  { href: '/hizmetler', label: 'Tüm hizmetler' },
  { href: '/iletisim', label: 'İletişim ve hızlı teklif' },
];

const INTENT_LINKS: IntentLink[] = [
  {
    href: '/bolgeler/sariyer/maslak-ofis-temizligi',
    label: 'Maslak ofis temizliği',
    terms: ['maslak ofis', 'maslak iş yeri', 'maslak plaza'],
  },
  {
    href: '/bolgeler/sariyer/maslak',
    label: 'Maslak temizlik şirketi',
    terms: ['maslak temizlik şirketi', 'maslak temizlik'],
  },
  {
    href: '/hizmetler/ofis-temizligi',
    label: 'Ofis temizliği hizmeti',
    terms: ['ofis', 'kurumsal', 'iş yeri', 'plaza', 'ofis temizliği'],
  },
  {
    href: '/hizmetler/insaat-sonrasi-temizlik',
    label: 'İnşaat sonrası temizlik',
    terms: ['inşaat', 'insaat', 'tadilat', 'teslim', 'sıfır daire', 'inşaat sonrası'],
  },
  {
    href: '/hizmetler/koltuk-yikama',
    label: 'Koltuk yıkama hizmeti',
    terms: ['koltuk', 'yatak', 'kanepe', 'yerinde koltuk'],
  },
  {
    href: '/hizmetler/hali-temizligi',
    label: 'Halı temizliği hizmeti',
    terms: ['halı', 'hali', 'halı yıkama'],
  },
  {
    href: '/hizmetler/cam-temizligi',
    label: 'Cam temizliği hizmeti',
    terms: ['cam temizliği', 'cam silme', 'vitrin cam'],
  },
  {
    href: '/hizmetler/dis-cephe-temizligi',
    label: 'Dış cephe temizliği',
    terms: ['dış cephe', 'dis cephe', 'bina cephe', 'plaza cephe'],
  },
  {
    href: '/hizmetler/ev-temizligi',
    label: 'Detaylı ev temizliği',
    terms: ['ev temizliği', 'boş ev', 'taşınma', 'günlük temizlik', 'apartman', 'villa'],
  },
  {
    href: '/fiyat-hesaplama',
    label: 'Online fiyat hesaplama',
    terms: ['fiyat', 'hesaplama', 'ücret', 'maliyet', 'ne kadar'],
  },
];

export function resolveIntentLinks(input: string, limit = 4): Array<{ href: string; label: string }> {
  const haystack = input.toLowerCase();
  const matched = INTENT_LINKS.filter((item) => item.terms.some((term) => haystack.includes(term)))
    .slice(0, limit)
    .map(({ href, label }) => ({ href, label }));

  const links = [...matched];
  for (const fallback of DEFAULT_INTENT_LINKS) {
    if (links.find((l) => l.href === fallback.href)) continue;
    links.push(fallback);
    if (links.length >= limit) break;
  }
  return links;
}
