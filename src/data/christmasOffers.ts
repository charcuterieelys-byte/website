import { Language } from '../types/catalog';
import { BRAND_CONFIG } from './catalog';

export const CHRISTMAS_PROMOS_ACTIVE = false;

export interface ChristmasOfferItem {
  id: string;
  slug: string;
  relatedProductId: string;
  group: 'nochebuena' | 'tabla4ft';
  shortTitle: Record<Language, string>;
  name: Record<Language, string>;
  servings: Record<Language, string>;
  regularPrice: string;
  price: Record<Language, string>;
  savingsBadge: Record<Language, string>;
  validityLabel: Record<Language, string>;
  detailNote: Record<Language, string>;
  defaultDate?: string;
  stripePaymentLink: string;
}

export const CHRISTMAS_FLYERS = {
  nocheBuena: {
    src: './images/promo/navidad-nochebuena-15.jpg',
    alt: {
      es: "Oferta Especial Noche Buena Ely's Charcuterie — 15% de descuento el 24 de diciembre en Medium 16\" ($119) y Large 18\" ($144)",
      en: "Ely's Charcuterie Christmas Eve Special — 15% off Dec 24 orders on Medium 16\" ($119) and Large 18\" ($144)",
    },
  },
  tabla4Pies: {
    src: './images/promo/navidad-tabla-4pies.jpg',
    alt: {
      es: "Oferta Especial de Navidad Ely's Charcuterie — Tabla de 4 Pies de $375 a $340 válida todo diciembre",
      en: "Ely's Charcuterie Christmas Special — 4 ft Grazing Board reduced from $375 to $340 all December",
    },
  },
} as const;

export const CHRISTMAS_OFFERS: ChristmasOfferItem[] = [
  {
    id: 'promo-navidad-16',
    slug: 'navidad-medium-16',
    relatedProductId: '02',
    group: 'nochebuena',
    shortTitle: {
      es: 'MEDIUM · 16"',
      en: 'MEDIUM · 16"',
    },
    name: {
      es: 'Oferta Noche Buena (24 Dic) — Tabla Medium 16"',
      en: 'Christmas Eve Offer (Dec 24) — Medium 16" Board',
    },
    servings: {
      es: '8–10 PERSONAS · 15% OFF',
      en: 'SERVES 8–10 · 15% OFF',
    },
    regularPrice: '$140',
    price: {
      es: '$119',
      en: '$119',
    },
    savingsBadge: {
      es: '-15% · Ahorras $21',
      en: '15% OFF · Save $21',
    },
    validityLabel: {
      es: 'Solo pedidos del 24 de diciembre',
      en: 'Valid for December 24 orders only',
    },
    detailNote: {
      es: 'Precio regular $140 · 15% de descuento válido en pedidos del 24 de diciembre (Noche Buena).',
      en: 'Regular price $140 · 15% discount valid for December 24 (Christmas Eve) orders.',
    },
    defaultDate: '2026-12-24',
    stripePaymentLink: BRAND_CONFIG.stripeCustomQuoteLink,
  },
  {
    id: 'promo-navidad-18',
    slug: 'navidad-large-18',
    relatedProductId: '03',
    group: 'nochebuena',
    shortTitle: {
      es: 'LARGE · 18"',
      en: 'LARGE · 18"',
    },
    name: {
      es: 'Oferta Noche Buena (24 Dic) — Tabla Large 18"',
      en: 'Christmas Eve Offer (Dec 24) — Large 18" Board',
    },
    servings: {
      es: '12–15 PERSONAS · 15% OFF',
      en: 'SERVES 12–15 · 15% OFF',
    },
    regularPrice: '$170',
    price: {
      es: '$144',
      en: '$144',
    },
    savingsBadge: {
      es: '-15% · Ahorras $26',
      en: '15% OFF · Save $26',
    },
    validityLabel: {
      es: 'Solo pedidos del 24 de diciembre',
      en: 'Valid for December 24 orders only',
    },
    detailNote: {
      es: 'Precio regular $170 · 15% de descuento válido en pedidos del 24 de diciembre (Noche Buena).',
      en: 'Regular price $170 · 15% discount valid for December 24 (Christmas Eve) orders.',
    },
    defaultDate: '2026-12-24',
    stripePaymentLink: BRAND_CONFIG.stripeCustomQuoteLink,
  },
  {
    id: 'promo-navidad-4ft',
    slug: 'navidad-tabla-4ft',
    relatedProductId: '04',
    group: 'tabla4ft',
    shortTitle: {
      es: 'TABLA DE 4 PIES',
      en: '4 FT GRAZING BOARD',
    },
    name: {
      es: 'Oferta de Navidad (Todo Diciembre) — Tabla de 4 Pies',
      en: 'Christmas Offer (All December) — 4 ft Grazing Board',
    },
    servings: {
      es: 'EVENTOS Y REUNIONES · TODO DICIEMBRE',
      en: 'EVENTS & GATHERINGS · ALL DECEMBER',
    },
    regularPrice: '$375',
    price: {
      es: '$340',
      en: '$340',
    },
    savingsBadge: {
      es: 'Ahorras $35 · Todo diciembre',
      en: 'Save $35 · All December',
    },
    validityLabel: {
      es: 'Válida todo el mes de diciembre',
      en: 'Valid throughout December',
    },
    detailNote: {
      es: 'Precio regular $375 · Oferta especial de Navidad en $340 válida durante todo el mes de diciembre.',
      en: 'Regular price $375 · Special Christmas offer of $340 valid throughout all of December.',
    },
    stripePaymentLink: BRAND_CONFIG.stripeCustomQuoteLink,
  },
];

export function getChristmasOfferForProductId(
  productId: string
): ChristmasOfferItem | undefined {
  if (!CHRISTMAS_PROMOS_ACTIVE) return undefined;
  return CHRISTMAS_OFFERS.find((offer) => offer.relatedProductId === productId);
}
