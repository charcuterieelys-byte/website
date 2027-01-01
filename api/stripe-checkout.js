const ORDERS_CLOSED = false;
const CHRISTMAS_PROMOS_ACTIVE = false;
const ORDERS_CLOSED_MESSAGE_ES =
  'Los pedidos y pagos en línea están cerrados hasta el 31 de diciembre y hasta nuevo aviso.';
const ORDERS_CLOSED_MESSAGE_EN =
  'Online orders and payments are closed through December 31 and until further notice.';

const REPO_OWNER = 'charcuterieelys-byte';
const REPO_NAME = 'website';
const CMS_BRANCH = 'cms-data';
const CMS_FILE_PATH = 'cms-state.json';
const MIN_CMS_VERSION = 4;

const DEFAULT_STRIPE_QUOTE_LINK = 'https://buy.stripe.com/7sY4gsfiD5ydbfgcK648005';

const SEASONAL_PROMO_PRODUCTS = [
  {
    id: 'promo-navidad-16',
    slug: 'navidad-medium-16',
    name: {
      es: 'Oferta Noche Buena (24 Dic) — Tabla Medium 16" (15% OFF)',
      en: 'Christmas Eve Offer (Dec 24) — Medium 16" Board (15% OFF)',
    },
    servings: {
      es: '8–10 PERSONAS · PEDIDO 24 DE DICIEMBRE',
      en: 'SERVES 8–10 · DEC 24 ORDER ONLY',
    },
    price: { es: '$119', en: '$119' },
    stripePaymentLink: DEFAULT_STRIPE_QUOTE_LINK,
    isCustomQuote: false,
  },
  {
    id: 'promo-navidad-18',
    slug: 'navidad-large-18',
    name: {
      es: 'Oferta Noche Buena (24 Dic) — Tabla Large 18" (15% OFF)',
      en: 'Christmas Eve Offer (Dec 24) — Large 18" Board (15% OFF)',
    },
    servings: {
      es: '12–15 PERSONAS · PEDIDO 24 DE DICIEMBRE',
      en: 'SERVES 12–15 · DEC 24 ORDER ONLY',
    },
    price: { es: '$144', en: '$144' },
    stripePaymentLink: DEFAULT_STRIPE_QUOTE_LINK,
    isCustomQuote: false,
  },
  {
    id: 'promo-navidad-4ft',
    slug: 'navidad-tabla-4ft',
    name: {
      es: 'Oferta Especial de Navidad — Tabla de 4 Pies (Todo Diciembre)',
      en: 'Christmas Special — 4 ft Grazing Board (All December)',
    },
    servings: {
      es: 'EVENTOS Y REUNIONES · VÁLIDA TODO DICIEMBRE',
      en: 'EVENTS & GATHERINGS · VALID ALL DECEMBER',
    },
    price: { es: '$340', en: '$340' },
    stripePaymentLink: DEFAULT_STRIPE_QUOTE_LINK,
    isCustomQuote: false,
  },
];

const ALLOWED_ORIGINS = new Set([
  'https://www.elyscharcuterie.com',
  'https://elyscharcuterie.com',
  'http://localhost:5173',
  'http://localhost:3000',
]);

function getSafeOrigin(req) {
  const raw = req.headers.origin ? String(req.headers.origin).trim().toLowerCase() : '';
  if (raw && (ALLOWED_ORIGINS.has(raw) || /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(raw))) {
    return raw;
  }
  return 'https://www.elyscharcuterie.com';
}

