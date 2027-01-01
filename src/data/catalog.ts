import { Product, OccasionItem, Language, GalleryItem, BrandConfigData } from '../types/catalog';

/**
 * ============================================================================
 * ELYS CHARCUTERIE — EDITABLE BRAND & PRODUCT CONFIGURATION
 * ============================================================================
 * IMPORTANT:
 * Do not invent prices, serving quantities, or details that have not been
 * confirmed. All fields marked [EDITABLE FIELD] below can be updated directly
 * once final pricing and serving specifications are confirmed.
 */

export const ORDERS_CLOSURE = {
  isClosed: false,
  closedThrough: {
    es: '31 de diciembre',
    en: 'December 31',
  },
  shortBadge: {
    es: 'PEDIDOS CERRADOS',
    en: 'ORDERS CLOSED',
  },
  ribbonTitle: {
    es: 'PEDIDOS CERRADOS TEMPORALMENTE',
    en: 'ORDERS TEMPORARILY CLOSED',
  },
  ribbonDetail: {
    es: 'Cerrados hasta el 31 de diciembre y hasta nuevo aviso · Pagos en línea pausados',
    en: 'Closed through December 31 & until further notice · Online payments paused',
  },
  ribbonCompact: {
    es: 'Hasta el 31 Dic · Hasta nuevo aviso',
    en: 'Through Dec 31 · Until further notice',
  },
  sectionTitle: {
    es: 'Pedidos cerrados hasta el 31 de diciembre',
    en: 'Orders closed through December 31',
  },
  sectionBody: {
    es: 'Gracias de corazón por acompañarnos esta temporada. En este momento nuestra agenda de pedidos y pagos en línea se encuentra cerrada hasta el 31 de diciembre y hasta nuevo aviso.',
    en: 'Thank you sincerely for celebrating with us this season. Our order calendar and online payments are currently closed through December 31 and until further notice.',
  },
  sectionNote: {
    es: 'Puedes seguir explorando nuestra colección y guía de maridajes. Avisaremos por aquí y en nuestras redes en cuanto reabramos pedidos.',
    en: 'You are welcome to keep exploring our collection and pairing guide. We will announce right here and on social media as soon as orders reopen.',
  },
} as const;

export const BRAND_CONFIG: BrandConfigData = {
  businessName: "Ely’s Charcuterie",
  founderName: 'Elianne Lafuente',
  city: 'Louisville, Kentucky',
  // Official WhatsApp number (+1 502-240-8862) & Instagram handle
  whatsappNumber: '15022408862',
  whatsappDisplay: '+1 (502) 240-8862',
  instagramHandle: '@elyscharcuterie',
  instagramUrl: 'https://instagram.com/',
  email: 'elyscharcuteria@gmail.com',
  senderEmail: 'orders@elyscharcuterie.com',
  // Official Stripe Custom Quote Link
  stripeCustomQuoteLink: 'https://buy.stripe.com/7sY4gsfiD5ydbfgcK648005',
  // Official Brand Sheet Logo SVGs (Cream-Gold #E7D095 & Burgundy Red #841F17)
  logoHorizontal: './brand/logo-horizontal-crema.svg',
  logoVertical: './brand/logo-vertical-crema.svg',
  logoIsotipo: './brand/isotipo-rosa-burgundy.svg',
};

export const HERO_CONTENT: Record<
  Language,
  {
    eyebrow: string;
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
  }
> = {
  en: {
    eyebrow: 'CURATED CULINARY ATELIER · LOUISVILLE, KY',
    headline: 'An experience worth sharing.',
    supportingText:
      'Beautifully curated charcuterie for moments that deserve something special.',
    primaryCta: 'EXPLORE THE COLLECTION',
    secondaryCta: 'CREATE YOUR EXPERIENCE',
    scrollHint: 'SCROLL TO ENTER THE STUDIO',
  },
  es: {
    eyebrow: 'ATELIER DE CHARCUTERÍA · LOUISVILLE, KY',
    headline: 'Una experiencia para compartir.',
    supportingText:
      'Charcutería cuidadosamente curada para momentos que merecen algo especial.',
    primaryCta: 'EXPLORAR LA COLECCIÓN',
    secondaryCta: 'CREA TU EXPERIENCIA',
    scrollHint: 'DESLIZA PARA ENTRAR AL ESTUDIO',
  },
};

