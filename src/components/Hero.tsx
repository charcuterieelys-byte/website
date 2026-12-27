import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Language } from '../types/catalog';
import { BRAND_CONFIG, HERO_CONTENT, ORDERS_CLOSURE } from '../data/catalog';
import { AnimatedVerticalLogo } from './AnimatedVerticalLogo';

interface HeroProps {
  lang: Language;
  onOpenOrderModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenOrderModal }) => {
  const heroRef = useRef<HTMLElement>(null);
  const logoOvertureRef = useRef<HTMLDivElement>(null);
  const logoLockupWrapRef = useRef<HTMLDivElement>(null);
  const frameBorderRef = useRef<HTMLDivElement>(null);
  const logoMetaRef = useRef<HTMLDivElement>(null);
  const mainStageRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);
  const footerBarRef = useRef<HTMLDivElement>(null);

  const content = HERO_CONTENT[lang];

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // Initial hidden state for Act II (Ely Editorial Hero)
      gsap.set(mainStageRef.current, { autoAlpha: 0 });
      gsap.set(portraitWrapRef.current, { y: 36, scale: 0.94, opacity: 0 });
      gsap.set(shadowRef.current, { scale: 0.7, opacity: 0 });
      gsap.set(textWrapRef.current, { y: 24, opacity: 0 });
      gsap.set(footerBarRef.current, { opacity: 0, y: 10 });

      // =====================================================================
      // AUTOMATIC TWO-ACT OPENING SEQUENCE:
      // 1) Flower logo petals + arched lettering bloom in cleanly (0.0s -> 1.85s)
      // 2) Brief hold, then logo smoothly fades out automatically (2.05s -> 2.65s)
      // 3) Ely's full editorial hero portrait + headline reveal seamlessly (2.40s -> 3.35s)
      // =====================================================================
      const introTl = gsap.timeline();

      const globalWatermark = document.querySelector('.studio-watermark-rose');
      if (globalWatermark) {
        introTl.fromTo(
          globalWatermark,
          { rotation: -20, scale: 0.9, opacity: 0 },
          {
            rotation: 0,
            scale: 1,
            opacity: 0.55,
            duration: 2.2,
            ease: 'sine.out',
          },
          0.05
        );
      }

      introTl
        .fromTo(
          frameBorderRef.current,
          { scale: 0.94, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          0.1
        )
        .fromTo(
          '.fin-petal-path',
          {
            scale: 0.25,
            rotation: -95,
            opacity: 0,
            transformOrigin: '50% 50%',
          },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.04,
            ease: 'back.out(1.45)',
          },
          0.1
        )
        .fromTo(
          '.fin-arch-letter',
          {
            y: 220,
            opacity: 0,
            scale: 0.5,
            transformOrigin: '50% 50%',
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.48,
            stagger: 0.035,
            ease: 'back.out(1.5)',
          },
          0.52
        )
        .fromTo(
          '.fin-elys-letter',
          {
            y: 340,
            opacity: 0,
            scale: 0.65,
            transformOrigin: '50% 50%',
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.52,
            stagger: 0.065,
            ease: 'back.out(1.4)',
          },
          0.62
        )
        .fromTo(
          logoLockupWrapRef.current,
          { scale: 0.97 },
          {
            scale: 1.02,
            duration: 1.15,
            ease: 'sine.out',
          },
          0.7
        )
        .fromTo(
          logoMetaRef.current,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
          },
          0.95
        )
        // Act I exit: Logo smoothly dissolves on its own after the bloom completes
        .to(
          logoOvertureRef.current,
          {
            scale: 1.08,
            y: -22,
            autoAlpha: 0,
            duration: 0.65,
            ease: 'power2.inOut',
            onComplete: () => {
              if (logoOvertureRef.current) {
                logoOvertureRef.current.style.display = 'none';
              }
            },
          },
          2.05
        )
        // Act II entrance: Reveal Ely's Editorial Hero Stage
        .to(
          mainStageRef.current,
          {
            autoAlpha: 1,
            duration: 0.45,
            ease: 'power2.out',
          },
          2.35
        )
        .to(
          portraitWrapRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
          },
          2.38
        )
        .to(
          shadowRef.current,
          {
            scale: 1,
            opacity: 0.85,
            duration: 0.9,
            ease: 'power3.out',
          },
          2.45
        )
        .to(
          textWrapRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          2.48
        )
        .to(
          footerBarRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
          },
          2.8
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative z-10 min-h-[100dvh] w-full flex flex-col justify-between pt-28 pb-8 sm:pt-32 sm:pb-10 overflow-hidden"
    >
      {/* =====================================================================
          ACT I — GRAND BRAND OVERTURE (ANIMATED ROSE LOGO BLOOM)
          Plays automatically on entry, then dissolves cleanly to reveal Ely's Hero
      ===================================================================== */}
      <div
        ref={logoOvertureRef}
        className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 bg-[#E7D095]/95 backdrop-blur-sm pointer-events-none select-none will-change-transform"
      >
        <div
          ref={frameBorderRef}
          aria-hidden="true"
          className="absolute inset-4 sm:inset-7 lg:inset-9 rounded-[24px] sm:rounded-[28px] border-[1.5px] sm:border-2 border-[#FAF5EA]/60 pointer-events-none"
        />

        <div
          ref={logoLockupWrapRef}
          className="relative z-10 w-[235px] sm:w-[315px] lg:w-[365px] aspect-[660/857] flex items-center justify-center drop-shadow-[0_14px_28px_rgba(96,26,18,0.10)] will-change-transform"
        >
          <AnimatedVerticalLogo className="w-full h-full" />
        </div>

        <div
          ref={logoMetaRef}
          className="relative z-10 mt-6 sm:mt-8 flex flex-col items-center gap-2.5 text-center"
        >
          <div className="flex items-center gap-3.5">
            <span className="w-8 sm:w-12 h-px bg-[#841F17]/40" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.34em] uppercase text-[#841F17]">
              {content.eyebrow}
            </span>
            <span className="w-8 sm:w-12 h-px bg-[#841F17]/40" />
          </div>
          <p className="font-serif italic text-base sm:text-xl text-[#63150F]/90">
            {content.headline}
          </p>
        </div>
      </div>

      {/* =====================================================================
          ACT II — EDITORIAL HERO WITH ELY'S PORTRAIT
          Emerges automatically right after the logo animation finishes
      ===================================================================== */}
      <div
        ref={mainStageRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16 my-auto py-4 sm:py-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Composition */}
          <div
            ref={textWrapRef}
            className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left order-2 lg:order-1 will-change-transform"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2.5">
              <span aria-hidden="true" className="text-[#841F17] text-xs">
                ✦
              </span>
              <span className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#841F17] font-semibold">
                {content.eyebrow}
              </span>
            </div>

            <h1 className="font-serif font-normal text-4xl sm:text-6xl xl:text-[4.5rem] text-[#841F17] leading-[1.01] tracking-[-0.02em]">
              {content.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#4A120E]/90 font-normal leading-relaxed max-w-md mx-auto lg:mx-0">
              {content.supportingText}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#collection"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-[3px] bg-[#841F17] hover:bg-[#68160F] text-[#FAF5E8] text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-sm"
              >
                {content.primaryCta}
              </a>

              <button
                type="button"
                onClick={onOpenOrderModal}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-[3px] border border-[#841F17]/55 hover:border-[#841F17] bg-[#FAF5E8]/55 hover:bg-[#841F17] text-[#841F17] hover:text-[#FAF5E8] text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300"
              >
                {ORDERS_CLOSURE.isClosed
                  ? ORDERS_CLOSURE.shortBadge[lang]
                  : content.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Editorial Hero Portrait of Ely with Charcuterie & Wine */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center order-1 lg:order-2">
            {/* Soft Warm Ivory Studio Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[86%] h-[86%] rounded-full blur-[80px] opacity-85"
              style={{
                background:
                  'radial-gradient(circle, rgba(250, 245, 232, 0.88) 0%, rgba(240, 224, 178, 0.42) 52%, transparent 76%)',
              }}
            />

            <div
              ref={portraitWrapRef}
              className="relative w-full max-w-[340px] sm:max-w-[430px] lg:max-w-[470px] flex items-center justify-center will-change-transform"
            >
              <div className="w-full rounded-[6px] bg-[#FAF6EC] p-2.5 sm:p-3.5 border border-[#841F17]/22 shadow-[0_28px_64px_rgba(84,24,16,0.22)]">
                <div className="relative w-full aspect-[2/3] max-h-[60dvh] sm:max-h-[70dvh] overflow-hidden rounded-[4px] bg-[#4A100B]">
                  <img
                    src="./images/real/ely-wine-portrait.jpg"
                    alt={`${BRAND_CONFIG.founderName} — ${BRAND_CONFIG.businessName}`}
                    className="w-full h-full object-cover object-top select-none"
                  />
                  {/* Subtle editorial bottom caption scrim */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2A0705]/45 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            <div
              ref={shadowRef}
              aria-hidden="true"
              className="w-[62%] h-7 -mt-3 rounded-full blur-2xl pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(96, 26, 18, 0.34) 0%, rgba(96, 26, 18, 0.14) 55%, transparent 80%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Editorial Signature Bar */}
      <div
        ref={footerBarRef}
        className="relative z-30 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between text-[11px] font-medium tracking-[0.2em] uppercase text-[#841F17]/80"
      >
        <span>{content.scrollHint}</span>
        <span className="hidden sm:inline font-serif italic normal-case tracking-normal text-sm text-[#63150F]/85">
          {lang === 'en'
            ? 'Handcrafted fresh to order in Louisville, Kentucky'
            : 'Elaborado fresco y a mano bajo pedido en Louisville, Kentucky'}
        </span>
      </div>
    </section>
  );
};
