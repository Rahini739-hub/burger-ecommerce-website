import { useEffect, useState } from 'react';
import type { MarketCategoryId } from '../types/market';

interface MarketVisualProps {
  image: string;
  alt: string;
  category: MarketCategoryId;
  brand?: string;
  className?: string;
  imgClassName?: string;
}

const FALLBACK_BY_CATEGORY: Record<MarketCategoryId, string> = {
  electronics: '/src/assets/images/prod_headphones_bark_1797620772350.jpg',
  mobiles: '/src/assets/images/prod_smartphone_rust_1797620773121.jpg',
  fashion: '/src/assets/images/prod_chore_coat_1797621134616.jpg',
  'womens-fashion': '/src/assets/images/prod_linen_trench_1797621132321.jpg',
  shoes: '/src/assets/images/prod_sneakers_sand_1797620771815.jpg',
  'home-furniture': '/src/assets/images/prod_oak_chair_1797621133153.jpg',
  beauty: '/src/assets/images/prod_face_serum_1797621133683.jpg',
  watches: '/src/assets/images/prod_watch_chrono_1797620772996.jpg',
  grocery: '/src/assets/images/drink_spiced_espresso_1797613452050.jpg',
  books: '/src/assets/images/prod_arch_book_1797621136382.jpg',
  sports: '/src/assets/images/prod_cork_mat_1797621136833.jpg',
  kitchen: '/src/assets/images/prod_espresso_maker_1797620774100.jpg',
};

const UNIVERSAL_FALLBACK = '/src/assets/images/market_hero_tech_1797620771168.jpg';

export function MarketVisual({
  image,
  alt,
  category,
  className = '',
  imgClassName = '',
}: MarketVisualProps) {
  const [src, setSrc] = useState(image);

  useEffect(() => {
    setSrc(image);
  }, [image]);

  const handleImageError = () => {
    const categoryFallback = FALLBACK_BY_CATEGORY[category];
    if (src !== categoryFallback) {
      setSrc(categoryFallback);
    } else if (src !== UNIVERSAL_FALLBACK) {
      setSrc(UNIVERSAL_FALLBACK);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-[#2B1E17] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={handleImageError}
        className={`w-full h-full object-cover object-center ${imgClassName}`}
      />
    </div>
  );
}