/**
 * ============================================================================
 * THE 01–07 PRODUCT COLLECTION (EXACT REQUIRED ORDER)
 * ============================================================================
 * Each product maps directly to its original supplied product video and photo.
 * Fields marked with [EDITABLE] are placeholders awaiting final confirmation.
 */
export const PRODUCTS: Product[] = [
  {
    id: '01',
    slug: 'small-charcuterie-board',
    indexLabel: {
      en: '01 / THE COLLECTION',
      es: '01 / LA COLECCIÓN',
    },
    shortTitle: {
      en: 'SMALL · 12"',
      es: 'SMALL · 12"',
    },
    name: {
      en: 'Small Charcuterie Board',
      es: 'Tabla de Charcutería Small',
    },
    description: {
      en: 'An intimate round arrangement of carefully selected cheeses, Italian cured meats, seasonal berries, grapes, artisan crackers, honey and preserve.',
      es: 'Una composición íntima y limpia con quesos selectos, embutidos italianos, frutos rojos, uvas, galletas artesanales, miel y mermelada.',
    },
    dimensions: {
      en: '12 INCHES',
      es: '12 PULGADAS',
    },
    servings: {
      en: 'SERVES 4–6',
      es: '4–6 PERSONAS',
    },
    price: {
      en: '$85',
      es: '$85',
    },
    details: {
      en: [
        'Curated cured meats, artisan cheeses & dark chocolate accents',
        'Fresh berries, red grapes, crisp crackers, honey & jam',
      ],
      es: [
        'Embutidos artesanales, quesos selectos y toques de chocolate',
        'Frutos rojos frescos, uvas, galletas crujientes, miel y mermelada',
      ],
    },
    videoSrc: './videos/products/01-small-board.webm?v=bluekey1',
    videoFallbackMp4: './videos/products/01-small-board.mp4?v=bluekey1',
    posterSrc: './images/real/01-small-board.jpg',
    realPhotoSrc: './images/real/01-small-board.jpg',
    category: 'boards',
    orderUrl: '#contact',
    stripePaymentLink: 'https://buy.stripe.com/dRm6oAgmH3q5dnoh0m48000',
    ctaLabel: {
      en: 'ORDER THIS BOARD',
      es: 'ORDENAR ESTA TABLA',
    },
    layoutAlign: 'left',
    visualScale: 1,
  },
  {
    id: '02',
    slug: 'medium-charcuterie-board',
    indexLabel: {
      en: '02 / THE COLLECTION',
      es: '02 / LA COLECCIÓN',
    },
    shortTitle: {
      en: 'MEDIUM · 16"',
      es: 'MEDIUM · 16"',
    },
    name: {
      en: 'Medium Charcuterie Board',
      es: 'Tabla de Charcutería Medium',
    },
    description: {
      en: 'A generous circular presentation designed for effortless gathering, featuring sculpted salami rose, prosciutto centerpiece, fine cheeses, olives, chocolates and fresh fruit.',
      es: 'Una presentación circular generosa pensada para compartir, con rosa de salami esculpida a mano, prosciutto, quesos finos, aceitunas, bombones y fruta fresca.',
    },
    dimensions: {
      en: '16 INCHES',
      es: '16 PULGADAS',
    },
    servings: {
      en: 'SERVES 8–10',
      es: '8–10 PERSONAS',
    },
    price: {
      en: '$140',
      es: '$140',
    },
    details: {
      en: [
        '16-inch circular presentation for 8–10 guests',
        'Salami rose, prosciutto, aged cheeses, olives, nuts, honey & jam',
      ],
      es: [
        'Presentación circular de 16 pulgadas para 8–10 personas',
        'Rosa de salami, prosciutto, quesos selectos, aceitunas, nueces, miel y mermelada',
      ],
    },
    videoSrc: './videos/products/02-medium-board.webm?v=bluekey1',
    videoFallbackMp4: './videos/products/02-medium-board.mp4?v=bluekey1',
    posterSrc: './images/real/02-medium-board.jpg',
    realPhotoSrc: './images/real/02-medium-board.jpg',
    category: 'boards',
    orderUrl: '#contact',
    stripePaymentLink: 'https://buy.stripe.com/7sY00c9Yjd0FbfgcK648001',
    ctaLabel: {
      en: 'ORDER THIS BOARD',
      es: 'ORDENAR ESTA TABLA',
    },
    layoutAlign: 'right',
    visualScale: 1,
  },
  {
    id: '03',
    slug: 'rectangular-charcuterie-board',
    indexLabel: {
      en: '03 / THE COLLECTION',
      es: '03 / LA COLECCIÓN',
    },
    shortTitle: {
      en: 'LARGE · 18"',
      es: 'LARGE · 18"',
    },
    name: {
      en: 'Large Charcuterie Board (18")',
      es: 'Tabla de Charcutería Large (18")',
    },
    description: {
      en: 'An abundant 18-inch centerpiece composition crafted for 12–15 guests, bringing together signature dual charcuterie roses, cheese rose, artisan cheeses, olives, preserves and fresh fruit.',
      es: 'Una composición abundante de 18 pulgadas pensada para 12–15 personas con doble rosa de salami, rosa de queso, quesos selectos, aceitunas, conservas y fruta fresca.',
    },
    dimensions: {
      en: '18 INCHES',
      es: '18 PULGADAS',
    },
    servings: {
      en: 'SERVES 12–15',
      es: '12–15 PERSONAS',
    },
    price: {
      en: '$170',
      es: '$170',
    },
    details: {
      en: [
        '18-inch abundant presentation for 12–15 guests',
        'Dual salami roses, brie, artisan cheeses, olives, honey, jam & seasonal fruit',
      ],
      es: [
        'Presentación abundante de 18 pulgadas para 12–15 personas',
        'Doble rosa de salami, brie, quesos selectos, aceitunas, miel, mermelada y fruta fresca',
      ],
    },
    videoSrc: './videos/products/03-rectangular-board.webm?v=bluekey1',
    videoFallbackMp4: './videos/products/03-rectangular-board.mp4?v=bluekey1',
    posterSrc: './images/real/03-large-board.jpg',
    realPhotoSrc: './images/real/03-large-board.jpg',
    category: 'boards',
    orderUrl: '#contact',
    stripePaymentLink: 'https://buy.stripe.com/6oU5kwb2n7Gl1EGh0m48002',
    ctaLabel: {
      en: 'ORDER THIS BOARD',
      es: 'ORDENAR ESTA TABLA',
    },
    layoutAlign: 'left',
    visualScale: 1,
  },
  {
    id: '04',
    slug: 'double-basket-presentation',
    indexLabel: {
      en: '04 / THE COLLECTION',
      es: '04 / LA COLECCIÓN',
    },
    shortTitle: {
      en: '4 FT GRAZING BOARD',
      es: 'TABLA DE 4 PIES',
    },
    name: {
      en: 'Signature 4 ft Grazing Table Board',
      es: 'Tabla de 4 Pies',
    },
    description: {
      en: 'An impressive 4-foot statement grazing board overflowing with sculpted salami roses, prosciutto, fine cheeses, fresh caprese, seasonal fruits, olives, honey, preserves and artisan crackers.',
      es: 'Una impactante tabla de 4 pies repleta de rosas de salami, prosciutto, quesos artesanales, ensalada caprese fresca, frutas de estación, aceitunas, miel, mermeladas y galletas.',
    },
    dimensions: {
      en: '4 FT GRAZING BOARD',
      es: 'TABLA DE 4 PIES',
    },
    servings: {
      en: 'EVENTS & GATHERINGS',
      es: 'EVENTOS Y REUNIONES',
    },
    price: {
      en: '$375',
      es: '$375',
    },
    details: {
      en: [
        'Full 4-foot grazing centerpiece crafted fresh for your event',
        'Abundant cured meats, artisan cheeses, fresh fruit, caprese, olives & honey',
      ],
      es: [
        'Montaje completo en tabla de 4 pies elaborado fresco para tu evento',
        'Abundante charcutería, quesos selectos, fruta fresca, caprese, aceitunas y miel',
      ],
    },
    videoSrc: './videos/products/04-double-basket.webm?v=bluekey1',
    videoFallbackMp4: './videos/products/04-double-basket.mp4?v=bluekey1',
    posterSrc: './images/real/04-tabla-4ft.jpg',
    realPhotoSrc: './images/real/04-tabla-4ft.jpg',
    category: 'presentations',
    orderUrl: '#contact',
    stripePaymentLink: 'https://buy.stripe.com/4gMfZa1rN8Kpfvwh0m48003',
    ctaLabel: {
      en: 'ORDER THIS BOARD',
      es: 'ORDENAR ESTA TABLA',
    },
    layoutAlign: 'right',
    visualScale: 1,
  },
];

