import { motion } from 'framer-motion';
import { Eye, GitCompareArrows, Heart, Plus, Star } from 'lucide-react';
import { formatMoney } from '../data/marketplace';
import type { MarketProduct } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';
import { MarketVisual } from './MarketVisual';

interface MarketProductCardProps {
  product: MarketProduct;
  isWishlisted: boolean;
  isCompared: boolean;
  onToggleWishlist: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onQuickView: (product: MarketProduct) => void;
  onOpenProduct: (product: MarketProduct) => void;
  onAddToCart: (product: MarketProduct) => void;
}

export function MarketProductCard({
  product,
  isWishlisted,
  isCompared,
  onToggleWishlist,
  onToggleCompare,
  onQuickView,
  onOpenProduct,
  onAddToCart,
}: MarketProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22 }}
      whileHover={{ y: -4 }}
      className="glass-bark rounded-2xl overflow-hidden flex flex-col h-full group"
    >
      {/* 4:3 Image / Studio Graphic Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="block w-full h-full cursor-pointer text-left"
          aria-label={`Open ${product.name}`}
        >
          <MarketVisual
            image={product.image}
            alt={product.name}
            category={product.category}
            className="w-full h-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#221712]/70 to-transparent pointer-events-none" />
        </button>

        {/* Discount Badge */}
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 text-[11px] text-[#fff6ea] bg-[#B65335] px-2 py-0.5 rounded-lg pointer-events-none tabular-nums">
            -{product.discountPercent}%
          </span>
        )}

        {/* Right Action Stack */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={isWishlisted}
            className="w-9 h-9 rounded-xl glass-bark-deep flex items-center justify-center cursor-pointer transition-transform active:scale-90 hover:scale-105"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-[#B65335] text-[#B65335]' : 'text-[#D8C3A5]'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product.id);
            }}
            aria-label={isCompared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
            aria-pressed={isCompared}
            className={`w-9 h-9 rounded-xl glass-bark-deep flex items-center justify-center cursor-pointer transition-colors ${
              isCompared ? 'border-[#B65335] text-[#B65335]' : 'text-[#D8C3A5] hover:text-white'
            }`}
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded-xl glass-bark-deep flex items-center justify-center text-[#D8C3A5] hover:text-white cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#D8C3A5]/75">
          <span className="truncate">{product.brand}</span>
          <span className="inline-flex items-center gap-1 text-[#f3e4cd] tabular-nums shrink-0">
            <Star className="w-3 h-3 fill-[#B65335] text-[#B65335]" />
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="mt-1.5 text-left cursor-pointer"
        >
          <h3 className="text-base sm:text-lg text-[#f5e9d7] group-hover:text-[#D8C3A5] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 text-xs text-[#D8C3A5]/78 line-clamp-2 flex-1 leading-relaxed">
          {product.shortDesc}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#D8C3A5]/15 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl text-[#f5e9d7] tabular-nums">
                {formatMoney(product.price)}
              </span>
              <span className="text-xs text-[#D8C3A5]/50 line-through tabular-nums">
                {formatMoney(product.originalPrice)}
              </span>
            </div>
            <p className="text-[10px] text-[#D8C3A5]/65">Free in {product.deliveryDays}</p>
          </div>

          <LiquidMetalButton
            variant="silver"
            size="sm"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </LiquidMetalButton>
        </div>
      </div>
    </motion.article>
  );
}
