import { Check, Tag } from 'lucide-react';
import { PROMO_CODES } from '../data/menu';
import { LiquidMetalButton } from './LiquidMetalButton';

interface OffersBannerProps {
  appliedPromoCode: string | null;
  onApplyPromo: (code: string) => void;
}

export function OffersBanner({ appliedPromoCode, onApplyPromo }: OffersBannerProps) {
  return (
    <section
      id="offers"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <p className="text-xs text-[#705443] tracking-wider">House Specials</p>
          <h2 className="text-2xl sm:text-3xl text-[#2B1E17]">Active Kitchen Offers</h2>
        </div>
        <p className="text-xs sm:text-sm text-[#705443]">
          Click apply to activate inside your bag.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROMO_CODES.map((promo, index) => {
          const isApplied = appliedPromoCode === promo.code;
          return (
            <div
              key={promo.code}
              className="glass-bark rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden"
            >
              <div
                className="absolute -right-8 -top-8 w-32 h-32 rounded-full pointer-events-none"
                style={{
                  background:
                    index === 0
                      ? 'radial-gradient(circle, rgba(182,83,53,0.34), transparent 70%)'
                      : 'radial-gradient(circle, rgba(216,195,165,0.22), transparent 70%)',
                }}
              />
              <div className="relative z-10 min-w-0">
                <div className="flex items-center gap-2 text-xs text-[#B65335]">
                  <Tag className="w-3.5 h-3.5 shrink-0" />
                  <span>Code: {promo.code}</span>
                </div>
                <h3 className="mt-1.5 text-xl sm:text-2xl text-[#f5e9d7]">
                  {promo.label}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#D8C3A5]/80">
                  {promo.description}
                </p>
              </div>

              <div className="relative z-10 shrink-0">
                <LiquidMetalButton
                  variant={isApplied ? 'rust' : 'silver'}
                  size="sm"
                  onClick={() => onApplyPromo(promo.code)}
                >
                  {isApplied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Applied</span>
                    </>
                  ) : (
                    <span>Apply Offer</span>
                  )}
                </LiquidMetalButton>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