export const OCCASIONS_DATA: OccasionItem[] = [
  {
    id: 'birthdays',
    index: '01',
    title: { en: 'Birthdays', es: 'Cumpleaños' },
    subtitle: {
      en: 'Centerpiece boards and celebratory grazing tables that bring guests together.',
      es: 'Tablas centrales y mesas abundantes que reúnen a todos tus invitados.',
    },
    imageSrc: './images/real/03-rectangular-board.jpg',
  },
  {
    id: 'weddings',
    index: '02',
    title: { en: 'Weddings', es: 'Bodas' },
    subtitle: {
      en: 'Elevated cocktail-hour displays and intimate bridal suite presentations.',
      es: 'Presentaciones esculturales para recepción, cóctel y momentos nupciales.',
    },
    imageSrc: './images/real/08-grazing-table-event.jpg',
  },
  {
    id: 'corporate',
    index: '03',
    title: { en: 'Corporate Gatherings', es: 'Eventos Corporativos' },
    subtitle: {
      en: 'Individual charcuterie cups and executive boards tailored for effortless hosting.',
      es: 'Vasos individuales y tablas ejecutivas pensadas para recepciones impecables.',
    },
    imageSrc: './images/real/05-charcuterie-cups.jpg',
  },
  {
    id: 'baby-showers',
    index: '04',
    title: { en: 'Baby Showers', es: 'Baby Showers' },
    subtitle: {
      en: 'Warm, tactile two-tier basket presentations and brunch spreads for daytime celebrations.',
      es: 'Cestas de dos niveles y propuestas de brunch para celebraciones llenas de ternura.',
    },
    imageSrc: './images/real/04-tabla-4ft.jpg',
  },
  {
    id: 'anniversaries',
    index: '05',
    title: { en: 'Anniversaries', es: 'Aniversarios' },
    subtitle: {
      en: 'Intimate 12-inch boards and morning brunch trays crafted for two.',
      es: 'Tablas íntimas y bandejas de brunch creadas para celebrar en pareja.',
    },
    imageSrc: './images/real/07-brunch-box.jpg',
  },
  {
    id: 'private-celebrations',
    index: '06',
    title: { en: 'Private Celebrations', es: 'Celebraciones Privadas' },
    subtitle: {
      en: 'Full-scale grazing experiences and 16-inch boards for unforgettable evenings at home.',
      es: 'Mesas completas y tablas de 16 pulgadas para veladas inolvidables en casa.',
    },
    imageSrc: './images/real/02-medium-board.jpg',
  },
  {
    id: 'special-gifts',
    index: '07',
    title: { en: 'Special Gifts', es: 'Regalos Especiales' },
    subtitle: {
      en: 'Artisanal kraft snack boxes and curated trays crafted with a personal touch and ready for pick-up.',
      es: 'Snack boxes y bandejas curadas preparadas con dedicación y listas para recoger como un detalle inolvidable.',
    },
    imageSrc: './images/real/06-snack-box.jpg',
  },
];

