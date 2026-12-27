import React from 'react';
import { CalendarOff, Lock } from 'lucide-react';
import { Language } from '../types/catalog';
import { ORDERS_CLOSURE } from '../data/catalog';

interface OrdersClosedBannerProps {
  lang: Language;
}

export const OrdersClosedBanner: React.FC<OrdersClosedBannerProps> = ({
  lang,
}) => {
  return (
    <section
      id="aviso-pedidos"
      aria-labelledby="orders-closed-heading"
      className="relative z-10 py-14 sm:py-20 px-5 sm:px-10 lg:px-16 scroll-mt-24 border-y border-[#841F17]/25 bg-gradient-to-b from-[#4A100B] via-[#5A130D] to-[#3B0B07] text-[#FAF5E8]"
    >
      <div className="max-w-4xl mx-auto">
        <div className="rounded-[5px] border border-[#E7D095]/35 bg-[#360A06]/55 p-2 sm:p-2.5 shadow-[0_24px_60px_rgba(20,4,2,0.35)]">
          <div className="rounded-[3px] border border-[#E7D095]/20 px-6 py-9 sm:px-12 sm:py-12 text-center space-y-5">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-[2px] bg-[#E7D095]/15 border border-[#E7D095]/40 text-[#E7D095]">
              <CalendarOff className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase">
                {ORDERS_CLOSURE.ribbonTitle[lang]}
              </span>
            </div>

            <h2
              id="orders-closed-heading"
              className="font-serif font-normal text-3xl sm:text-5xl text-[#FAF5E8] leading-[1.08] tracking-[-0.015em]"
            >
              {ORDERS_CLOSURE.sectionTitle[lang]}
            </h2>

            <p className="text-sm sm:text-base text-[#FAF5E8]/90 leading-relaxed max-w-2xl mx-auto">
              {ORDERS_CLOSURE.sectionBody[lang]}
            </p>

            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2.5 rounded-[3px] bg-[#FAF5E8]/10 border border-[#E7D095]/25 text-xs text-[#E7D095]">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span className="font-semibold tracking-[0.12em] uppercase">
                {lang === 'en'
                  ? 'ONLINE CHECKOUT & NEW ORDERS PAUSED UNTIL FURTHER NOTICE'
                  : 'PAGOS EN LÍNEA Y NUEVOS PEDIDOS PAUSADOS HASTA NUEVO AVISO'}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-serif italic text-[#E7D095]/90 max-w-xl mx-auto pt-1">
              {ORDERS_CLOSURE.sectionNote[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
