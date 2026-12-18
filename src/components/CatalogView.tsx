import { useMemo, useState } from 'react';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { ALL_BRANDS, MARKET_CATEGORIES, formatMoney } from '../data/marketplace';
import type { MarketCategoryId, MarketProduct } from '../types/market';
import { MarketProductCard } from './MarketProductCard';

export type SortMode = 'featured' | 'price_asc' | 'price_desc' | 'discount' | 'rating';

interface CatalogViewProps {
  products: MarketProduct[];
  activeCategory: MarketCategoryId | 'all' | 'deals';
  searchQuery: string;
  selectedBrands: string[];
  minRating: number;
  maxPrice: number;
  sortBy: SortMode;
  wishlistIds: string[];
  compareIds: string[];
  onCategoryChange: (cat: MarketCategoryId | 'all' | 'deals') => void;
  onToggleBrand: (brand: string) => void;
  onMinRatingChange: (r: number) => void;
  onMaxPriceChange: (p: number) => void;
  onSortChange: (s: SortMode) => void;
  onResetFilters: () => void;
  onToggleWishlist: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onQuickView: (product: MarketProduct) => void;
  onOpenProduct: (product: MarketProduct) => void;
  onAddToCart: (product: MarketProduct) => void;
}

export function CatalogView({
  products,
  activeCategory,
  searchQuery,
  selectedBrands,
  minRating,
  maxPrice,
  sortBy,
  wishlistIds,
  compareIds,
  onCategoryChange,
  onToggleBrand,
  onMinRatingChange,
  onMaxPriceChange,
  onSortChange,
  onResetFilters,
  onToggleWishlist,
  onToggleCompare,
  onQuickView,
  onOpenProduct,
  onAddToCart,
}: CatalogViewProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategoryMeta = useMemo(() => {
    if (activeCategory === 'all') return { title: 'All Departments', subtitle: 'Explore all 12 curated categories' };
    if (activeCategory === 'deals') return { title: 'Deals of the Day', subtitle: 'Deep markdowns across flagship drops' };
    const found = MARKET_CATEGORIES.find((c) => c.id === activeCategory);
    return {
      title: found?.label ?? 'Catalog',
      subtitle: found?.tagline ?? 'Curated selections',
    };
  }, [activeCategory]);

  const filterPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base text-[#f5e9d7]">Filters</h3>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-1 text-xs text-[#B65335] hover:text-[#e68b6c] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Category List */}
      <div className="pt-4 border-t border-[#D8C3A5]/15">
        <h4 className="text-xs text-[#B65335] mb-2.5">Departments</h4>
        <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeCategory === 'all' ? 'bg-[#B65335] text-white' : 'text-[#D8C3A5]/85 hover:bg-[#705443]/35'
            }`}
          >
            All Categories
          </button>
          <button
            type="button"
            onClick={() => onCategoryChange('deals')}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeCategory === 'deals' ? 'bg-[#B65335] text-white' : 'text-[#e58968] hover:bg-[#B65335]/20'
            }`}
          >
            Deals of the Day
          </button>
          {MARKET_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#B65335] text-white'
                  : 'text-[#D8C3A5]/85 hover:bg-[#705443]/35'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price Slider */}
      <div className="pt-4 border-t border-[#D8C3A5]/15">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-[#B65335]">Max Price</span>
          <span className="text-[#f5e9d7] tabular-nums">{formatMoney(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={50}
          max={1000}
          step={25}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#B65335] cursor-pointer"
        />
      </div>

      {/* Minimum Rating */}
      <div className="pt-4 border-t border-[#D8C3A5]/15">
        <h4 className="text-xs text-[#B65335] mb-2">Customer Rating</h4>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4.7, 4.8, 4.9].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onMinRatingChange(r)}
              className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer tabular-nums ${
                minRating === r
                  ? 'bg-[#B65335] text-white'
                  : 'bg-[#705443]/30 text-[#D8C3A5] hover:bg-[#705443]/50'
              }`}
            >
              {r === 0 ? 'All' : `${r}+ ★`}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Checkboxes */}
      <div className="pt-4 border-t border-[#D8C3A5]/15">
        <h4 className="text-xs text-[#B65335] mb-2.5">Brands</h4>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          {ALL_BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center gap-2 text-xs text-[#D8C3A5]/88 hover:text-white cursor-pointer py-0.5"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleBrand(brand)}
                  className="accent-[#B65335] rounded cursor-pointer"
                />
                <span className="truncate">{brand}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs text-[#705443]">{activeCategoryMeta.subtitle}</p>
          <h1 className="text-3xl sm:text-4xl text-[#2B1E17]">
            {searchQuery.trim() ? `Results for "${searchQuery}"` : activeCategoryMeta.title}
          </h1>
          <p className="text-xs text-[#705443] mt-1 tabular-nums">
            Showing {products.length} products
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#705443] text-[#f5e9d7] text-xs cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortMode)}
            aria-label="Sort products"
            className="rounded-xl bg-[#E4D4BC] border border-[#705443]/35 px-4 py-2.5 text-xs sm:text-sm text-[#2B1E17] focus:outline-none focus:border-[#B65335] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:block lg:col-span-3 glass-bark rounded-2xl p-5 sticky top-36">
          {filterPanelContent}
        </aside>

        <div className="lg:col-span-9">
          {products.length === 0 ? (
            <div className="glass-bark rounded-[28px] p-12 text-center">
              <h2 className="text-2xl text-[#f5e9d7]">No matching products</h2>
              <p className="mt-2 text-sm text-[#D8C3A5]/78">
                Try relaxing your brand, rating, or price filters.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#B65335] text-white text-sm cursor-pointer hover:bg-[#8F3E25]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product) => (
                <MarketProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  isCompared={compareIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onToggleCompare={onToggleCompare}
                  onQuickView={onQuickView}
                  onOpenProduct={onOpenProduct}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start bg-[#1b120d]/75 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-80 max-w-[85vw] h-full glass-bark-deep p-5 overflow-y-auto"
          >
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 rounded-xl border border-[#D8C3A5]/20 flex items-center justify-center text-[#D8C3A5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {filterPanelContent}
          </div>
        </div>
      )}
    </section>
  );
}
