import { motion } from 'framer-motion';
import { ArrowRight, Search, Star, X } from 'lucide-react';
import { HERO_IMAGE, formatCurrency } from '../data/menu';
import type { Product } from '../types/menu';
import { LiquidMetalButton } from './LiquidMetalButton';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
  onExploreMenu: () => void;
  spotlightProduct: Product;
  onOpenProduct: (product: Product) => void;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onExploreMenu,
  spotlightProduct,
  onOpenProduct,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-8 lg:pt-8 lg:pb-12"
    >
      <div className="relative rounded-[28px] overflow-hidden glass-bark-deep min-h-[500px] lg:min-h-[560px] flex items-stretch">
        {/* Background Food Photography */}
        <img
          src={HERO_IMAGE}
          alt="Double smash burger stacked with melted cheddar and smoky rust sauce"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-[68%_center]"
        />

        {/* Measured Bark Contrast Scrim for WCAG AA Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(34,23,18,0.95) 0%, rgba(43,30,23,0.84) 45%, rgba(74,53,41,0.34) 78%, rgba(34,23,18,0.52) 100%)',
          }}
        />

        {/* Content Split */}
        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-14 items-end lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <p className="text-xs sm:text-sm text-[#D8C3A5]/85 tracking-wider mb-3">
              Open Kitchen · Wood-Fired Daily · Delivered Warm
            </p>

            <h1 className="text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.06] text-[#D8C3A5] text-balance drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]">
              Good Food,
              <span className="block text-[#B65335]">Good Mood!</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#D8C3A5]/90 leading-relaxed max-w-[46ch]">
              Hand-pressed smash burgers, blistered sourdough pies, smoky brisket
              ciabatta, and craft espresso tonics crafted fresh to order.
            </p>

            {/* Interactive Glass Search Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearchSubmit();
              }}
              className="mt-6 w-full max-w-lg"
            >
              <label htmlFor="hero-search" className="sr-only">
                Search menu dishes
              </label>
              <div className="glass-bark-soft rounded-2xl p-1.5 flex items-center gap-2">
                <Search className="w-5 h-5 text-[#D8C3A5]/80 ml-3 shrink-0" />
                <input
                  id="hero-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search burgers, pasta, espresso..."
                  className="w-full bg-transparent text-sm sm:text-base text-[#f5e9d7] placeholder:text-[#D8C3A5]/60 focus:outline-none py-2 px-1"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="p-2 text-[#D8C3A5]/75 hover:text-[#f5e9d7] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <LiquidMetalButton type="submit" variant="rust" size="sm">
                  Find
                </LiquidMetalButton>
              </div>
            </form>

            {/* Primary CTA Row */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <LiquidMetalButton variant="silver" size="lg" onClick={onExploreMenu}>
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </LiquidMetalButton>
              <button
                type="button"
                onClick={() => onOpenProduct(spotlightProduct)}
                className="text-sm text-[#D8C3A5] hover:text-[#fff2df] underline underline-offset-8 decoration-[#B65335] decoration-2 py-2 cursor-pointer whitespace-nowrap"
              >
                View Signature Burger
              </button>
            </div>
          </motion.div>

          {/* Floating Dark Glass Featured Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <motion.button
              type="button"
              onClick={() => onOpenProduct(spotlightProduct)}
              whileHover={{ y: -6 }}
              animate={{ y: [0, -7, 0] }}
              transition={{
                y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="w-full max-w-[330px] text-left glass-bark rounded-2xl p-5 cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs text-[#D8C3A5]/80">
                <span>Kitchen Spotlight</span>
                <span className="inline-flex items-center gap-1 text-[#f3e4cd] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#B65335] text-[#B65335]" />
                  {spotlightProduct.rating.toFixed(1)}
                </span>
              </div>

              <h2 className="mt-2 text-xl text-[#f5e9d7] group-hover:text-[#D8C3A5] transition-colors">
                {spotlightProduct.name}
              </h2>

              <p className="mt-1.5 text-xs text-[#D8C3A5]/80 leading-relaxed line-clamp-2">
                {spotlightProduct.shortDesc}
              </p>

              <div className="mt-4 pt-3 border-t border-[#D8C3A5]/15 flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-xl text-[#f5e9d7] tabular-nums">
                    {formatCurrency(spotlightProduct.price)}
                  </span>
                  {spotlightProduct.originalPrice && (
                    <span className="text-xs text-[#D8C3A5]/55 line-through tabular-nums">
                      {formatCurrency(spotlightProduct.originalPrice)}
                    </span>
                  )}
                </div>
                <span className="text-xs text-[#B65335] group-hover:translate-x-1 transition-transform">
                  Customize →
                </span>
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Subtle 3-item Service Strip below Hero */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-bark-soft rounded-2xl px-5 py-4 flex items-center justify-between">
          <span className="text-sm text-[#f5e9d7]">Avg. Delivery</span>
          <span className="text-sm text-[#D8C3A5] tabular-nums">24 min</span>
        </div>
        <div className="glass-bark-soft rounded-2xl px-5 py-4 flex items-center justify-between">
          <span className="text-sm text-[#f5e9d7]">Free Delivery</span>
          <span className="text-sm text-[#D8C3A5] tabular-nums">Over $35.00</span>
        </div>
        <div className="glass-bark-soft rounded-2xl px-5 py-4 flex items-center justify-between">
          <span className="text-sm text-[#f5e9d7]">Kitchen Rating</span>
          <span className="text-sm text-[#D8C3A5] tabular-nums">4.9 / 5.0</span>
        </div>
      </div>
    </section>
  );
}
