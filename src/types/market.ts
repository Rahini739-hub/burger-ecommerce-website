export type MarketCategoryId =
  | 'electronics'
  | 'mobiles'
  | 'fashion'
  | 'womens-fashion'
  | 'shoes'
  | 'home-furniture'
  | 'beauty'
  | 'watches'
  | 'grocery'
  | 'books'
  | 'sports'
  | 'kitchen';

export type ViewMode =
  | 'home'
  | 'catalog'
  | 'product'
  | 'wishlist'
  | 'compare'
  | 'account';

export interface MarketCategory {
  id: MarketCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MarketProduct {
  id: string;
  name: string;
  brand: string;
  category: MarketCategoryId;
  shortDesc: string;
  description: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviews: number;
  stock: number;
  seller: string;
  warranty: string;
  deliveryDays: string;
  image: string;
  variants: ProductVariant[];
  highlights: string[];
  specs: Record<string, string>;
  flags: {
    trending?: boolean;
    bestSeller?: boolean;
    newArrival?: boolean;
    dealOfDay?: boolean;
    recommended?: boolean;
  };
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  brand: string;
  category: MarketCategoryId;
  image: string;
  unitBasePrice: number;
  originalPrice: number;
  selectedVariant: ProductVariant;
  quantity: number;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  discountPercent?: number;
  flatOff?: number;
  freeShipping?: boolean;
  minOrder: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  memberSince: string;
}

export type PaymentMethod = 'card' | 'upi' | 'wallet' | 'cod';

export interface PlacedOrder {
  orderId: string;
  placedAt: string;
  status: 'Confirmed' | 'Processing' | 'Shipped';
  eta: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  couponCode?: string;
  shipping: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    paymentMethod: PaymentMethod;
  };
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  highlight: string;
  subcopy: string;
  ctaLabel: string;
  targetCategory: MarketCategoryId | 'deals';
  image: string;
  discountNote: string;
}
