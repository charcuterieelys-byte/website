import React, { useState, useEffect } from 'react';
import { Sparkles, Eye, X, Calendar, MessageCircle } from 'lucide-react';
import { Language } from '../types/catalog';
import {
  CHRISTMAS_FLYERS,
  CHRISTMAS_OFFERS,
  ChristmasOfferItem,
} from '../data/christmasOffers';
import {
  formatHalfUsdPrice,
  startStripeCheckout,
  StripePaymentMode,
} from '../utils/cmsStore';

interface ChristmasOffersSectionProps {
  lang: Language;
  onSelectOffer: (offerId: string) => void;
}

interface LightboxFlyer {
  src: string;
  alt: string;
  title: string;
  ctaOfferId: string;
}

export const ChristmasOffersSection: React.FC<ChristmasOffersSectionProps> = ({
  lang,
  onSelectOffer,
}) => {
  const [checkingOutKey, setCheckingOutKey] = useState<string | null>(null);
  const [lightboxFlyer, setLightboxFlyer] = useState<LightboxFlyer | null>(
    null
  );

  const mediumOffer = CHRISTMAS_OFFERS.find(
    (o) => o.id === 'promo-navidad-16'
  )!;
  const largeOffer = CHRISTMAS_OFFERS.find((o) => o.id === 'promo-navidad-18')!;
  const tabla4ftOffer = CHRISTMAS_OFFERS.find(
    (o) => o.id === 'promo-navidad-4ft'
  )!;

  useEffect(() => {
    if (!lightboxFlyer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxFlyer(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxFlyer]);

  const handleOfferCheckout = async (
    offer: ChristmasOfferItem,
    mode: StripePaymentMode
  ) => {
    const key = `${offer.id}:${mode}`;
    if (checkingOutKey) return;
    setCheckingOutKey(key);
    try {
      await startStripeCheckout(offer, lang, { paymentMode: mode });
    } finally {
      setCheckingOutKey(null);
    }
  };

  const nocheBuenaOffers = [mediumOffer, largeOffer];
  const tabla4ftHalf = formatHalfUsdPrice(tabla4ftOffer.price[lang]) || '$170';

  return (
    <section
      id="ofertas-navidad"
      aria-labelledby="christmas-offers-heading"
      className="relative z-10 py-16 sm:py-24 px-5 sm:px-10 lg:px-16 scroll-mt-20 border-y border-[#841F17]/20 bg-gradient-to-b from-[#DFC586]/35 via-[#E7D095]/20 to-[#DFC586]/35"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Editorial Chapter Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3.5 mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-[2px] bg-[#4A100B] text-[#E7D095] border border-[#E7D095]/30 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.26em] uppercase whitespace-nowrap">
              {lang === 'en'
                ? 'HOLIDAY SEASON · LOUISVILLE, KY'
                : 'TEMPORADA NAVIDEÑA · LOUISVILLE, KY'}
            </span>
          </div>

          <h2
            id="christmas-offers-heading"
            className="font-serif font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-[#841F17] leading-[1.03] tracking-[-0.02em]"
          >
            {lang === 'en' ? 'Christmas Offers' : 'Ofertas de Navidad'}
          </h2>

          <p className="text-sm sm:text-base text-[#4A120E]/90 leading-relaxed max-w-2xl mx-auto">
            {lang === 'en'
              ? 'Celebrate December around the table with two seasonal offers: 15% off Christmas Eve orders (December 24) on our 16" and 18" boards, plus our 4 ft Grazing Board at a special holiday price all month long.'
              : 'Celebra diciembre alrededor de la mesa con dos promociones exclusivas: 15% de descuento en pedidos de Noche Buena (24 de diciembre) en nuestras charolas de 16” y 18”, y nuestra Tabla de 4 Pies a precio especial durante todo el mes.'}
          </p>
        </div>

        {/* Two Harmonized Holiday Offer Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* ===============================================================
              CARD 1 — OFERTA ESPECIAL NOCHE BUENA (24 DE DICIEMBRE · 15% OFF)
          =============================================================== */}
          <article className="rounded-[5px] border border-[#841F17]/30 bg-[#FAF6EC] p-2 sm:p-2.5 shadow-[0_22px_54px_rgba(74,16,11,0.14)] flex flex-col">
            <div className="rounded-[3px] border border-[#841F17]/20 overflow-hidden flex flex-col flex-1 bg-[#FAF6EC]">
              {/* Exhibition Flyer Stage (dedicated header strip + unobstructed flyer) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  setLightboxFlyer({
                    src: CHRISTMAS_FLYERS.nocheBuena.src,
                    alt: CHRISTMAS_FLYERS.nocheBuena.alt[lang],
                    title:
                      lang === 'en'
                        ? 'Christmas Eve Special — 15% Off (Dec 24)'
                        : 'Oferta Especial Noche Buena — 15% de Descuento (24 Dic)',
                    ctaOfferId: mediumOffer.id,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxFlyer({
                      src: CHRISTMAS_FLYERS.nocheBuena.src,
                      alt: CHRISTMAS_FLYERS.nocheBuena.alt[lang],
                      title:
                        lang === 'en'
                          ? 'Christmas Eve Special — 15% Off (Dec 24)'
                          : 'Oferta Especial Noche Buena — 15% de Descuento (24 Dic)',
                      ctaOfferId: mediumOffer.id,
                    });
                  }
                }}
                aria-label={
                  lang === 'en'
                    ? 'Open full Christmas Eve offer flyer'
                    : 'Ver afiche completo de Oferta Especial Noche Buena'
                }
                className="group flex flex-col bg-gradient-to-b from-[#3E0D09] to-[#2B0805] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#841F17]"
              >
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#260604] border-b border-[#E7D095]/20">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#E7D095]">
                    <Calendar className="w-3 h-3 shrink-0" />
                    {lang === 'en' ? '15% OFF · DEC 24' : '15% OFF · 24 DIC'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#FAF6EC] group-hover:bg-[#E7D095] text-[#4A100B] text-[10px] font-bold tracking-[0.14em] uppercase transition-colors shadow-sm">
                    <Eye className="w-3 h-3" />
                    {lang === 'en' ? 'View Flyer' : 'Ver Afiche'}
                  </span>
                </div>

                <div className="h-[280px] sm:h-[340px] xl:h-[375px] p-3.5 sm:p-4 flex items-center justify-center">
                  <img
                    src={CHRISTMAS_FLYERS.nocheBuena.src}
                    alt={CHRISTMAS_FLYERS.nocheBuena.alt[lang]}
                    loading="eager"
                    className="max-h-full max-w-full w-auto h-auto object-contain rounded-[2px] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>

              {/* Editorial Card Body */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] uppercase text-[#841F17]">
                      {lang === 'en'
                        ? '✦ CHRISTMAS EVE ORDERS ONLY · DEC 24'
                        : '✦ PEDIDOS DEL 24 DE DICIEMBRE · NOCHE BUENA'}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-[2.15rem] text-[#841F17] leading-[1.08]">
                      {lang === 'en'
                        ? '15% Off Christmas Eve'
                        : 'Oferta Especial Noche Buena'}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A120E]/90 leading-relaxed">
                    {lang === 'en'
                      ? 'Enjoy 15% off all orders scheduled for December 24 on our signature 16" Medium and 18" Large handcrafted charcuterie boards.'
                      : 'Disfruta un 15% de descuento en todos nuestros pedidos del 24 de diciembre en nuestras charolas artesanales Medium (16”) y Large (18”).'}
                  </p>

                  {/* Two Board Offer Rows */}
                  <div className="space-y-3 pt-1">
                    {nocheBuenaOffers.map((offer) => {
                      const halfPrice =
                        formatHalfUsdPrice(offer.price[lang]) || '';
                      const isPayingFull =
                        checkingOutKey === `${offer.id}:full`;
                      const isPayingHalf =
                        checkingOutKey === `${offer.id}:deposit50`;

                      return (
                        <div
                          key={offer.id}
                          className="p-4 rounded-[3px] bg-[#E7D095]/30 border border-[#841F17]/20 space-y-3"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div>
                              <p className="font-serif text-xl sm:text-2xl text-[#841F17] leading-tight">
                                {offer.shortTitle[lang]}
                              </p>
                              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5A120D]/80">
                                {offer.servings[lang]}
                              </p>
                            </div>

                            <div className="text-right">
                              <div className="flex items-baseline justify-end gap-2">
                                <span className="text-xs sm:text-sm text-[#5A120D]/60 line-through num">
                                  {offer.regularPrice}
                                </span>
                                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#841F17] num leading-none">
                                  {offer.price[lang]}
                                </span>
                              </div>
                              <span className="inline-block mt-1 px-2 py-0.5 rounded-[2px] bg-[#841F17]/15 text-[10px] font-bold tracking-[0.12em] uppercase text-[#841F17]">
                                {offer.savingsBadge[lang]}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => handleOfferCheckout(offer, 'full')}
                              className="sm:col-span-5 py-2.5 px-3 rounded-[3px] bg-[#841F17] hover:bg-[#63150F] text-[#FAF5E8] text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors shadow-sm"
                            >
                              {isPayingFull
                                ? lang === 'en'
                                  ? 'OPENING...'
                                  : 'ABRIENDO...'
                                : lang === 'en'
                                ? `PAY ${offer.price[lang]}`
                                : `PAGAR ${offer.price[lang]}`}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleOfferCheckout(offer, 'deposit50')
                              }
                              className="sm:col-span-5 py-2.5 px-3 rounded-[3px] border border-[#841F17] bg-[#FAF6EC] hover:bg-[#841F17] text-[#841F17] hover:text-[#FAF5E8] text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors"
                            >
                              {isPayingHalf
                                ? lang === 'en'
                                  ? 'OPENING...'
                                  : 'ABRIENDO...'
                                : lang === 'en'
                                ? `50% · ${halfPrice}`
                                : `50% · ${halfPrice}`}
                            </button>

                            <button
                              type="button"
                              onClick={() => onSelectOffer(offer.id)}
                              title={
                                lang === 'en'
                                  ? 'Reserve via WhatsApp / Concierge'
                                  : 'Reservar por WhatsApp'
                              }
                              aria-label={
                                lang === 'en'
                                  ? `Reserve ${offer.shortTitle.en} via WhatsApp`
                                  : `Reservar ${offer.shortTitle.es} por WhatsApp`
                              }
                              className="sm:col-span-2 py-2.5 px-3 rounded-[3px] border border-[#841F17]/35 bg-[#FAF6EC]/70 hover:bg-[#4A100B] text-[#841F17] hover:text-[#FAF5E8] flex items-center justify-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                              <span className="sm:hidden">WhatsApp</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="text-[11px] text-[#5A120D]/75 border-t border-[#841F17]/15 pt-4">
                  {lang === 'en'
                    ? 'Applies exclusively to orders for December 24 · Pick-up in Louisville, KY (delivery available by private request).'
                    : 'Aplica exclusivamente en pedidos del 24 de diciembre · Pick-up en Louisville, KY (delivery disponible al privado).'}
                </p>
              </div>
            </div>
          </article>

          {/* ===============================================================
              CARD 2 — OFERTA ESPECIAL DE NAVIDAD · TABLA DE 4 PIES (TODO DICIEMBRE)
          =============================================================== */}
          <article className="rounded-[5px] border border-[#841F17]/30 bg-[#FAF6EC] p-2 sm:p-2.5 shadow-[0_22px_54px_rgba(74,16,11,0.14)] flex flex-col">
            <div className="rounded-[3px] border border-[#841F17]/20 overflow-hidden flex flex-col flex-1 bg-[#FAF6EC]">
              {/* Exhibition Flyer Stage (dedicated header strip + unobstructed flyer) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  setLightboxFlyer({
                    src: CHRISTMAS_FLYERS.tabla4Pies.src,
                    alt: CHRISTMAS_FLYERS.tabla4Pies.alt[lang],
                    title:
                      lang === 'en'
                        ? '4 ft Grazing Board — Holiday Special ($340 All December)'
                        : 'Tabla de 4 Pies — Oferta Especial de Navidad ($340 Todo Diciembre)',
                    ctaOfferId: tabla4ftOffer.id,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxFlyer({
                      src: CHRISTMAS_FLYERS.tabla4Pies.src,
                      alt: CHRISTMAS_FLYERS.tabla4Pies.alt[lang],
                      title:
                        lang === 'en'
                          ? '4 ft Grazing Board — Holiday Special ($340 All December)'
                          : 'Tabla de 4 Pies — Oferta Especial de Navidad ($340 Todo Diciembre)',
                      ctaOfferId: tabla4ftOffer.id,
                    });
                  }
                }}
                aria-label={
                  lang === 'en'
                    ? 'Open full 4 ft Grazing Board Christmas flyer'
                    : 'Ver afiche completo de Tabla de 4 Pies en oferta de Navidad'
                }
                className="group flex flex-col bg-gradient-to-b from-[#3E0D09] to-[#2B0805] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#841F17]"
              >
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#260604] border-b border-[#E7D095]/20">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#E7D095]">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    {lang === 'en'
                      ? 'ALL DECEMBER · SAVE $35'
                      : 'TODO DICIEMBRE · AHORRA $35'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#FAF6EC] group-hover:bg-[#E7D095] text-[#4A100B] text-[10px] font-bold tracking-[0.14em] uppercase transition-colors shadow-sm">
                    <Eye className="w-3 h-3" />
                    {lang === 'en' ? 'View Flyer' : 'Ver Afiche'}
                  </span>
                </div>

                <div className="h-[280px] sm:h-[340px] xl:h-[375px] p-3.5 sm:p-4 flex items-center justify-center">
                  <img
                    src={CHRISTMAS_FLYERS.tabla4Pies.src}
                    alt={CHRISTMAS_FLYERS.tabla4Pies.alt[lang]}
                    loading="eager"
                    className="max-h-full max-w-full w-auto h-auto object-contain rounded-[2px] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>

              {/* Editorial Card Body */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] uppercase text-[#841F17]">
                      {lang === 'en'
                        ? '✦ VALID THROUGHOUT DECEMBER · SPECIAL PRICE'
                        : '✦ VÁLIDA PARA TODO EL MES DE DICIEMBRE'}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-[2.15rem] text-[#841F17] leading-[1.08]">
                      {lang === 'en'
                        ? '4 ft Grazing Board · Holiday Special'
                        : 'Tabla de 4 Pies · Oferta de Navidad'}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A120E]/90 leading-relaxed">
                    {lang === 'en'
                      ? 'An impressive 4-foot gourmet experience crafted for your holiday celebrations, family gatherings, and special events — available at $340 throughout all of December.'
                      : 'Una experiencia gourmet ideal para tus celebraciones, reuniones familiares y eventos especiales — disponible en $340 durante todo el mes de diciembre.'}
                  </p>

                  {/* Highlighted Price & Tasting Details Box */}
                  <div className="p-4 sm:p-5 rounded-[3px] bg-[#E7D095]/30 border border-[#841F17]/20 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#5A120D]/75">
                          {lang === 'en' ? 'REGULAR PRICE' : 'PRECIO REGULAR'}
                        </p>
                        <p className="font-serif text-2xl text-[#5A120D]/60 line-through num">
                          {tabla4ftOffer.regularPrice}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#841F17]">
                          {lang === 'en'
                            ? 'CHRISTMAS SPECIAL'
                            : 'OFERTA ESPECIAL DE NAVIDAD'}
                        </p>
                        <div className="flex items-baseline justify-end gap-2.5">
                          <span className="px-2 py-0.5 rounded-[2px] bg-[#841F17] text-[#FAF5E8] text-[10px] font-bold tracking-[0.14em] uppercase">
                            {lang === 'en' ? 'SAVE $35' : 'AHORRA $35'}
                          </span>
                          <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#841F17] num leading-none">
                            {tabla4ftOffer.price[lang]}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-1.5 pt-3 border-t border-[#841F17]/15 text-xs sm:text-sm text-[#4A120E]/90">
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-[#841F17] text-[10px] mt-1 shrink-0"
                        >
                          ✦
                        </span>
                        <span className="font-serif italic text-base">
                          {lang === 'en'
                            ? 'Premium selection of artisan cheeses & handcrafted cured meats'
                            : 'Selección premium de quesos y embutidos artesanales'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-[#841F17] text-[10px] mt-1 shrink-0"
                        >
                          ✦
                        </span>
                        <span className="font-serif italic text-base">
                          {lang === 'en'
                            ? 'Fresh seasonal fruits, caprese, olives, honey, preserves & crisp crackers'
                            : 'Frutas frescas, caprese, aceitunas, miel, mermeladas y acompañamientos'}
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Checkout & Concierge CTAs */}
                  <div className="space-y-2.5 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleOfferCheckout(tabla4ftOffer, 'full')
                        }
                        className="py-3.5 px-4 rounded-[3px] bg-[#841F17] hover:bg-[#63150F] text-[#FAF5E8] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors shadow-sm"
                      >
                        {checkingOutKey === `${tabla4ftOffer.id}:full`
                          ? lang === 'en'
                            ? 'OPENING STRIPE...'
                            : 'ABRIENDO STRIPE...'
                          : lang === 'en'
                          ? `PAY IN FULL · ${tabla4ftOffer.price[lang]}`
                          : `PAGAR COMPLETO · ${tabla4ftOffer.price[lang]}`}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleOfferCheckout(tabla4ftOffer, 'deposit50')
                        }
                        className="py-3.5 px-4 rounded-[3px] border border-[#841F17] bg-[#FAF6EC] hover:bg-[#841F17] text-[#841F17] hover:text-[#FAF5E8] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors"
                      >
                        {checkingOutKey === `${tabla4ftOffer.id}:deposit50`
                          ? lang === 'en'
                            ? 'OPENING STRIPE...'
                            : 'ABRIENDO STRIPE...'
                          : lang === 'en'
                          ? `50% DEPOSIT · ${tabla4ftHalf}`
                          : `RESERVAR CON 50% · ${tabla4ftHalf}`}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectOffer(tabla4ftOffer.id)}
                      className="w-full py-2.5 px-4 rounded-[3px] border border-[#841F17]/30 hover:border-[#841F17] bg-[#FAF6EC]/70 hover:bg-[#4A100B] text-[#63150F] hover:text-[#FAF5E8] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      {lang === 'en'
                        ? 'RESERVE DATE VIA WHATSAPP CONCIERGE'
                        : 'RESERVAR TU FECHA POR WHATSAPP'}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-[#5A120D]/75 border-t border-[#841F17]/15 pt-4">
                  {lang === 'en'
                    ? 'Special holiday pricing ($340) valid all December · Limited dates available.'
                    : 'Precio especial de $340 válido durante todo diciembre · Cupos limitados por fecha.'}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Full Flyer Lightbox Modal (opens ONLY on deliberate user click) */}
      {lightboxFlyer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxFlyer.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#210503]/85 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setLightboxFlyer(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF6EC] border border-[#841F17]/40 rounded-[4px] p-3 sm:p-4 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-1">
              <p className="font-serif italic text-base sm:text-lg text-[#841F17]">
                {lightboxFlyer.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxFlyer(null)}
                aria-label={lang === 'en' ? 'Close flyer' : 'Cerrar afiche'}
                className="w-9 h-9 rounded-full bg-[#841F17]/10 hover:bg-[#841F17] text-[#841F17] hover:text-[#FAF5E8] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#2B0805] rounded-[3px] p-2 sm:p-3 flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={lightboxFlyer.src}
                alt={lightboxFlyer.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-[2px]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 px-1">
              <span className="text-xs text-[#5A120D]/80">
                {lang === 'en'
                  ? 'Handcrafted fresh in Louisville, KY'
                  : 'Elaborado fresco en Louisville, KY'}
              </span>
              <button
                type="button"
                onClick={() => {
                  const targetId = lightboxFlyer.ctaOfferId;
                  setLightboxFlyer(null);
                  onSelectOffer(targetId);
                }}
                className="px-5 py-2.5 rounded-[3px] bg-[#841F17] hover:bg-[#63150F] text-[#FAF5E8] text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors"
              >
                {lang === 'en' ? 'RESERVE THIS OFFER' : 'RESERVAR ESTA OFERTA'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
