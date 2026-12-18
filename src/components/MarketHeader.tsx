import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  GitCompareArrows,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { MARKET_CATEGORIES, MARKET_PRODUCTS, formatMoney } from '../data/marketplace';
import type { MarketCategoryId, MarketProduct, UserProfile, ViewMode } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';

interface MarketHeaderProps {
  activeView: ViewMode;
  activeCategory: MarketCategoryId | 'all' | 'deals';
  searchQuery: string;
  cartCount: number;
  wishlistCount: number;
  compareCount: number;
  user: UserProfile | null;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onSelectCategory: (cat: MarketCategoryId | 'all' | 'deals') => void;
  onNavigateView: (view: ViewMode) => void;
  onSelectProduct: (product: MarketProduct) => void;
  onOpenCart: () => void;
}

export function MarketHeader({
  activeView,
  activeCategory,
  searchQuery,
  cartCount,
  wishlistCount,
  compareCount,
  user,
  onSearchChange,
  onSearchSubmit,
  onSelectCategory,
  onNavigateView,
  onSelectProduct,
  onOpenCart,
}: MarketHeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        categories: MARKET_CATEGORIES.slice(0, 4),
        products: MARKET_PRODUCTS.filter((p) => p.flags.trending).slice(0, 4),
        brands: ['Solstice Audio', 'Kora Mobile', 'Strideworks', 'BaristaCraft'],
      };
    }
    return {
      categories: MARKET_CATEGORIES.filter((c) =>
        c.label.toLowerCase().includes(q)
      ).slice(0, 3),
      products: MARKET_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      ).slice(0, 5),
      brands: Array.from(
        new Set(
          MARKET_PRODUCTS.filter((p) => p.brand.toLowerCase().includes(q)).map(
            (p) => p.brand
          )
        )
      ).slice(0, 3),
    };
  }, [searchQuery]);

  const handleSearchKeyDown = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Main Glass Top Bar */}
      <div className="px-3 sm:px-6 lg:px-8 pt-2.5">
        <div className="max-w-[1400px] mx-auto glass-bark-deep rounded-2xl px-3.5 sm:px-5 py-2.5 flex items-center gap-3 sm:gap-5">
          {/* Logo Wordmark */}
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            className="text-lg sm:text-xl text-[#D8C3A5] hover:text-[#fff6ea] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ember &amp; Crumb
          </button>

          {/* Search Bar with Live Suggestions */}
          <div ref={searchBoxRef} className="relative flex-1 min-w-0 max-w-2xl hidden md:block">
            <form onSubmit={handleSearchKeyDown} className="relative flex items-center">
              <Search className="w-4 h-4 text-[#D8C3A5]/70 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search electronics, shoes, watches, brands..."
                aria-label="Search marketplace products"
                className="w-full rounded-xl bg-[#705443]/32 border border-[#D8C3A5]/22 pl-10 pr-20 py-2 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/55 focus:outline-none focus:border-[#B65335]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-16 p-1 text-[#D8C3A5]/70 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 px-3 py-1 rounded-lg bg-[#B65335] hover:bg-[#8F3E25] text-xs text-[#fff6ea] transition-colors cursor-pointer whitespace-nowrap"
              >
                Search
              </button>
            </form>

            {/* Suggestions Popover */}
            <AnimatePresence>
              {searchFocused && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 mt-2 glass-bark-deep rounded-2xl p-4 border border-[#D8C3A5]/25 z-50 space-y-3"
                >
                  {suggestions.categories.length > 0 && (
                    <div>
                      <p className="text-[11px] text-[#B65335] mb-1.5">
                        {searchQuery.trim() ? 'Matching Departments' : 'Popular Departments'}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {suggestions.categories.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              onSelectCategory(cat.id);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs text-[#D8C3A5] bg-[#705443]/35 hover:bg-[#B65335] hover:text-white transition-colors cursor-pointer"
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {suggestions.brands.length > 0 && (
                    <div>
                      <p className="text-[11px] text-[#B65335] mb-1">Brands</p>
                      <div className="flex flex-wrap gap-3 text-xs text-[#D8C3A5]/90">
                        {suggestions.brands.map((brand) => (
                          <button
                            key={brand}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              onSearchChange(brand);
                              onSearchSubmit(brand);
                            }}
                            className="hover:text-white underline underline-offset-4 decoration-[#B65335] cursor-pointer"
                          >
                            {brand}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {suggestions.products.length > 0 ? (
                    <div>
                      <p className="text-[11px] text-[#B65335] mb-1.5">
                        {searchQuery.trim() ? 'Product Matches' : 'Trending Searches'}
                      </p>
                      <div className="space-y-1">
                        {suggestions.products.map((prod) => (
                          <button
                            key={prod.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              onSelectProduct(prod);
                            }}
                            className="w-full px-3 py-2 rounded-xl flex items-center justify-between gap-3 text-left text-xs sm:text-sm text-[#f5e9d7] hover:bg-[#705443]/40 transition-colors cursor-pointer"
                          >
                            <span className="truncate">
                              {prod.name}{' '}
                              <span className="text-[#D8C3A5]/60 text-[11px]">· {prod.brand}</span>
                            </span>
                            <span className="text-[#B65335] tabular-nums shrink-0">
                              {formatMoney(prod.price)}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-[#D8C3A5]/70">
                      No exact items found. Press Search to explore the full catalog.
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Action Controls */}
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateView('account')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-colors whitespace-nowrap cursor-pointer ${
                activeView === 'account'
                  ? 'bg-[#B65335] text-white'
                  : 'text-[#D8C3A5] hover:bg-[#705443]/40'
              }`}
              aria-label="Account and orders"
            >
              <User className="w-4 h-4 shrink-0" />
              <span className="max-w-[90px] truncate">{user ? user.name.split(' ')[0] : 'Account'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('compare')}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-colors whitespace-nowrap cursor-pointer ${
                activeView === 'compare'
                  ? 'bg-[#B65335] text-white'
                  : 'text-[#D8C3A5] hover:bg-[#705443]/40'
              }`}
              aria-label={`Compare products (${compareCount})`}
            >
              <GitCompareArrows className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">{compareCount}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('wishlist')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs transition-colors whitespace-nowrap cursor-pointer ${
                activeView === 'wishlist'
                  ? 'bg-[#B65335] text-white'
                  : 'text-[#D8C3A5] hover:bg-[#705443]/40'
              }`}
              aria-label={`Open wishlist (${wishlistCount})`}
            >
              <Heart className={`w-4 h-4 shrink-0 ${wishlistCount > 0 ? 'fill-[#B65335] text-[#B65335]' : ''}`} />
              <span className="tabular-nums hidden sm:inline">{wishlistCount}</span>
            </button>

            <LiquidMetalButton
              variant="silver"
              size="sm"
              onClick={onOpenCart}
              aria-label={`Open cart (${cartCount} items)`}
            >
              <ShoppingCart className="w-4 h-4 text-[#221712]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="tabular-nums">({cartCount})</span>
            </LiquidMetalButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden w-9 h-9 rounded-xl border border-[#D8C3A5]/25 flex items-center justify-center text-[#D8C3A5] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category Navigation Ribbon (Desktop & Tablet) */}
      <div className="px-3 sm:px-6 lg:px-8 pt-1.5">
        <nav
          aria-label="Product departments"
          className="max-w-[1400px] mx-auto glass-bark rounded-xl px-2 py-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-3 py-1 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'catalog' && activeCategory === 'all'
                ? 'bg-[#B65335] text-[#fff6ea]'
                : 'text-[#D8C3A5] hover:bg-[#705443]/45'
            }`}
          >
            All ({MARKET_CATEGORIES.length})
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('deals')}
            className={`px-3 py-1 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'catalog' && activeCategory === 'deals'
                ? 'bg-[#B65335] text-[#fff6ea]'
                : 'text-[#e58968] hover:bg-[#B65335]/25'
            }`}
          >
            Deals
          </button>
          {MARKET_CATEGORIES.map((cat) => {
            const isActive = activeView === 'catalog' && activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#B65335] text-[#fff6ea]'
                    : 'text-[#D8C3A5]/90 hover:text-white hover:bg-[#705443]/45'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Menu & Search Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="md:hidden px-3 pt-2"
          >
            <div className="glass-bark-deep rounded-2xl p-4 space-y-3 border border-[#D8C3A5]/25">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onSearchSubmit(searchQuery);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search products or brands..."
                  className="flex-1 rounded-xl bg-[#705443]/35 border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7] placeholder:text-[#D8C3A5]/55 focus:outline-none focus:border-[#B65335]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#B65335] text-xs text-white cursor-pointer"
                >
                  Go
                </button>
              </form>

              <div className="grid grid-cols-3 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('account');
                  }}
                  className="px-3 py-2 rounded-xl bg-[#705443]/30 text-[#D8C3A5] text-center cursor-pointer"
                >
                  {user ? user.name.split(' ')[0] : 'Account'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('wishlist');
                  }}
                  className="px-3 py-2 rounded-xl bg-[#705443]/30 text-[#D8C3A5] text-center cursor-pointer"
                >
                  Wishlist ({wishlistCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateView('compare');
                  }}
                  className="px-3 py-2 rounded-xl bg-[#705443]/30 text-[#D8C3A5] text-center cursor-pointer"
                >
                  Compare ({compareCount})
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
