import React, { useState } from 'react';
import { CalendarOff } from 'lucide-react';
import { Language, Product } from '../types/catalog';
import { ORDERS_CLOSURE } from '../data/catalog';
import { getChristmasOfferForProductId } from '../data/christmasOffers';
import {
  formatHalfUsdPrice,
  isSafeHttpsUrl,
  startStripeCheckout,
  StripePaymentMode,
} from '../utils/cmsStore';

interface ProductStageItemProps {
  product: Product;
  index: number;
  activeIndex: number;
  lang: Language;
  rotationProgressRef?: React.MutableRefObject<number[]>;
  onOrderProduct: (product: Product) => void;
}

export const ProductStageItem: React.FC<ProductStageItemProps> = ({
  product,
  index,
  activeIndex,
  lang,
  onOrderProduct,
}) => {
  const [checkingOutMode, setCheckingOutMode] =
    useState<StripePaymentMode | null>(null);
  const isActive = index === activeIndex;

  const handleStripeCheckout = async (
    mode: StripePaymentMode,
    e?: React.MouseEvent<HTMLElement>
  ) => {
    if (e) e.preventDefault();
    if (checkingOutMode) return;
    setCheckingOutMode(mode);
    try {
      await startStripeCheckout(product, lang, { paymentMode: mode });
    } finally {
      setCheckingOutMode(null);
    }
  };

  const isRightAlignedInfo = product.layoutAlign === 'right';
  const christmasOffer = getChristmasOfferForProductId(product.id);
  const halfPrice = formatHalfUsdPrice(product.price[lang]);
  const hasDirectCheckout =
    isSafeHttpsUrl(product.stripePaymentLink) &&
    !product.isCustomQuote &&
    Boolean(halfPrice);

  return (
    <article
      data-product-stage={index}
      aria-hidden={!isActive}
      className={`product-stage-${index} absolute inset-0 w-full h-full flex items-center justify-center pt-16 pb-6 sm:pt-20 sm:pb-8 px-5 sm:px-10 lg:px-16 ${
        isActive ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
      }`}
      style={{ opacity: index === 0 ? 1 : 0 }}
    >
      <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center">
        {/* FLOATING 3D PRODUCT SCULPTURE (60–65% visual attention)
            Scroll directly controls the 360° 3D rotation of the video frames */}
        <div
          className={`lg:col-span-7 relative flex flex-col items-center justify-center order-1 ${
            isRightAlignedInfo ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {/* Warm Marfil Studio Key-Light Behind the Floating Sculpture */}
          <div
            aria-hidden="true"
            className={`product-glow-${index} pointer-events-none absolute w-[80%] h-[80%] rounded-full blur-[80px] opacity-85`}
            style={{
              background:
                'radial-gradient(circle, rgba(250, 245, 232, 0.86) 0%, rgba(244, 230, 192, 0.42) 50%, transparent 76%)',
            }}
          />

          {/* Clean Editorial Studio Photograph (Real Board Photo, Not 3D) */}
          <div
            className={`product-visual-${index} relative w-full max-w-[330px] sm:max-w-[460px] lg:max-w-[540px] flex items-center justify-center will-change-transform`}
          >
            <div className="w-full bg-[#FAF6EC] p-2.5 sm:p-3.5 rounded-[5px] border border-[#841F17]/20 shadow-[0_24px_56px_rgba(84,24,16,0.16)]">
              <div className="relative w-full aspect-square overflow-hidden rounded-[3px] bg-[#E7D095]/40">
                <img
                  src={product.realPhotoSrc || product.posterSrc}
                  alt={product.name[lang]}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </div>

          {/* Grounded Studio Floor Shadow */}
          <div
            aria-hidden="true"
            className={`product-shadow-${index} w-[54%] h-6 sm:h-7 -mt-2 sm:-mt-3 rounded-full blur-2xl pointer-events-none will-change-transform`}
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(96, 26, 18, 0.30) 0%, rgba(96, 26, 18, 0.12) 55%, transparent 80%)',
            }}
          />
        </div>

        {/* EDITORIAL TYPOGRAPHY INTEGRATED INTO THE SCENE (NO CARDS / NO BOXES) */}
        <div
          className={`product-info-${index} lg:col-span-5 space-y-3 sm:space-y-4 text-center lg:text-left order-2 pr-4 sm:pr-0 will-change-transform ${
            isRightAlignedInfo
              ? 'lg:order-2 lg:pl-4 lg:pr-14'
              : 'lg:order-1 lg:pr-8'
          }`}
        >
          {/* Warm Artisanal Menu Eyebrow */}
          <div className="flex items-center justify-center lg:justify-start gap-2.5">
            <span aria-hidden="true" className="text-[#841F17]/75 text-xs">
              ✦
            </span>
            <span className="font-serif italic text-base sm:text-lg text-[#841F17]">
              {lang === 'en'
                ? `Selection No. ${product.id} · Handcrafted to Order`
                : `Selección Nº ${product.id} · Hecho a Mano`}
            </span>
          </div>

          {/* Large Elegant Serif Product Heading & Full Name */}
          <div className="space-y-1">
            <h2 className="font-serif font-normal text-3xl sm:text-5xl xl:text-[3.85rem] text-[#841F17] tracking-[-0.02em] leading-[1.0]">
              {product.shortTitle[lang]}
            </h2>
            <p className="font-serif italic text-xl sm:text-2xl text-[#63150F] font-normal">
              {product.name[lang]}
            </p>
          </div>

          {/* Readable Luxury Editorial Description */}
          <p className="text-sm sm:text-base text-[#4A120E]/90 font-normal leading-relaxed max-w-md mx-auto lg:mx-0">
            {product.description[lang]}
          </p>

          {/* Fine-Dining Menu Specification Card (Overflow-safe for any price/format text) */}
          <div className="max-w-md mx-auto lg:mx-0 bg-[#FAF5E8]/65 border border-[#841F17]/20 rounded-[4px] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_6px_20px_rgba(96,26,18,0.05)] space-y-2 text-left overflow-hidden">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase text-[#4A120E] min-w-0">
                {product.dimensions[lang]}
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block flex-1 min-w-[24px] menu-leader mx-1 h-3"
              />
              <span
                data-editable-field={`product-${product.id}-price`}
                className={`font-serif font-semibold text-[#841F17] num text-right ml-auto ${
                  product.price[lang].length > 9
                    ? 'text-sm sm:text-base tracking-[0.06em] uppercase'
                    : 'text-xl sm:text-2xl'
                }`}
              >
                {product.price[lang] === '2 PERSONAS · CONSULTAR'
                  ? 'A COTIZAR'
                  : product.price[lang]}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A120D]/85 border-t border-[#841F17]/12 pt-2">
              <span className="font-serif italic text-sm sm:text-base text-[#63150F]">
                {lang === 'en' ? 'Recommended portion:' : 'Porción sugerida:'}
              </span>
              <span className="font-semibold tracking-[0.12em] uppercase text-[#4A120E] text-right">
                {product.servings[lang]}
              </span>
            </div>

            {/* Curated Artisanal Tasting Notes */}
            {product.details && product.details[lang] && (
              <ul className="hidden sm:flex flex-col gap-1 pt-1.5 border-t border-[#841F17]/12 text-xs text-[#5A120D]/90 font-normal">
                {product.details[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="text-[#841F17] text-[10px] mt-0.5 shrink-0"
                    >
                      ✦
                    </span>
                    <span className="font-serif italic text-sm text-[#4A120E]/90">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* Discreet Seasonal Holiday Offer Cross-Link */}
            {!ORDERS_CLOSURE.isClosed && christmasOffer && (
              <a
                href="#ofertas-navidad"
                tabIndex={isActive ? 0 : -1}
                className="flex items-center justify-between gap-2 pt-2 border-t border-[#841F17]/15 text-[11px] text-[#841F17] hover:text-[#4A100B] transition-colors group"
              >
                <span className="font-semibold tracking-[0.06em]">
                  ✦{' '}
                  {christmasOffer.group === 'nochebuena'
                    ? lang === 'en'
                      ? `Dec 24 Special (15% OFF): ${christmasOffer.price[lang]}`
                      : `Noche Buena (24 Dic · 15% OFF): ${christmasOffer.price[lang]}`
                    : lang === 'en'
                    ? `December Christmas Offer: ${christmasOffer.price[lang]}`
                    : `Oferta de Navidad (todo Dic): ${christmasOffer.price[lang]}`}
                </span>
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase underline underline-offset-2 shrink-0">
                  {lang === 'en' ? 'See offer →' : 'Ver oferta →'}
                </span>
              </a>
            )}
          </div>

          {/* Ordering CTA: Disabled Closure Notice OR Direct Stripe Options */}
          <div className="pt-1 max-w-md mx-auto lg:mx-0 space-y-2">
            {ORDERS_CLOSURE.isClosed ? (
              <div className="rounded-[3px] border border-[#841F17]/30 bg-[#4A100B]/95 text-[#FAF5E8] px-4 py-3.5 text-center space-y-1 shadow-sm">
                <p className="inline-flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#E7D095]">
                  <CalendarOff className="w-3.5 h-3.5 shrink-0" />
                  <span>{ORDERS_CLOSURE.shortBadge[lang]}</span>
                </p>
                <p className="text-xs text-[#FAF5E8]/90 leading-snug">
                  {lang === 'en'
                    ? 'Closed through December 31 & until further notice. Online payments are currently paused.'
                    : 'Cerrados hasta el 31 de diciembre y hasta nuevo aviso. Pagos en línea pausados.'}
                </p>
              </div>
            ) : hasDirectCheckout ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={product.stripePaymentLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleStripeCheckout('full', e)}
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex items-center justify-center px-4 py-3.5 rounded-[3px] bg-[#841F17] hover:bg-[#63150F] text-[#FAF5E8] text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 shadow-sm text-center"
                  >
                    {checkingOutMode === 'full'
                      ? lang === 'en'
                        ? 'OPENING STRIPE...'
                        : 'ABRIENDO STRIPE...'
                      : lang === 'en'
                      ? `PAY IN FULL · ${product.price[lang]}`
                      : `PAGAR COMPLETO · ${product.price[lang]}`}
                  </a>

                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => handleStripeCheckout('deposit50', e)}
                    className="inline-flex items-center justify-center px-4 py-3.5 rounded-[3px] border border-[#841F17] bg-[#FAF5E8]/85 hover:bg-[#841F17] text-[#841F17] hover:text-[#FAF5E8] text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 shadow-sm text-center"
                  >
                    {checkingOutMode === 'deposit50'
                      ? lang === 'en'
                        ? 'OPENING STRIPE...'
                        : 'ABRIENDO STRIPE...'
                      : lang === 'en'
                      ? `50% DEPOSIT · ${halfPrice}`
                      : `RESERVAR CON 50% · ${halfPrice}`}
                  </button>
                </div>

                <div className="flex items-center justify-center lg:justify-start pt-0.5">
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onOrderProduct(product)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#63150F]/85 hover:text-[#841F17] underline underline-offset-4 transition-colors"
                  >
                    {lang === 'en'
                      ? 'Custom questions or WhatsApp Concierge →'
                      : '¿Personalizar o consultar por WhatsApp? →'}
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                tabIndex={isActive ? 0 : -1}
                onClick={() => onOrderProduct(product)}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 sm:py-4 rounded-[3px] bg-[#841F17] hover:bg-[#63150F] text-[#FAF5E8] text-xs font-semibold tracking-[0.24em] uppercase transition-all duration-300 shadow-sm"
              >
                {product.ctaLabel[lang]}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