export const EXPERIENCE_STORY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    lead: string;
    paragraph1: string;
    paragraph2: string;
    pillars: { label: string; text: string }[];
  }
> = {
  en: {
    eyebrow: 'THE ELYS EXPERIENCE',
    title: 'Crafted by hand, designed to be shared.',
    lead: 'Behind Ely’s Charcuterie is Elianne Lafuente—guided by the belief that the smallest details transform a simple gathering into a lasting memory.',
    paragraph1:
      'Every board, basket and box begins with a deliberate selection of ingredients: aged and creamy cheeses, artisan cured meats folded petal by petal, seasonal fruits at peak ripeness, and accompaniments chosen for balance in texture and color.',
    paragraph2:
      'More than food presentation, each creation is conceived as an invitation to pause, gather around the table, and share something genuinely special.',
    pillars: [
      {
        label: '01 / INGREDIENT CURATION',
        text: 'Selected daily for freshness, contrast of flavor, and visual harmony.',
      },
      {
        label: '02 / SCULPTURAL PRESENTATION',
        text: 'Hand-folded charcuterie roses and intentional architectural composition.',
      },
      {
        label: '03 / THE ART OF SHARING',
        text: 'Created in Louisville, Kentucky for intimate moments and grand celebrations alike.',
      },
    ],
  },
  es: {
    eyebrow: 'LA EXPERIENCIA ELYS',
    title: 'Creado a mano, pensado para compartir.',
    lead: 'Detrás de Ely’s Charcuterie está Elianne Lafuente, guiada por la convicción de que los pequeños detalles transforman una reunión en un recuerdo inolvidable.',
    paragraph1:
      'Cada tabla, cesta y caja comienza con una selección cuidadosa de ingredientes: quesos cremosos y madurados, embutidos doblados pétalo a pétalo, frutas frescas de estación y acompañamientos elegidos por su equilibrio de sabor y textura.',
    paragraph2:
      'Más que una presentación gastronómica, cada propuesta nace como una invitación a detenerse, reunirse alrededor de la mesa y compartir algo verdaderamente especial.',
    pillars: [
      {
        label: '01 / SELECCIÓN DE INGREDIENTES',
        text: 'Elegidos por su frescura, contraste de sabores y armonía visual.',
      },
      {
        label: '02 / COMPOSICIÓN ESCULTURAL',
        text: 'Rosas de charcutería hechas a mano y cuidado en cada detalle.',
      },
      {
        label: '03 / EL ARTE DE COMPARTIR',
        text: 'Creado en Louisville, Kentucky para momentos íntimos y grandes celebraciones.',
      },
    ],
  },
};

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-01',
    title: {
      es: 'Tabla Large 18"',
      en: 'Large 18" Charcuterie Board',
    },
    subtitle: {
      es: '12–15 personas · Doble rosa de salami, brie, miel Ely’s y frutos rojos',
      en: 'Serves 12–15 · Dual salami roses, brie, Ely’s honey & berries',
    },
    category: 'boards',
    imageSrc: './images/real/03-large-board.jpg',
    featured: true,
  },
  {
    id: 'gal-02',
    title: {
      es: 'Tabla de 4 Pies ($375)',
      en: '4 ft Signature Grazing Board ($375)',
    },
    subtitle: {
      es: 'Montaje completo de 4 pies para celebraciones, eventos y reuniones especiales',
      en: 'Abundant 4-foot grazing display crafted for celebrations & private events',
    },
    category: 'events',
    imageSrc: './images/real/04-tabla-4ft.jpg',
    featured: true,
  },
  {
    id: 'gal-03',
    title: {
      es: 'Tabla Medium 16"',
      en: 'Medium 16" Circular Board',
    },
    subtitle: {
      es: '8–10 personas · Rosa de salami, prosciutto, quesos selectos y bombones',
      en: 'Serves 8–10 · Salami rose, prosciutto, fine cheeses & chocolates',
    },
    category: 'boards',
    imageSrc: './images/real/02-medium-board.jpg',
    featured: true,
  },
  {
    id: 'gal-04',
    title: {
      es: 'Tabla Small 12"',
      en: 'Small 12" Charcuterie Board',
    },
    subtitle: {
      es: '4–6 personas · Embutidos italianos, quesos, uvas, miel y mermelada',
      en: 'Serves 4–6 · Italian cured meats, cheeses, grapes, honey & jam',
    },
    category: 'boards',
    imageSrc: './images/real/01-small-board.jpg',
    featured: true,
  },
  {
    id: 'gal-05',
    title: {
      es: 'Maridaje y Atelier Ely’s',
      en: 'Ely’s Wine & Atelier Pairing',
    },
    subtitle: {
      es: 'Elianne Lafuente curando cada tabla a mano para acompañar tu vino favorito',
      en: 'Elianne Lafuente handcrafting every board to pair with your favorite wine',
    },
    category: 'events',
    imageSrc: './images/real/ely-wine-portrait.jpg',
  },
  {
    id: 'gal-06',
    title: {
      es: 'Detalles Artesanales y Miel',
      en: 'Artisan Honey & Fresh Details',
    },
    subtitle: {
      es: 'Miel natural, higos frescos, frutos rojos y almendras seleccionadas',
      en: 'Natural honey, fresh figs, berries & hand-selected almonds',
    },
    category: 'boards',
    imageSrc: './images/real/atelier-honey-board.jpg',
  },
  {
    id: 'gal-07',
    title: {
      es: 'Toque Final de Miel Dorada',
      en: 'Golden Honey Finishing Touch',
    },
    subtitle: {
      es: 'Contraste dulce y salado que eleva cada bocado de queso y charcutería',
      en: 'Sweet and savory contrast elevating every cheese and charcuterie bite',
    },
    category: 'boards',
    imageSrc: './images/real/atelier-honey-drizzle.jpg',
  },
  {
    id: 'gal-08',
    title: {
      es: 'Desayuno y Brunch Personalizado',
      en: 'Personalized Celebration Brunch Box',
    },
    subtitle: {
      es: 'Croissants recién horneados, jugos naturales, frutas y charcutería fina',
      en: 'Freshly baked croissants, natural juices, fruits & fine charcuterie',
    },
    category: 'boxes',
    imageSrc: './images/real/07-brunch-box.jpg',
  },
  {
    id: 'gal-09',
    title: {
      es: 'Vasos Individuales de Charcutería',
      en: 'Individual Charcuterie Cups',
    },
    subtitle: {
      es: 'Porciones individuales listas para brindar en cócteles y eventos corporativos',
      en: 'Individual portions crafted for cocktail hours & corporate events',
    },
    category: 'cups',
    imageSrc: './images/real/05-charcuterie-cups.jpg',
  },
  {
    id: 'gal-10',
    title: {
      es: 'Ely’s Snack Box (2 Personas)',
      en: 'Ely’s Snack Box (For Two)',
    },
    subtitle: {
      es: 'Caja gourmet con ventana transparente, ideal para regalar o compartir',
      en: 'Windowed gourmet kraft box, ideal for gifting or sharing for two',
    },
    category: 'boxes',
    imageSrc: './images/real/06-snack-box.jpg',
  },
  {
    id: 'gal-11',
    title: {
      es: 'Mesa Grazing para Eventos',
      en: 'Signature Event Grazing Table',
    },
    subtitle: {
      es: 'Montaje escultural completo para bodas, recepciones y eventos privados',
      en: 'Full sculptural grazing display for weddings & private celebrations',
    },
    category: 'events',
    imageSrc: './images/real/08-grazing-table-event.jpg',
  },
  {
    id: 'gal-12',
    title: {
      es: 'Carrito de Charcutería para Eventos',
      en: 'Mobile Charcuterie Cart Experience',
    },
    subtitle: {
      es: 'Servicio móvil de charcutería y maridaje para celebraciones al aire libre',
      en: 'Mobile charcuterie & pairing cart for outdoor receptions',
    },
    category: 'events',
    imageSrc: './images/8_carrito_cocteles_y_charcuteria.jpg',
  },
];

