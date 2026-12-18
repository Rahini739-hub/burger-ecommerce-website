import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  GitCompareArrows,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { MARKET_CATEGORIES, formatMoney } from '../data/marketplace';
import type { MarketProduct, ProductVariant } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';
import { MarketProductCard } from './MarketProductCard';
import { MarketVisual } from './MarketVisual';

interface ProductDetailsViewProps {
  product: MarketProduct;
  relatedProducts: MarketProduct[];
  isWishlisted: boolean;
  isCompared: boolean;
  wishlistIds: string[];
  compareIds: string[];
  onBack: () => void;
  onToggleWishlist: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onAddToCart: (product: MarketProduct, variant: ProductVariant, qty: number, buyNow?: boolean) => void;
  onOpenProduct: (product: MarketProduct) => void;
  onQuickView: (product: MarketProduct) => void;
}

export function ProductDetailsView({
  product,
  relatedProducts,
  isWishlisted,
  isCompared,
  wishlistIds,
  compareIds,
  onBack,
  onToggleWishlist,
  onToggleCompare,
  onAddToCart,
  onOpenProduct,
  onQuickView,
}: ProductDetailsViewProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedVariant(product.variants[0]);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const catLabel =
    MARKET_CATEGORIES.find((c) => c.id === product.category)?.label ?? product.category;
  const effectivePrice = product.price + selectedVariant.priceDelta;
  const effectiveMrp = product.originalPrice + selectedVariant.priceDelta;
  const savings = effectiveMrp - effectivePrice;

  return (
    <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-3 text-xs sm:text-sm text-[#705443]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 hover:text-[#2B1E17] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <span>/</span>
        <span>{catLabel}</span>
        <span>/</span>
        <span className="text-[#2B1E17] truncate">{product.name}</span>
      </div>

      {/* Main PDP Split */}
      <div className="glass-bark-deep rounded-[28px] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#D8C3A5]/15">
            <MarketVisual
              image={product.image}
              alt={product.name}
              category={product.category}
              brand={product.brand}
              className="w-full h-full"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="glass-bark-soft rounded-xl p-3">
              <Truck className="w-4 h-4 text-[#B65335] mx-auto mb-1" />
              <p className="text-[11px] text-[#f5e9d7]">Arrives in {product.deliveryDays}</p>
            </div>
            <div className="glass-bark-soft rounded-xl p-3">
              <ShieldCheck className="w-4 h-4 text-[#B65335] mx-auto mb-1" />
              <p className="text-[11px] text-[#f5e9d7] truncate">{product.warranty}</p>
            </div>
            <div className="glass-bark-soft rounded-xl p-3">
              <Store className="w-4 h-4 text-[#B65335] mx-auto mb-1" />
              <p className="text-[11px] text-[#f5e9d7] truncate">{product.seller}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs text-[#B65335]">
              {product.brand} · {catLabel}
            </p>
            <h1 className="mt-1 text-2xl sm:text-4xl text-[#f5e9d7] text-balance">
              {product.name}
            </h1>
            <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1.5 text-[#f5e9d7] tabular-nums">
                <Star className="w-4 h-4 fill-[#B65335] text-[#B65335]" />
                {product.rating.toFixed(1)} · {product.reviews} verified ratings
              </span>
              <span className="text-xs text-[#D8C3A5]/80 tabular-nums">
                {product.stock > 10 ? 'In Stock' : `Only ${product.stock} left`}
              </span>
            </div>
          </div>

          <div className="py-4 border-y border-[#D8C3A5]/15 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl sm:text-4xl text-[#f5e9d7] tabular-nums">
              {formatMoney(effectivePrice)}
            </span>
            <span className="text-base text-[#D8C3A5]/50 line-through tabular-nums">
              {formatMoney(effectiveMrp)}
            </span>
            <span className="text-xs text-[#e58968] tabular-nums">
              Save {formatMoney(savings)} ({product.discountPercent}% off)
            </span>
          </div>

          <p className="text-sm text-[#D8C3A5]/88 leading-relaxed">
            {product.description}
          </p>

          {/* Variant Selection */}
          <div>
            <h2 className="text-sm text-[#f5e9d7] mb-2.5">Select Option</h2>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#B65335]/25 border-[#B65335] text-[#fff6ea]'
                        : 'bg-[#705443]/25 border-[#D8C3A5]/20 text-[#D8C3A5] hover:border-[#D8C3A5]/45'
                    }`}
                  >
                    {variant.label}
                    {variant.priceDelta > 0 ? ` (+${formatMoney(variant.priceDelta)})` : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Liquid Metal Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <div className="inline-flex items-center justify-between sm:justify-center gap-4 px-3 py-2 rounded-xl bg-[#705443]/30 border border-[#D8C3A5]/20 shrink-0">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/50 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-base text-[#f5e9d7] tabular-nums min-w-[24px] text-center">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/50 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-2.5">
              <LiquidMetalButton
                variant="silver"
                size="lg"
                fullWidth
                onClick={() => onAddToCart(product, selectedVariant, qty, false)}
              >
                Add to Cart
              </LiquidMetalButton>
              <LiquidMetalButton
                variant="rust"
                size="lg"
                fullWidth
                onClick={() => onAddToCart(product, selectedVariant, qty, true)}
              >
                Buy Now
              </LiquidMetalButton>
            </div>
          </div>

          {/* Secondary Utility Actions */}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs border cursor-pointer transition-colors ${
                isWishlisted
                  ? 'border-[#B65335] bg-[#B65335]/20 text-[#fff6ea]'
                  : 'border-[#D8C3A5]/25 text-[#D8C3A5] hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#B65335] text-[#B65335]' : ''}`} />
              <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleCompare(product.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs border cursor-pointer transition-colors ${
                isCompared
                  ? 'border-[#B65335] bg-[#B65335]/20 text-[#fff6ea]'
                  : 'border-[#D8C3A5]/25 text-[#D8C3A5] hover:text-white'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>{isCompared ? 'In Compare List' : 'Compare'}</span>
            </button>
          </div>

          {/* Highlights */}
          <div className="pt-4 border-t border-[#D8C3A5]/15">
            <h3 className="text-sm text-[#f5e9d7] mb-2.5">Key Highlights</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#D8C3A5]/85">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#B65335] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specs Table */}
          <div className="pt-4 border-t border-[#D8C3A5]/15">
            <h3 className="text-sm text-[#f5e9d7] mb-2.5">Specifications</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {Object.entries(product.specs).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-xl bg-[#705443]/22 border border-[#D8C3A5]/12 px-3.5 py-2.5"
                >
                  <p className="text-[11px] text-[#D8C3A5]/65">{k}</p>
                  <p className="text-xs sm:text-sm text-[#f5e9d7] mt-0.5">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl sm:text-3xl text-[#2B1E17] mb-5">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <MarketProductCard
                key={rel.id}
                product={rel}
                isWishlisted={wishlistIds.includes(rel.id)}
                isCompared={compareIds.includes(rel.id)}
                onToggleWishlist={onToggleWishlist}
                onToggleCompare={onToggleCompare}
                onQuickView={onQuickView}
                onOpenProduct={onOpenProduct}
                onAddToCart={(p) => onAddToCart(p, p.variants[0], 1, false)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
