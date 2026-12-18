import { GitCompareArrows, Star, Trash2 } from 'lucide-react';
import { MARKET_CATEGORIES, formatMoney } from '../data/marketplace';
import type { MarketProduct } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';
import { MarketVisual } from './MarketVisual';

interface CompareViewProps {
  products: MarketProduct[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onAddToCart: (product: MarketProduct) => void;
  onOpenProduct: (product: MarketProduct) => void;
  onExplore: () => void;
}

export function CompareView({
  products,
  onRemove,
  onClearAll,
  onAddToCart,
  onOpenProduct,
  onExplore,
}: CompareViewProps) {
  return (
    <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs text-[#705443]">Side-by-Side Spec Check</p>
          <h1 className="text-3xl sm:text-4xl text-[#2B1E17]">Product Comparison</h1>
        </div>
        {products.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-[#B65335] hover:text-[#8F3E25] underline cursor-pointer self-start sm:self-auto"
          >
            Clear All ({products.length})
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="glass-bark rounded-[28px] p-12 text-center">
          <div className="w-16 h-16 rounded-2xl glass-bark-soft flex items-center justify-center text-[#D8C3A5] mx-auto mb-4">
            <GitCompareArrows className="w-8 h-8" />
          </div>
          <h2 className="text-2xl text-[#f5e9d7]">Nothing to compare yet</h2>
          <p className="mt-2 text-sm text-[#D8C3A5]/80 max-w-md mx-auto">
            Click the compare icon on up to 4 products across any category to inspect pricing, ratings, and warranties side by side.
          </p>
          <div className="mt-6">
            <LiquidMetalButton variant="silver" onClick={onExplore}>
              Browse Products
            </LiquidMetalButton>
          </div>
        </div>
      ) : (
        <div className="glass-bark-deep rounded-[24px] p-4 sm:p-6 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr>
                <th className="w-40 p-3 text-xs text-[#B65335] align-top">Attribute</th>
                {products.map((p) => (
                  <th key={p.id} className="p-3 align-top min-w-[200px]">
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(p)}
                        className="block w-full aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                      >
                        <MarketVisual
                          image={p.image}
                          alt={p.name}
                          category={p.category}
                          brand={p.brand}
                          className="w-full h-full"
                        />
                      </button>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm text-[#f5e9d7] line-clamp-2">{p.name}</h3>
                        <button
                          type="button"
                          onClick={() => onRemove(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="text-[#D8C3A5]/55 hover:text-[#B65335] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <LiquidMetalButton
                        variant="rust"
                        size="sm"
                        fullWidth
                        onClick={() => onAddToCart(p)}
                      >
                        Add · {formatMoney(p.price)}
                      </LiquidMetalButton>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8C3A5]/12 text-xs sm:text-sm text-[#D8C3A5]/88">
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Price / MRP</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 tabular-nums">
                    <span className="text-[#f5e9d7]">{formatMoney(p.price)}</span>{' '}
                    <span className="line-through text-[#D8C3A5]/45 text-xs">
                      {formatMoney(p.originalPrice)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Discount</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 text-[#e58968] tabular-nums">
                    -{p.discountPercent}%
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Brand</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 text-[#f5e9d7]">{p.brand}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Department</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">
                    {MARKET_CATEGORIES.find((c) => c.id === p.category)?.label}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Rating</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#B65335] text-[#B65335]" />
                      {p.rating.toFixed(1)} ({p.reviews})
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Warranty</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">{p.warranty}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Delivery</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3">{p.deliveryDays}</td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-[#D8C3A5]/65">Key Specs</td>
                {products.map((p) => (
                  <td key={p.id} className="p-3 space-y-1">
                    {Object.entries(p.specs).slice(0, 3).map(([k, v]) => (
                      <div key={k} className="text-xs">
                        <span className="text-[#D8C3A5]/60">{k}:</span>{' '}
                        <span className="text-[#f5e9d7]">{v}</span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
