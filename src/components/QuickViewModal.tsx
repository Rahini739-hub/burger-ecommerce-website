import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, X } from 'lucide-react';
import { formatMoney } from '../data/marketplace';
import type { MarketProduct, ProductVariant } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';
import { MarketVisual } from './MarketVisual';

interface QuickViewModalProps {
  product: MarketProduct | null;
  onClose: () => void;
  onOpenFullPage: (product: MarketProduct) => void;
  onAddToCart: (product: MarketProduct, variant: ProductVariant, qty: number) => void;
}

export function QuickViewModal({
  product,
  onClose,
  onOpenFullPage,
  onAddToCart,
}: QuickViewModalProps) {
  const [variant, setVariant] = useState<ProductVariant | null>(null);

  useEffect(() => {
    if (product) setVariant(product.variants[0]);
  }, [product]);

  return (
    <AnimatePresence>
      {product && variant && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1b120d]/78 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick view"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-bark-deep w-full max-w-2xl rounded-[26px] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
          >
            <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto">
              <MarketVisual
                image={product.image}
                alt={product.name}
                category={product.category}
                brand={product.brand}
                className="w-full h-full min-h-[220px]"
              />
            </div>
            <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs text-[#B65335]">{product.brand}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close quick view"
                    className="w-8 h-8 rounded-lg border border-[#D8C3A5]/20 flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/40 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="mt-1 text-xl sm:text-2xl text-[#f5e9d7]">{product.name}</h2>
                <div className="mt-1.5 flex items-center gap-3 text-xs text-[#D8C3A5]">
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[#B65335] text-[#B65335]" />
                    {product.rating.toFixed(1)} ({product.reviews})
                  </span>
                  <span>-{product.discountPercent}%</span>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl text-[#f5e9d7] tabular-nums">
                    {formatMoney(product.price + variant.priceDelta)}
                  </span>
                  <span className="text-xs text-[#D8C3A5]/50 line-through tabular-nums">
                    {formatMoney(product.originalPrice + variant.priceDelta)}
                  </span>
                </div>
                <p className="mt-2.5 text-xs text-[#D8C3A5]/80 leading-relaxed">
                  {product.shortDesc}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariant(v)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] border cursor-pointer ${
                        v.id === variant.id
                          ? 'bg-[#B65335]/25 border-[#B65335] text-white'
                          : 'border-[#D8C3A5]/20 text-[#D8C3A5]'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <LiquidMetalButton
                  variant="rust"
                  fullWidth
                  onClick={() => {
                    onAddToCart(product, variant, 1);
                    onClose();
                  }}
                >
                  Add to Cart
                </LiquidMetalButton>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFullPage(product);
                  }}
                  className="text-xs text-[#D8C3A5] hover:text-white underline underline-offset-4 cursor-pointer py-1"
                >
                  View Full Details &amp; Specs →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