const DEFAULT_PRODUCTS = [
  {
    id: '01',
    slug: 'small-charcuterie-board',
    name: { es: 'Tabla de Charcutería Pequeña (12")', en: 'Small Charcuterie Board (12")' },
    servings: { es: '4–6 PERSONAS', en: 'SERVES 4–6' },
    price: { es: '$85', en: '$85' },
    stripePaymentLink: 'https://buy.stripe.com/dRm6oAgmH3q5dnoh0m48000',
    isCustomQuote: false,
  },
  {
    id: '02',
    slug: 'medium-charcuterie-board',
    name: { es: 'Tabla de Charcutería Mediana (16")', en: 'Medium Charcuterie Board (16")' },
    servings: { es: '8–10 PERSONAS', en: 'SERVES 8–10' },
    price: { es: '$140', en: '$140' },
    stripePaymentLink: 'https://buy.stripe.com/7sY00c9Yjd0FbfgcK648001',
    isCustomQuote: false,
  },
  {
    id: '03',
    slug: 'rectangular-charcuterie-board',
    name: { es: 'Tabla de Charcutería Grande (18")', en: 'Large Charcuterie Board (18")' },
    servings: { es: '12–15 PERSONAS', en: 'SERVES 12–15' },
    price: { es: '$170', en: '$170' },
    stripePaymentLink: 'https://buy.stripe.com/6oU5kwb2n7Gl1EGh0m48002',
    isCustomQuote: false,
  },
  {
    id: '04',
    slug: 'double-basket-presentation',
    name: {
      es: 'Tabla de 4 Pies',
      en: 'Signature 4 ft Grazing Table Board',
    },
    servings: { es: 'EVENTOS Y REUNIONES', en: 'EVENTS & GATHERINGS' },
    price: { es: '$375', en: '$375' },
    stripePaymentLink: 'https://buy.stripe.com/4gMfZa1rN8Kpfvwh0m48003',
    isCustomQuote: false,
  },
  {
    id: '05',
    slug: 'individual-charcuterie-cups',
    name: { es: 'Vasos Individuales de Charcutería', en: 'Individual Charcuterie Cups' },
    servings: { es: 'EVENTOS Y CELEBRACIONES', en: 'EVENTS & CELEBRATIONS' },
    price: { es: 'A COTIZAR', en: 'CUSTOM QUOTE' },
    stripePaymentLink: DEFAULT_STRIPE_QUOTE_LINK,
    isCustomQuote: true,
  },
  {
    id: '06',
    slug: 'elys-snack-box',
    name: { es: 'Ely’s Snack Box (2 Personas)', en: 'Ely’s Snack Box (2 Guests)' },
    servings: { es: '2 PERSONAS', en: 'SERVES 2' },
    price: { es: 'A COTIZAR', en: 'CUSTOM QUOTE' },
    stripePaymentLink: DEFAULT_STRIPE_QUOTE_LINK,
    isCustomQuote: true,
  },
  {
    id: '07',
    slug: 'celebration-brunch-box',
    name: {
      es: 'Desayunos Personalizados · Brunch Box',
      en: 'Personalized Breakfast & Brunch Box',
    },
    servings: { es: 'A TU MEDIDA', en: 'CUSTOM BREAKFAST' },
    price: { es: 'HASTA $120', en: 'UP TO $120' },
    stripePaymentLink: 'https://buy.stripe.com/3cIbIUb2n2m13MO6lI48004',
    isCustomQuote: false,
  },
  {
    id: '08',
    slug: 'corporate-mini-box',
    name: { es: 'Corporate Mini Box', en: 'Corporate Mini Box' },
    servings: { es: 'CORPORATIVO Y EVENTOS', en: 'CORPORATE & EVENTS' },
    price: { es: 'A COTIZAR', en: 'CUSTOM QUOTE' },
    stripePaymentLink: DEFAULT_STRIPE_QUOTE_LINK,
    isCustomQuote: true,
  },
];

function parseNumericUsd(priceStr) {
  if (!priceStr) return null;
  const str = String(priceStr).trim();
  const dollarMatch = str.match(/\$\s*(\d+(?:\.\d{1,2})?)/);
  if (dollarMatch) {
    const val = Number(dollarMatch[1]);
    return Number.isFinite(val) && val > 0 ? val : null;
  }
  const endMatch = str.match(/(\d+(?:\.\d{1,2})?)\s*(?:USD)?$/i);
  if (endMatch) {
    const val = Number(endMatch[1]);
    return Number.isFinite(val) && val > 0 ? val : null;
  }
  return null;
}

