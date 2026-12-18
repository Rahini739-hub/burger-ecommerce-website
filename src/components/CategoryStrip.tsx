import { motion } from 'framer-motion';
import { CATEGORY_ITEMS } from '../data/menu';
import type { CategoryId } from '../types/menu';

interface CategoryStripProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  counts: Record<CategoryId, number>;
}

export function CategoryStrip({
  activeCategory,
  onSelectCategory,
  counts,
}: CategoryStripProps) {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
      role="tablist"
      aria-label="Filter menu by category"
    >
      {CATEGORY_ITEMS.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(cat.id)}
            className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isActive
                ? 'text-[#fff7ec]'
                : 'text-[#2B1E17] hover:text-[#221712] bg-[#705443]/15 hover:bg-[#705443]/25'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeCategoryIndicator"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#B65335] shadow-[0_6px_16px_-6px_rgba(143,59,34,0.65)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{cat.label}</span>
              <span
                className={`text-[11px] tabular-nums ${
                  isActive ? 'text-[#fff7ec]/80' : 'text-[#705443]'
                }`}
              >
                {counts[cat.id] ?? 0}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
