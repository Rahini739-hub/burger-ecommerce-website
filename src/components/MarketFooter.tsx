import { MARKET_CATEGORIES } from '../data/marketplace';
import type { MarketCategoryId, ViewMode } from '../types/market';

interface MarketFooterProps {
  onSelectCategory: (cat: MarketCategoryId | 'all' | 'deals') => void;
  onNavigateView: (view: ViewMode) => void;
}

export function MarketFooter({ onSelectCategory, onNavigateView }: MarketFooterProps) {
  return (
    <footer className="mt-14 px-3 sm:px-6 lg:px-8 pb-8">
      <div className="max-w-[1400px] mx-auto glass-bark rounded-[28px] p-7 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#D8C3A5]/15">
          <div className="md:col-span-4">
            <h2 className="text-2xl text-[#D8C3A5]">Ember &amp; Crumb</h2>
            <p className="mt-2.5 text-sm text-[#D8C3A5]/78 leading-relaxed max-w-sm">
              A curated multi-category marketplace spanning 12 everyday departments — from
              flagship audio and footwear to artisan homeware and pantry essentials.
            </p>
            <p className="mt-4 text-xs text-[#B65335]">
              Active codes: BAZAAR15 · SAVE25 · FREESHIP
            </p>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-sm text-[#B65335] mb-3">All 12 Departments</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-xs text-[#D8C3A5]/82">
              {MARKET_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="text-left hover:text-white transition-colors truncate cursor-pointer"
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm text-[#B65335] mb-3">Shop &amp; Account</h3>
            <div className="flex flex-col gap-2 text-xs text-[#D8C3A5]/85">
              <button type="button" onClick={() => onSelectCategory('deals')} className="text-left hover:text-white cursor-pointer">
                Deals of the Day
              </button>
              <button type="button" onClick={() => onNavigateView('wishlist')} className="text-left hover:text-white cursor-pointer">
                Saved Wishlist
              </button>
              <button type="button" onClick={() => onNavigateView('compare')} className="text-left hover:text-white cursor-pointer">
                Compare Products
              </button>
              <button type="button" onClick={() => onNavigateView('account')} className="text-left hover:text-white cursor-pointer">
                Profile &amp; Order History
              </button>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#D8C3A5]/65">
          <span>© 2026 Ember &amp; Crumb Marketplace. Demo storefront.</span>
          <span>12 Categories · Express Dispatch · 30-Day Returns</span>
        </div>
      </div>
    </footer>
  );
}