function isSafeStripeUrl(url) {
  return Boolean(url && /^https:\/\/buy\.stripe\.com\//i.test(String(url).trim()));
}

let cachedProducts = null;
let cachedAt = 0;
const CACHE_TTL_MS = 15_000;

async function loadAuthoritativeProducts() {
  if (cachedProducts && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedProducts;
  }
  try {
    const ghToken = process.env.GITHUB_CMS_TOKEN || '';
    if (ghToken) {
      const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${CMS_FILE_PATH}?ref=${CMS_BRANCH}`;
      const res = await fetch(apiUrl, {
        headers: {
          Accept: 'application/vnd.github.v3.raw',
          Authorization: `Bearer ${ghToken}`,
          'User-Agent': 'Elys-Charcuterie-Checkout',
        },
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.products) && (data.version || 1) >= MIN_CMS_VERSION) {
          cachedProducts = data.products;
          cachedAt = Date.now();
          return data.products;
        }
      }
    }

    const rawUrl = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${CMS_BRANCH}/${CMS_FILE_PATH}?t=${Date.now()}`;
    const rawRes = await fetch(rawUrl);
    if (rawRes.ok) {
      const data = await rawRes.json();
      if (Array.isArray(data?.products) && (data.version || 1) >= MIN_CMS_VERSION) {
        cachedProducts = data.products;
        cachedAt = Date.now();
        return data.products;
      }
    }
  } catch {
    // Fallback to default catalog
  }
  return DEFAULT_PRODUCTS;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (ORDERS_CLOSED) {
    return res.status(503).json({
      ok: false,
      closed: true,
      error: ORDERS_CLOSED_MESSAGE_ES,
      errorEn: ORDERS_CLOSED_MESSAGE_EN,
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const {
      productId,
      productSlug,
      lang = 'es',
      paymentMode = 'full',
      customerEmail,
    } = body;

    const promoProduct = CHRISTMAS_PROMOS_ACTIVE
      ? SEASONAL_PROMO_PRODUCTS.find(
          (p) =>
            (productSlug && p.slug === productSlug) ||
            (productId && String(p.id) === String(productId))
        )
      : undefined;

    const products = promoProduct ? [] : await loadAuthoritativeProducts();
    const product =
      promoProduct ||
      products.find(
        (p) =>
          (productSlug && p.slug === productSlug) ||
          (productId && String(p.id) === String(productId))
      );

    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const fallbackLink = isSafeStripeUrl(product.stripePaymentLink)
      ? product.stripePaymentLink
      : DEFAULT_STRIPE_QUOTE_LINK;

    const numericPrice = parseNumericUsd(product.price?.es || product.price?.en);
    const activeStripeKey = process.env.STRIPE_SECRET_KEY || '';

    // If STRIPE_SECRET_KEY is not configured or package is custom quote, return the synced Payment Link
    if (!activeStripeKey || product.isCustomQuote || !numericPrice) {
      return res.status(200).json({
        ok: true,
        url: fallbackLink,
        mode: 'payment_link',
      });
    }

    const isDeposit50 = paymentMode === 'deposit50';
    const fullUnitAmount = Math.round(numericPrice * 100);
    const chargeUnitAmount = isDeposit50 ? Math.round(fullUnitAmount / 2) : fullUnitAmount;
    const remainingUnitAmount = fullUnitAmount - chargeUnitAmount;

    const fullUsdStr = `$${(fullUnitAmount / 100).toFixed(2)} USD`;
    const chargeUsdStr = `$${(chargeUnitAmount / 100).toFixed(2)} USD`;
    const remainingUsdStr = `$${(remainingUnitAmount / 100).toFixed(2)} USD`;

    const originUrl = getSafeOrigin(req);
    const displayName =
      (lang === 'en' ? product.name?.en : product.name?.es) ||
      product.name?.es ||
      "Ely's Charcuterie Selection";
    const displayServings =
      (lang === 'en' ? product.servings?.en : product.servings?.es) ||
      product.servings?.es ||
      '';

    const stripeProductName = isDeposit50
      ? lang === 'en'
        ? `Ely's Charcuterie — 50% Deposit: ${String(displayName).slice(0, 95)}`
        : `Ely's Charcuterie — Reserva 50%: ${String(displayName).slice(0, 95)}`
      : `Ely's Charcuterie — ${String(displayName).slice(0, 120)}`;

    const stripeProductDesc = isDeposit50
      ? lang === 'en'
        ? `50% Reservation Deposit (${chargeUsdStr}) · Total: ${fullUsdStr} · Remaining balance: ${remainingUsdStr} · Pick-Up in Louisville, KY (Delivery by private request)`
        : `Anticipo de Reserva 50% (${chargeUsdStr}) · Total paquete: ${fullUsdStr} · Saldo pendiente: ${remainingUsdStr} · Pick-Up en Louisville, KY (Delivery al privado)`
      : displayServings
      ? `${displayServings} · Pago Completo (100%) · Pick-Up en Louisville, KY (Delivery al privado)`
      : 'Pago Completo (100%) · Pick-Up en Louisville, KY (Delivery al privado)';

    const params = new URLSearchParams({
      mode: 'payment',
      'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][unit_amount]': String(chargeUnitAmount),
      'line_items[0][price_data][product_data][name]': stripeProductName,
      'line_items[0][price_data][product_data][description]': stripeProductDesc,
      'line_items[0][quantity]': '1',
      'line_items[0][adjustable_quantity][enabled]': 'true',
      'line_items[0][adjustable_quantity][minimum]': '1',
      'line_items[0][adjustable_quantity][maximum]': '20',
      'phone_number_collection[enabled]': 'true',
      'custom_fields[0][key]': 'event_date',
      'custom_fields[0][label][type]': 'custom',
      'custom_fields[0][label][custom]': 'Fecha del Pedido / Order Date',
      'custom_fields[0][type]': 'text',
      'custom_fields[0][optional]': 'false',
      'custom_fields[1][key]': 'notes',
      'custom_fields[1][label][type]': 'custom',
      'custom_fields[1][label][custom]': 'Notas o Preferencias / Special Notes',
      'custom_fields[1][type]': 'text',
      'custom_fields[1][optional]': 'true',
      'metadata[payment_mode]': isDeposit50 ? 'deposit50' : 'full',
      'metadata[product_name]': String(displayName).slice(0, 120),
      'metadata[total_package_usd]': fullUsdStr,
      'metadata[remaining_balance_usd]': isDeposit50 ? remainingUsdStr : '$0.00 USD',
      success_url: `${originUrl}/?payment=success`,
      cancel_url: `${originUrl}/#collection`,
    });

    if (customerEmail && typeof customerEmail === 'string' && customerEmail.includes('@')) {
      params.set('customer_email', customerEmail.trim().slice(0, 120));
    }

    const sessionRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${activeStripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const sessionData = await sessionRes.json();
    if (sessionRes.ok && sessionData?.url) {
      return res.status(200).json({
        ok: true,
        url: sessionData.url,
        mode: 'dynamic_session',
      });
    }

    return res.status(200).json({
      ok: true,
      url: fallbackLink,
      mode: 'payment_link',
    });
  } catch {
    return res.status(200).json({
      ok: true,
      url: DEFAULT_STRIPE_QUOTE_LINK,
      mode: 'payment_link',
    });
  }
}
