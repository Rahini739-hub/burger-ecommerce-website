import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/marketplace';
import type { MarketCategoryId } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';

interface MarketHeroProps {
  onSelectCategory: (cat: MarketCategoryId | 'all' | 'deals') => void;
}

export function MarketHero({ onSelectCategory }: MarketHeroProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = HERO_SLIDES[index];
  const goPrev = () => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 pt-5 pb-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative rounded-[28px] overflow-hidden glass-bark-deep min-h-[420px] sm:min-h-[480px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={slide.id}
            src={slide.image}
            alt={slide.headline}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0.25, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Measured Bark Contrast Scrim */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(34,23,18,0.95) 0%, rgba(43,30,23,0.82) 46%, rgba(74,53,41,0.34) 76%, rgba(34,23,18,0.52) 100%)',
          }}
        />

        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 flex flex-col items-start max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32 }}
            >
              <p className="text-xs sm:text-sm text-[#D8C3A5]/85 tracking-wider">
                {slide.kicker}
              </p>

              <h1 className="mt-2.5 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] text-[#D8C3A5] text-balance drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                {slide.headline}
                <span className="block text-[#B65335]">{slide.highlight}</span>
              </h1>

              <p className="mt-3.5 text-sm sm:text-base text-[#D8C3A5]/90 leading-relaxed max-w-[46ch]">
                {slide.subcopy}
              </p>

              <p className="mt-3 text-xs text-[#f5e9d7]">{slide.discountNote}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <LiquidMetalButton
                  variant="rust"
                  size="lg"
                  onClick={() => onSelectCategory(slide.targetCategory)}
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </LiquidMetalButton>
                <LiquidMetalButton
                  variant="silver"
                  size="lg"
                  onClick={() => onSelectCategory('all')}
                >
                  <span>Browse All 12 Categories</span>
                </LiquidMetalButton>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous banner"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-xl glass-bark-deep items-center justify-center text-[#D8C3A5] hover:text-white cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next banner"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-xl glass-bark-deep items-center justify-center text-[#D8C3A5] hover:text-white cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show banner ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-7 bg-[#B65335]' : 'w-2 bg-[#D8C3A5]/45 hover:bg-[#D8C3A5]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
