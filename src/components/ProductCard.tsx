import { motion } from 'framer-motion';
import { Heart, Plus, Star } from 'lucide-react';
import { formatCurrency } from '../data/menu';
import type { Product } from '../types/menu';
import { DishVisual } from './DishVisual';
import { LiquidMetalButton } from './LiquidMetalButton';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  isSaved,
  onToggleSave,
  onOpenDetail,
  onQuickAdd,
}: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="glass-bark rounded-2xl overflow-hidden flex flex-col h-full group"
    >
      {/* Visual Slot (strict 4:3 uniform aspect ratio) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block w-full h-full cursor-pointer text-left"
          aria-label={`View details for ${product.name}`}
        >
          <DishVisual
            image={product.image}
            alt={product.name}
            variant={product.artVariant}
            title={product.image ? undefined : product.name}
            tastingNotes={product.image ? undefined : product.tastingNotes}
            className="w-full h-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {product.image && (
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#221712]/70 to-transparent pointer-events-none" />
          )}
        </button>

        {/* Wishlist Toggle Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(product.id);
          }}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={isSaved}
          className="absolute top-3 right-3 w-10 h-10 rounded-xl glass-bark-deep flex items-center justify-center cursor-pointer transition-transform active:scale-90 hover:scale-105"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#B65335] text-[#B65335]' : 'text-[#D8C3A5]'
            }`}
          />
        </button>

        {product.tag && (
          <span className="absolute bottom-3 left-3 text-[11px] text-[#fff6ea] bg-[#B65335]/90 backdrop-blur-sm px-2.5 py-1 rounded-lg pointer-events-none">
            {product.tag}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Clean unboxed metadata row */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#D8C3A5]/75">
          <span className="capitalize truncate">
            {product.category} · {product.prepTime}
          </span>
          <span className="inline-flex items-center gap-1 text-[#f3e4cd] tabular-nums shrink-0">
            <Star className="w-3.5 h-3.5 fill-[#B65335] text-[#B65335]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="mt-2 text-left cursor-pointer"
        >
          <h3 className="text-lg sm:text-xl text-[#f5e9d7] group-hover:text-[#D8C3A5] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </button>

        <p className="mt-1.5 text-xs sm:text-sm text-[#D8C3A5]/80 leading-relaxed line-clamp-2 flex-1">
          {product.shortDesc}
        </p>

        {/* Bottom baseline price + Liquid Metal Add CTA */}
        <div className="mt-5 pt-4 border-t border-[#D8C3A5]/15 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-xl text-[#f5e9d7] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#D8C3A5]/50 line-through tabular-nums">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <LiquidMetalButton
            variant="silver"
            size="sm"
            onClick={() => onQuickAdd(product)}
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </LiquidMetalButton>
        </div>
      </div>
    </motion.article>
  );
}
