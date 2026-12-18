import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { LiquidMetalButton } from './LiquidMetalButton';

interface HeaderProps {
  cartCount: number;
  savedCount: number;
  onOpenCart: () => void;
  onNavigate: (section: 'home' | 'menu' | 'offers' | 'saved') => void;
}

export function Header({ cartCount, savedCount, onOpenCart, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (section: 'home' | 'menu' | 'offers' | 'saved') => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-10 pt-3">
      <div className="max-w-[1280px] mx-auto glass-bark rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-lg sm:text-xl text-[#D8C3A5] hover:text-[#f0e0c7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Ember &amp; Crumb
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-[#D8C3A5]/85" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="hover:text-[#f4e7d3] underline-offset-8 hover:underline decoration-[#B65335] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('menu')}
            className="hover:text-[#f4e7d3] underline-offset-8 hover:underline decoration-[#B65335] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('offers')}
            className="hover:text-[#f4e7d3] underline-offset-8 hover:underline decoration-[#B65335] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Offers
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('saved')}
            className="hover:text-[#f4e7d3] underline-offset-8 hover:underline decoration-[#B65335] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Saved{savedCount > 0 ? ` (${savedCount})` : ''}
          </button>
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <LiquidMetalButton
            variant="silver"
            size="sm"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 text-[#221712]" />
            <span>Bag</span>
            <span className="tabular-nums">({cartCount})</span>
          </LiquidMetalButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-[#D8C3A5] border border-[#D8C3A5]/25 hover:bg-[#705443]/50 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="md:hidden max-w-[1280px] mx-auto mt-2 glass-bark-deep rounded-2xl p-3 flex flex-col gap-1"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="w-full text-left px-4 py-3 rounded-xl text-[#D8C3A5] hover:bg-[#705443]/40 transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('menu')}
              className="w-full text-left px-4 py-3 rounded-xl text-[#D8C3A5] hover:bg-[#705443]/40 transition-colors cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('offers')}
              className="w-full text-left px-4 py-3 rounded-xl text-[#D8C3A5] hover:bg-[#705443]/40 transition-colors cursor-pointer"
            >
              Offers
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('saved')}
              className="w-full text-left px-4 py-3 rounded-xl text-[#D8C3A5] hover:bg-[#705443]/40 transition-colors cursor-pointer"
            >
              Saved{savedCount > 0 ? ` (${savedCount})` : ''}
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
