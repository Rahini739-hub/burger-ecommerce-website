import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowRight, Check, Heart, Tag } from 'lucide-react';
import { AccountView } from './components/AccountView';
import { CatalogView, type SortMode } from './components/CatalogView';
import { CompareView } from './components/CompareView';
import { LiquidMetalButton } from './components/LiquidMetalButton';
import { MarketCartDrawer } from './components/MarketCartDrawer';
import { MarketCheckoutModal } from './components/MarketCheckoutModal';
import { MarketFooter } from './components/MarketFooter';
import { MarketHeader } from './components/MarketHeader';
import { MarketHero } from './components/MarketHero';
import { MarketProductCard } from './components/MarketProductCard';
import { ProductDetailsView } from './components/ProductDetailsView';
import { QuickViewModal } from './components/QuickViewModal';
import { COUPONS, MARKET_CATEGORIES, MARKET_PRODUCTS } from './data/marketplace';
import type {
  CartItem,
  MarketCategoryId,
  MarketProduct,
  PlacedOrder,
  ProductVariant,
  UserProfile,
  ViewMode,
} from './types/market';

const LS_CART = 'ec_market_cart_v3';
const LS_WISHLIST = 'ec_market_wishlist_v3';
const LS_COMPARE = 'ec_market_compare_v3';
const LS_RECENT = 'ec_market_recent_v3';
const LS_USER = 'ec_market_user_v2';
const LS_ORDERS = 'ec_market_orders_v2';
const LS_COUPON = 'ec_market_coupon_v2';

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => readLS(LS_CART, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => readLS(LS_WISHLIST, []));
  const [compareIds, setCompareIds] = useState<string[]>(() => readLS(LS_COMPARE, []));
  const [recentIds, setRecentIds] = useState<string[]>(() => readLS(LS_RECENT, []));
  const [user, setUser] = useState<UserProfile | null>(() => readLS(LS_USER, null));
  const [orders, setOrders] = useState<PlacedOrder[]>(() => readLS(LS_ORDERS, []));
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    readLS(LS_COUPON, null)
  );

  const [view, setView] = useState<ViewMode>('home');
  const [activeCategory, setActiveCategory] = useState<MarketCategoryId | 'all' | 'deals'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState<SortMode>('featured');

  const [activeProduct, setActiveProduct] = useState<MarketProduct | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<MarketProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try { window.localStorage.setItem(LS_CART, JSON.stringify(cartItems)); } catch {}
  }, [cartItems]);
  useEffect(() => {
    try { window.localStorage.setItem(LS_WISHLIST, JSON.stringify(wishlistIds)); } catch {}
  }, [wishlistIds]);
  useEffect(() => {
    try { window.localStorage.setItem(LS_COMPARE, JSON.stringify(compareIds)); } catch {}
  }, [compareIds]);
  useEffect(() => {
    try { window.localStorage.setItem(LS_RECENT, JSON.stringify(recentIds)); } catch {}
  }, [recentIds]);
  useEffect(() => {
    try { window.localStorage.setItem(LS_USER, JSON.stringify(user)); } catch {}
  }, [user]);
  useEffect(() => {
    try { window.localStorage.setItem(LS_ORDERS, JSON.stringify(orders)); } catch {}
  }, [orders]);
  useEffect(() => {
    try { window.localStorage.setItem(LS_COUPON, JSON.stringify(appliedCouponCode)); } catch {}
  }, [appliedCouponCode]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  };

  // Filtered Catalog Products
  const catalogProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MARKET_PRODUCTS.filter((p) => {
      if (activeCategory === 'deals' && !p.flags.dealOfDay && p.discountPercent < 25) return false;
      if (activeCategory !== 'all' && activeCategory !== 'deals' && p.category !== activeCategory) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.rating < minRating) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.shortDesc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'discount') return [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, selectedBrands, minRating, maxPrice, searchQuery, sortBy]);

  // Curated Homepage Collections
  const dealsProducts = useMemo(
    () => MARKET_PRODUCTS.filter((p) => p.flags.dealOfDay).slice(0, 4),
    []
  );
  const trendingProducts = useMemo(
    () => MARKET_PRODUCTS.filter((p) => p.flags.trending && p.image).slice(0, 4),
    []
  );
  const bestSellers = useMemo(
    () => MARKET_PRODUCTS.filter((p) => p.flags.bestSeller).slice(0, 4),
    []
  );
  const newArrivals = useMemo(
    () => MARKET_PRODUCTS.filter((p) => p.flags.newArrival).slice(0, 4),
    []
  );
  const recommendedProducts = useMemo(
    () => MARKET_PRODUCTS.filter((p) => p.flags.recommended).slice(0, 4),
    []
  );
  const recentlyViewed = useMemo(
    () =>
      recentIds
        .map((id) => MARKET_PRODUCTS.find((p) => p.id === id))
        .filter((p): p is MarketProduct => Boolean(p))
        .slice(0, 4),
    [recentIds]
  );

  // Cart Calculations
  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, i) => sum + (i.unitBasePrice + i.selectedVariant.priceDelta) * i.quantity,
        0
      ),
    [cartItems]
  );
  const appliedCoupon = useMemo(
    () => COUPONS.find((c) => c.code === appliedCouponCode) ?? null,
    [appliedCouponCode]
  );
  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.discountPercent) return subtotal * (appliedCoupon.discountPercent / 100);
    if (appliedCoupon.flatOff) return Math.min(subtotal, appliedCoupon.flatOff);
    return 0;
  }, [appliedCoupon, subtotal]);
  const shippingFee = useMemo(() => {
    if (cartItems.length === 0) return 0;
    if (subtotal >= 50) return 0;
    if (appliedCoupon?.freeShipping && subtotal >= appliedCoupon.minOrder) return 0;
    return 7.99;
  }, [cartItems.length, subtotal, appliedCoupon]);
  const tax = Math.max(0, (subtotal - discount) * 0.08);
  const total = Math.max(0, subtotal - discount + shippingFee + tax);
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  // Actions
  const openProductPage = (product: MarketProduct) => {
    setActiveProduct(product);
    setRecentIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 8));
    setView('product');
  };

  const selectCategory = (cat: MarketCategoryId | 'all' | 'deals') => {
    setActiveCategory(cat);
    setView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (
    product: MarketProduct,
    variant: ProductVariant = product.variants[0],
    qty = 1,
    buyNow = false
  ) => {
    const cartKey = `${product.id}__${variant.id}`;
    setCartItems((prev) => {
      const idx = prev.findIndex((i) => i.cartKey === cartKey);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: Math.min(product.stock, item.quantity + qty) } : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          brand: product.brand,
          category: product.category,
          image: product.image,
          unitBasePrice: product.price,
          originalPrice: product.originalPrice,
          selectedVariant: variant,
          quantity: qty,
        },
      ];
    });
    if (buyNow) {
      setCartOpen(false);
      setCheckoutOpen(true);
    } else {
      showToast(`Added ${qty}x ${product.name} to cart`);
    }
  };

  const toggleWishlist = (id: string) => {
    const prod = MARKET_PRODUCTS.find((p) => p.id === id);
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      if (prod) {
        showToast(exists ? `Removed from wishlist` : `Saved ${prod.name}`);
      }
      return exists ? prev.filter((x) => x !== id) : [id, ...prev];
    });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        showToast('Removed from compare list');
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 4) {
        showToast('Compare up to 4 products at a time');
        return prev;
      }
      showToast('Added to product comparison');
      return [...prev, id];
    });
  };

  const handleApplyCoupon = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    const match = COUPONS.find((c) => c.code === code);
    if (!match) {
      setCouponError(`Invalid code "${code}". Try BAZAAR15, SAVE25, or FREESHIP.`);
      return;
    }
    setCouponError(null);
    setAppliedCouponCode(match.code);
    showToast(`Coupon ${match.code} applied!`);
  };

  const handleOrderPlaced = (order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    setAppliedCouponCode(null);
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSelectedBrands([]);
    setMinRating(0);
    setMaxPrice(1000);
    setSortBy('featured');
  };

  const renderSection = (
    title: string,
    subtitle: string,
    products: MarketProduct[],
    ctaCategory?: MarketCategoryId | 'all' | 'deals'
  ) => (
    <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6">
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs text-[#705443]">{subtitle}</p>
          <h2 className="text-2xl sm:text-3xl text-[#2B1E17]">{title}</h2>
        </div>
        {ctaCategory && (
          <button
            type="button"
            onClick={() => selectCategory(ctaCategory)}
            className="inline-flex items-center gap-1 text-xs sm:text-sm text-[#B65335] hover:text-[#8F3E25] underline underline-offset-4 whitespace-nowrap cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((p) => (
          <MarketProductCard
            key={p.id}
            product={p}
            isWishlisted={wishlistIds.includes(p.id)}
            isCompared={compareIds.includes(p.id)}
            onToggleWishlist={toggleWishlist}
            onToggleCompare={toggleCompare}
            onQuickView={setQuickViewProduct}
            onOpenProduct={openProductPage}
            onAddToCart={(prod) => addToCart(prod, prod.variants[0], 1)}
          />
        ))}
      </div>
    </section>
  );

  const wishlistProducts = MARKET_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const compareProducts = MARKET_PRODUCTS.filter((p) => compareIds.includes(p.id));

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col font-marker text-[#2B1E17]">
        <MarketHeader
          activeView={view}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          compareCount={compareIds.length}
          user={user}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => {
            setActiveCategory('all');
            setView('catalog');
          }}
          onSelectCategory={selectCategory}
          onNavigateView={(nextView) => {
            setView(nextView);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectProduct={openProductPage}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          {view === 'home' && (
            <>
              <MarketHero onSelectCategory={selectCategory} />

              {/* 12-Category Directory Cards */}
              <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-4">
                <div className="flex items-end justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs text-[#705443]">Shop By Department</p>
                    <h2 className="text-2xl sm:text-3xl text-[#2B1E17]">12 Curated Categories</h2>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {MARKET_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => selectCategory(cat.id)}
                      className="glass-bark rounded-2xl p-3.5 text-left hover:border-[#B65335] transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <p className="text-sm text-[#f5e9d7] truncate">{cat.shortLabel}</p>
                      <p className="mt-1 text-[10px] text-[#D8C3A5]/70 line-clamp-1">{cat.tagline}</p>
                    </button>
                  ))}
                </div>
              </section>

              {renderSection('Deals of the Day', 'Deep markdowns ending soon', dealsProducts, 'deals')}
              {renderSection('Trending Flagships', 'Top visual drops right now', trendingProducts, 'all')}

              {/* Promotional Coupons Band */}
              <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {COUPONS.map((coupon) => {
                    const isActive = appliedCouponCode === coupon.code;
                    return (
                      <div
                        key={coupon.code}
                        className="glass-bark rounded-2xl p-5 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="inline-flex items-center gap-1.5 text-xs text-[#B65335]">
                            <Tag className="w-3.5 h-3.5" />
                            <span>{coupon.code}</span>
                          </div>
                          <h3 className="mt-1 text-lg text-[#f5e9d7] truncate">{coupon.title}</h3>
                          <p className="mt-0.5 text-[11px] text-[#D8C3A5]/75">{coupon.description}</p>
                        </div>
                        <LiquidMetalButton
                          variant={isActive ? 'rust' : 'silver'}
                          size="sm"
                          onClick={() => handleApplyCoupon(coupon.code)}
                        >
                          {isActive ? <Check className="w-3.5 h-3.5" /> : null}
                          <span>{isActive ? 'Applied' : 'Apply'}</span>
                        </LiquidMetalButton>
                      </div>
                    );
                  })}
                </div>
              </section>

              {renderSection('Best Sellers', 'Most ordered by our community', bestSellers, 'all')}
              {renderSection('New Arrivals', 'Freshly stocked across departments', newArrivals, 'all')}
              {renderSection('Recommended For You', 'Hand-picked pairings', recommendedProducts, 'all')}

              {recentlyViewed.length > 0 &&
                renderSection('Recently Viewed', 'Pick up where you left off', recentlyViewed)}
            </>
          )}

          {view === 'catalog' && (
            <CatalogView
              products={catalogProducts}
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              selectedBrands={selectedBrands}
              minRating={minRating}
              maxPrice={maxPrice}
              sortBy={sortBy}
              wishlistIds={wishlistIds}
              compareIds={compareIds}
              onCategoryChange={setActiveCategory}
              onToggleBrand={(brand) =>
                setSelectedBrands((prev) =>
                  prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
                )
              }
              onMinRatingChange={setMinRating}
              onMaxPriceChange={setMaxPrice}
              onSortChange={setSortBy}
              onResetFilters={resetFilters}
              onToggleWishlist={toggleWishlist}
              onToggleCompare={toggleCompare}
              onQuickView={setQuickViewProduct}
              onOpenProduct={openProductPage}
              onAddToCart={(p) => addToCart(p, p.variants[0], 1)}
            />
          )}

          {view === 'product' && activeProduct && (
            <ProductDetailsView
              product={activeProduct}
              relatedProducts={MARKET_PRODUCTS.filter(
                (p) => p.id !== activeProduct.id && (p.category === activeProduct.category || p.flags.recommended)
              ).slice(0, 4)}
              isWishlisted={wishlistIds.includes(activeProduct.id)}
              isCompared={compareIds.includes(activeProduct.id)}
              wishlistIds={wishlistIds}
              compareIds={compareIds}
              onBack={() => setView('catalog')}
              onToggleWishlist={toggleWishlist}
              onToggleCompare={toggleCompare}
              onAddToCart={addToCart}
              onOpenProduct={openProductPage}
              onQuickView={setQuickViewProduct}
            />
          )}

          {view === 'wishlist' && (
            <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6">
              <div className="mb-6">
                <p className="text-xs text-[#705443]">Saved Items</p>
                <h1 className="text-3xl sm:text-4xl text-[#2B1E17]">
                  Your Wishlist ({wishlistProducts.length})
                </h1>
              </div>
              {wishlistProducts.length === 0 ? (
                <div className="glass-bark rounded-[28px] p-12 text-center">
                  <div className="w-16 h-16 rounded-2xl glass-bark-soft flex items-center justify-center text-[#D8C3A5] mx-auto mb-4">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl text-[#f5e9d7]">Your wishlist is empty</h2>
                  <p className="mt-2 text-sm text-[#D8C3A5]/80">
                    Tap the heart icon on any item to save it for later.
                  </p>
                  <div className="mt-6">
                    <LiquidMetalButton variant="silver" onClick={() => selectCategory('all')}>
                      Explore Marketplace
                    </LiquidMetalButton>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {wishlistProducts.map((p) => (
                    <MarketProductCard
                      key={p.id}
                      product={p}
                      isWishlisted
                      isCompared={compareIds.includes(p.id)}
                      onToggleWishlist={toggleWishlist}
                      onToggleCompare={toggleCompare}
                      onQuickView={setQuickViewProduct}
                      onOpenProduct={openProductPage}
                      onAddToCart={(prod) => addToCart(prod, prod.variants[0], 1)}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {view === 'compare' && (
            <CompareView
              products={compareProducts}
              onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
              onClearAll={() => setCompareIds([])}
              onAddToCart={(p) => addToCart(p, p.variants[0], 1)}
              onOpenProduct={openProductPage}
              onExplore={() => selectCategory('all')}
            />
          )}

          {view === 'account' && (
            <AccountView
              user={user}
              orders={orders}
              wishlistCount={wishlistIds.length}
              onLogin={(profile) => {
                setUser(profile);
                showToast(`Signed in as ${profile.name}`);
              }}
              onLogout={() => {
                setUser(null);
                showToast('Signed out');
              }}
              onUpdateProfile={(updated) => {
                setUser(updated);
                showToast('Profile saved');
              }}
              onExplore={() => selectCategory('all')}
            />
          )}
        </main>

        <MarketFooter onSelectCategory={selectCategory} onNavigateView={setView} />

        {/* Modals & Drawers */}
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onOpenFullPage={openProductPage}
          onAddToCart={(p, v, q) => addToCart(p, v, q, false)}
        />

        <MarketCartDrawer
          isOpen={cartOpen}
          items={cartItems}
          subtotal={subtotal}
          discount={discount}
          shippingFee={shippingFee}
          tax={tax}
          total={total}
          appliedCoupon={appliedCoupon}
          couponError={couponError}
          onClose={() => setCartOpen(false)}
          onUpdateQty={(cartKey, delta) =>
            setCartItems((prev) =>
              prev
                .map((i) => (i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i))
                .filter((i) => i.quantity > 0)
            )
          }
          onRemoveItem={(cartKey) =>
            setCartItems((prev) => prev.filter((i) => i.cartKey !== cartKey))
          }
          onApplyCoupon={handleApplyCoupon}
          onRemoveCoupon={() => {
            setAppliedCouponCode(null);
            setCouponError(null);
          }}
          onCheckout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
        />

        <MarketCheckoutModal
          isOpen={checkoutOpen}
          user={user}
          items={cartItems}
          subtotal={subtotal}
          discount={discount}
          shippingFee={shippingFee}
          tax={tax}
          total={total}
          couponCode={appliedCoupon?.code}
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={handleOrderPlaced}
          onViewOrders={() => setView('account')}
        />

        {/* Toast Feedback */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] glass-bark-deep rounded-2xl px-5 py-3 text-sm text-[#f5e9d7] border border-[#B65335]/60 whitespace-nowrap max-w-[92vw] truncate"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
