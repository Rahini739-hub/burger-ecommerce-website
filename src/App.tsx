import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2, RotateCcw, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CategoryStrip } from './components/CategoryStrip';
import { CheckoutModal } from './components/CheckoutModal';
import { DishVisual } from './components/DishVisual';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OffersBanner } from './components/OffersBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS, PROMO_CODES, formatCurrency } from './data/menu';
import type {
  AddOnItem,
  CartItem,
  CategoryId,
  CustomizationChoice,
  PlacedOrder,
  Product,
} from './types/menu';

const STORAGE_CART_KEY = 'ember_crumb_cart_v1';
const STORAGE_SAVED_KEY = 'ember_crumb_saved_v1';
const STORAGE_PROMO_KEY = 'ember_crumb_promo_v1';

type SortOption = 'featured' | 'rating' | 'price_asc' | 'price_desc';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadJson<CartItem[]>(STORAGE_CART_KEY, [])
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_SAVED_KEY, [])
  );
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(() =>
    loadJson<string | null>(STORAGE_PROMO_KEY, null)
  );

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);

  const toastTimer = useRef<number | null>(null);
  const menuRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota failures
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota failures
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROMO_KEY, JSON.stringify(appliedPromoCode));
    } catch {
      // ignore storage quota failures
    }
  }, [appliedPromoCode]);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const categoryCounts = useMemo<Record<CategoryId, number>>(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      burgers: 0,
      pizza: 0,
      sandwiches: 0,
      pasta: 0,
      drinks: 0,
      desserts: 0,
      saved: savedIds.length,
    };
    for (const product of PRODUCTS) {
      counts[product.category] += 1;
    }
    return counts;
  }, [savedIds.length]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (activeCategory === 'saved') {
        if (!savedIds.includes(product.id)) return false;
      } else if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q) ||
        product.tastingNotes.some((note) => note.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'price_asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, searchQuery, savedIds, sortBy]);

  const trendingProducts = useMemo(
    () => PRODUCTS.filter((p) => p.trending && p.image).slice(0, 3),
    []
  );

  // Cart Calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const unitTotal =
        item.unitBasePrice +
        item.selectedOption.priceDelta +
        item.selectedAddOns.reduce((a, b) => a + b.price, 0);
      return sum + unitTotal * item.quantity;
    }, 0);
  }, [cartItems]);

  const appliedPromo = useMemo(
    () => PROMO_CODES.find((p) => p.code === appliedPromoCode) ?? null,
    [appliedPromoCode]
  );

  const discount = useMemo(() => {
    if (!appliedPromo || !appliedPromo.discountPercent) return 0;
    if (appliedPromo.minSubtotal && subtotal < appliedPromo.minSubtotal) return 0;
    return subtotal * (appliedPromo.discountPercent / 100);
  }, [appliedPromo, subtotal]);

  const deliveryFee = useMemo(() => {
    if (cartItems.length === 0) return 0;
    if (subtotal >= 35) return 0;
    if (
      appliedPromo?.freeDelivery &&
      (!appliedPromo.minSubtotal || subtotal >= appliedPromo.minSubtotal)
    ) {
      return 0;
    }
    return 4.99;
  }, [cartItems.length, subtotal, appliedPromo]);

  const tax = Math.max(0, (subtotal - discount) * 0.08);
  const total = Math.max(0, subtotal - discount + deliveryFee + tax);
  const totalItemsCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavigate = (section: 'home' | 'menu' | 'offers' | 'saved') => {
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'offers') {
      document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'saved') {
      setActiveCategory('saved');
      scrollToMenu();
    } else {
      scrollToMenu();
    }
  };

  const handleToggleSave = (id: string) => {
    const product = PRODUCTS.find((p) => p.id === id);
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      if (product) {
        showToast(exists ? `Removed ${product.name} from saved` : `Saved ${product.name}`);
      }
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const addItemToCart = (
    product: Product,
    option: CustomizationChoice,
    addOns: AddOnItem[],
    quantity: number,
    note = '',
    openCheckout = false
  ) => {
    const sortedAddOnIds = [...addOns].map((a) => a.id).sort().join(',');
    const trimmedNote = note.trim();
    const cartKey = `${product.id}__${option.id}__${sortedAddOnIds}__${trimmedNote}`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartKey === cartKey);
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          artVariant: product.artVariant,
          unitBasePrice: product.price,
          selectedOption: option,
          selectedAddOns: addOns,
          quantity,
          note: trimmedNote || undefined,
        },
      ];
    });

    setSelectedProduct(null);
    if (openCheckout) {
      setCartOpen(false);
      setCheckoutOpen(true);
    } else {
      showToast(`Added ${quantity}x ${product.name} to bag`);
    }
  };

  const handleQuickAdd = (product: Product) => {
    addItemToCart(product, product.customization.options[0], [], 1, '', false);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleApplyPromoCode = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    const match = PROMO_CODES.find((p) => p.code === code);
    if (!match) {
      setPromoError(`Code "${code}" not found. Try MOOD15 or EMBERFREE.`);
      return;
    }
    setPromoError(null);
    setAppliedPromoCode(match.code);
    showToast(`Offer ${match.code} applied to your bag`);
  };

  const handleOrderPlaced = (order: PlacedOrder) => {
    setLastOrder(order);
    setCartItems([]);
    setAppliedPromoCode(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col text-[#2B1E17] font-marker">
        <Header
          cartCount={totalItemsCount}
          savedCount={savedIds.length}
          onOpenCart={() => setCartOpen(true)}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          <HeroSection
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={scrollToMenu}
            onExploreMenu={scrollToMenu}
            spotlightProduct={PRODUCTS[0]}
            onOpenProduct={setSelectedProduct}
          />

          {/* Recent Order Confirmation Banner if user just placed one */}
          <AnimatePresence>
            {lastOrder && !checkoutOpen && (
              <motion.section
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pb-2"
              >
                <div className="glass-bark rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-sm text-[#f5e9d7]">
                    <CheckCircle2 className="w-5 h-5 text-[#B65335] shrink-0" />
                    <span>
                      Last order #{lastOrder.orderId} confirmed ({formatCurrency(lastOrder.total)}) — ETA {lastOrder.eta}.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLastOrder(null)}
                    className="text-xs text-[#D8C3A5]/80 hover:text-white self-end sm:self-auto cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Offers Section */}
          <OffersBanner
            appliedPromoCode={appliedPromoCode}
            onApplyPromo={handleApplyPromoCode}
          />

          {/* Trending Plates Horizontal Trio */}
          <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs text-[#705443] tracking-wider">Most Ordered Tonight</p>
                <h2 className="text-2xl sm:text-3xl text-[#2B1E17]">Trending Plates</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSortBy('rating');
                  scrollToMenu();
                }}
                className="text-xs sm:text-sm text-[#B65335] hover:text-[#8F3E25] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                See Top Rated →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {trendingProducts.map((dish) => (
                <motion.button
                  key={dish.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setSelectedProduct(dish)}
                  className="glass-bark rounded-2xl p-3 flex items-center gap-4 text-left cursor-pointer group"
                >
                  <DishVisual
                    image={dish.image}
                    alt={dish.name}
                    variant={dish.artVariant}
                    className="w-24 h-24 rounded-xl shrink-0"
                    imgClassName="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="min-w-0 flex-1 pr-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#D8C3A5]/80">
                      <Star className="w-3 h-3 fill-[#B65335] text-[#B65335]" />
                      <span className="tabular-nums">{dish.rating.toFixed(1)}</span>
                      <span>·</span>
                      <span>{dish.prepTime}</span>
                    </div>
                    <h3 className="mt-1 text-base text-[#f5e9d7] truncate group-hover:text-[#D8C3A5]">
                      {dish.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B65335] tabular-nums">
                      {formatCurrency(dish.price)}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>

          {/* Complete Product Catalog Section */}
          <section
            ref={menuRef}
            id="menu"
            className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-6 scroll-mt-24"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs text-[#705443] tracking-wider">Fresh Off The Hearth</p>
                <h2 className="text-3xl sm:text-4xl text-[#2B1E17]">
                  {activeCategory === 'saved'
                    ? 'Saved Favorites'
                    : activeCategory === 'all'
                      ? 'Explore Our Menu'
                      : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
                </h2>
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 sm:w-60">
                  <Search className="w-4 h-4 text-[#705443] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter dishes..."
                    aria-label="Filter menu dishes"
                    className="w-full rounded-xl bg-[#E4D4BC] border border-[#705443]/30 pl-10 pr-8 py-2.5 text-sm text-[#2B1E17] placeholder:text-[#705443]/70 focus:outline-none focus:border-[#B65335]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear filter"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#705443] hover:text-[#2B1E17] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="relative flex items-center">
                  <SlidersHorizontal className="w-4 h-4 text-[#705443] absolute left-3.5 pointer-events-none" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort menu"
                    className="w-full sm:w-auto rounded-xl bg-[#E4D4BC] border border-[#705443]/30 pl-10 pr-8 py-2.5 text-sm text-[#2B1E17] focus:outline-none focus:border-[#B65335] cursor-pointer"
                  >
                    <option value="featured">Featured Order</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mb-8">
              <CategoryStrip
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                counts={categoryCounts}
              />
            </div>

            {/* Catalog Grid */}
            {filteredProducts.length === 0 ? (
              <div className="glass-bark rounded-[28px] p-12 text-center">
                <h3 className="text-2xl text-[#f5e9d7]">
                  {activeCategory === 'saved'
                    ? 'No saved favorites yet'
                    : 'No dishes match that search'}
                </h3>
                <p className="mt-2 text-sm text-[#D8C3A5]/78 max-w-md mx-auto">
                  {activeCategory === 'saved'
                    ? 'Tap the heart icon on any plate to keep it ready for your next craving.'
                    : 'Try clearing your search filter or picking another kitchen category.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B65335] text-[#fff6ea] text-sm hover:bg-[#8F3E25] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Filters</span>
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isSaved={savedIds.includes(product.id)}
                      onToggleSave={handleToggleSave}
                      onOpenDetail={setSelectedProduct}
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </section>
        </main>

        <Footer
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            scrollToMenu();
          }}
          onScrollToOffers={() =>
            document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        {/* Product Detail Customization Modal */}
        <ProductDetailModal
          product={selectedProduct}
          isSaved={selectedProduct ? savedIds.includes(selectedProduct.id) : false}
          onClose={() => setSelectedProduct(null)}
          onToggleSave={handleToggleSave}
          onAddToCart={addItemToCart}
        />

        {/* Shopping Bag Slide-Over Drawer */}
        <CartDrawer
          isOpen={cartOpen}
          items={cartItems}
          subtotal={subtotal}
          discount={discount}
          deliveryFee={deliveryFee}
          tax={tax}
          total={total}
          appliedPromo={appliedPromo}
          promoError={promoError}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onApplyPromoCode={handleApplyPromoCode}
          onRemovePromo={() => {
            setAppliedPromoCode(null);
            setPromoError(null);
          }}
          onCheckout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
        />

        {/* Checkout Flow & Order Confirmation Modal */}
        <CheckoutModal
          isOpen={checkoutOpen}
          items={cartItems}
          subtotal={subtotal}
          discount={discount}
          deliveryFee={deliveryFee}
          tax={tax}
          total={total}
          promoCode={appliedPromo?.code}
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={handleOrderPlaced}
        />

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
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
