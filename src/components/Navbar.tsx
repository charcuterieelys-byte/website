import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, CalendarOff } from 'lucide-react';
import { Language } from '../types/catalog';
import { BRAND_CONFIG, ORDERS_CLOSURE } from '../data/catalog';
import { CHRISTMAS_PROMOS_ACTIVE } from '../data/christmasOffers';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenOrderModal: (productName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onOpenOrderModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [showNavLogo, setShowNavLogo] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let introDone = false;
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowNavLogo(introDone || window.scrollY > 60);
    };
    const timer = window.setTimeout(() => {
      introDone = true;
      setShowNavLogo(true);
    }, 2350);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navItems: { href: string; label: string; featured?: boolean }[] = [
    ...(!ORDERS_CLOSURE.isClosed && CHRISTMAS_PROMOS_ACTIVE
      ? [
          {
            href: '#ofertas-navidad',
            label: lang === 'en' ? 'CHRISTMAS OFFERS' : 'OFERTAS DE NAVIDAD',
            featured: true,
          },
        ]
      : []),
    {
      href: '#collection',
      label: lang === 'en' ? 'COLLECTION' : 'COLECCIÓN',
    },
    {
      href: '#pairing-guide',
      label: lang === 'en' ? 'PAIRING' : 'COMBINACIONES',
    },
    {
      href: '#gallery',
      label: lang === 'en' ? 'GALLERY' : 'GALERÍA',
    },
    {
      href: '#occasions',
      label: lang === 'en' ? 'OCCASIONS' : 'OCASIONES',
    },
    {
      href: '#about',
      label: lang === 'en' ? 'ABOUT' : 'HISTORIA',
    },
    {
      href: '#contact',
      label: lang === 'en' ? 'CONTACT' : 'CONTACTO',
    },
  ];

  const showTopRibbon = ORDERS_CLOSURE.isClosed
    ? showNavLogo
    : CHRISTMAS_PROMOS_ACTIVE && showNavLogo && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#E7D095]/90 backdrop-blur-md border-b border-[#841F17]/15'
          : 'bg-transparent'
      }`}
    >
      {/* Top Status Ribbon (Orders Closed Notice or Seasonal Offers) */}
      <div
        className={`w-full bg-[#4A100B] text-[#FAF5E8] border-b border-[#E7D095]/30 transition-all duration-500 overflow-hidden ${
          showTopRibbon
            ? 'max-h-16 opacity-100'
            : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
        }`}
      >
        {ORDERS_CLOSURE.isClosed ? (
          <a
            href="#aviso-pedidos"
            className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 py-2 flex items-center justify-center gap-2 sm:gap-3 text-center group"
          >
            <CalendarOff className="w-3.5 h-3.5 text-[#E7D095] shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-[#E7D095] shrink-0">
              {ORDERS_CLOSURE.shortBadge[lang]}
            </span>
            <span aria-hidden="true" className="text-[#E7D095]/50 hidden sm:inline">
              ·
            </span>
            <span className="hidden md:inline text-[11px] text-[#FAF5E8]/95 tracking-[0.04em]">
              {ORDERS_CLOSURE.ribbonDetail[lang]}
            </span>
            <span className="md:hidden text-[11px] text-[#FAF5E8]/95 whitespace-nowrap">
              {ORDERS_CLOSURE.ribbonCompact[lang]}
            </span>
          </a>
        ) : (
          <a
            href="#ofertas-navidad"
            className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 py-2 flex items-center justify-center gap-2 sm:gap-3 text-center group"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E7D095] shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-[#E7D095] shrink-0">
              {lang === 'en' ? 'CHRISTMAS OFFERS' : 'OFERTAS DE NAVIDAD'}
            </span>
            <span aria-hidden="true" className="text-[#E7D095]/50 hidden sm:inline">
              ·
            </span>
            <span className="hidden md:inline text-[11px] text-[#FAF5E8]/95 tracking-[0.04em]">
              {lang === 'en'
                ? '15% Off Christmas Eve (Dec 24): 16" $119 & 18" $144 · 4 ft Board $340 All December'
                : 'Noche Buena (24 Dic): 15% OFF en 16” ($119) y 18” ($144) · Tabla 4 Pies $340 todo diciembre'}
            </span>
            <span className="md:hidden text-[11px] text-[#FAF5E8]/95 whitespace-nowrap">
              {lang === 'en' ? '15% OFF · $340' : '15% OFF · $340'}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#E7D095] underline underline-offset-4 group-hover:text-white transition-colors shrink-0">
              {lang === 'en' ? 'View →' : 'Ver →'}
            </span>
          </a>
        )}
      </div>

      <div
        className={`max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-3.5 sm:py-5'
        }`}
      >
        {/* Official Elys Brand Sheet Logo on the left — emerges smoothly as the grand Hero logo recedes */}
        <a
          href="#top"
          className={`inline-flex items-center gap-3 focus:outline-none group transition-all duration-500 ${
            showNavLogo
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
          aria-label={BRAND_CONFIG.businessName}
        >
          <img
            src={BRAND_CONFIG.logoVertical}
            alt={BRAND_CONFIG.businessName}
            className="h-12 sm:h-14 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </a>

        {/* Minimal Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-8"
        >
          {navItems.map((item) =>
            item.featured ? (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] bg-[#841F17]/10 hover:bg-[#841F17] border border-[#841F17]/35 text-[10px] xl:text-[11px] font-bold tracking-[0.2em] uppercase text-[#841F17] hover:text-[#FAF5E8] transition-all duration-300 whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                {item.label}
              </a>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="text-[10px] xl:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5A120D]/80 hover:text-[#841F17] transition-colors duration-300 whitespace-nowrap"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Discreet Right Actions: Language Switch + ORDER Button */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={onToggleLang}
            className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#841F17]/75 hover:text-[#841F17] transition-colors px-2 py-1"
            aria-label="Switch language"
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => onOpenOrderModal()}
            className={
              ORDERS_CLOSURE.isClosed
                ? 'inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-2.5 rounded-[3px] text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E7D095] bg-[#4A100B] hover:bg-[#3A0B07] border border-[#E7D095]/40 transition-all duration-300 shadow-sm'
                : 'inline-flex items-center justify-center px-4 sm:px-6 py-2.5 rounded-[3px] text-[11px] font-semibold tracking-[0.24em] uppercase text-[#FAF5E8] bg-[#841F17] hover:bg-[#68160F] border border-[#841F17] transition-all duration-300 shadow-sm'
            }
          >
            {ORDERS_CLOSURE.isClosed ? (
              <>
                <CalendarOff className="w-3.5 h-3.5 shrink-0" />
                <span>{ORDERS_CLOSURE.shortBadge[lang]}</span>
              </>
            ) : lang === 'en' ? (
              'ORDER'
            ) : (
              'ORDENAR'
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#841F17] hover:text-[#5A120D] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Overlay Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#E7D095]/95 backdrop-blur-xl border-b border-[#841F17]/20 px-6 py-8">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={
                  item.featured
                    ? 'inline-flex items-center gap-2 self-start px-3.5 py-2 rounded-[3px] bg-[#4A100B] text-[#E7D095] text-xs font-bold tracking-[0.22em] uppercase shadow-sm'
                    : 'text-xs font-semibold tracking-[0.26em] uppercase text-[#841F17] hover:text-[#5A120D] py-1 transition-colors'
                }
              >
                {item.featured && <Sparkles className="w-3.5 h-3.5 shrink-0" />}
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
