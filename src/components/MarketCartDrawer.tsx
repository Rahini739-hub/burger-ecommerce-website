import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingCart, Tag, Trash2, X } from 'lucide-react';
import { formatMoneyExact } from '../data/marketplace';
import type { CartItem, Coupon } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';
import { MarketVisual } from './MarketVisual';

interface MarketCartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  appliedCoupon: Coupon | null;
  couponError: string | null;
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onApplyCoupon: (code: string) => void;
  onRemoveCoupon: () => void;
  onCheckout: () => void;
}

export function MarketCartDrawer({
  isOpen,
  items,
  subtotal,
  discount,
  shippingFee,
  tax,
  total,
  appliedCoupon,
  couponError,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onRemoveCoupon,
  onCheckout,
}: MarketCartDrawerProps) {
  const [inputCode, setInputCode] = useState('');
  const freeThreshold = 50;
  const remaining = Math.max(0, freeThreshold - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#1b120d]/72 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full glass-bark-deep flex flex-col border-l border-[#D8C3A5]/20"
          >
            <div className="px-6 py-5 border-b border-[#D8C3A5]/15 flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-[#f5e9d7]">Shopping Cart</h2>
                <p className="text-xs text-[#D8C3A5]/70 tabular-nums">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} items ready
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="w-10 h-10 rounded-xl border border-[#D8C3A5]/20 flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#705443]/22 border-b border-[#D8C3A5]/12">
                <p className="text-xs text-[#D8C3A5] mb-1.5">
                  {shippingFee === 0
                    ? 'Free express shipping unlocked!'
                    : `Add ${formatMoneyExact(remaining)} more for free express shipping.`}
                </p>
                <div className="h-1.5 w-full rounded-full bg-[#221712] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#B65335] transition-all duration-300"
                    style={{
                      width: `${
                        shippingFee === 0 ? 100 : Math.min(100, (subtotal / freeThreshold) * 100)
                      }%`,
                    }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 rounded-2xl glass-bark-soft flex items-center justify-center text-[#D8C3A5] mb-4">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl text-[#f5e9d7]">Your cart is empty</h3>
                  <p className="mt-2 text-sm text-[#D8C3A5]/75 max-w-[26ch]">
                    Explore 12 departments to fill your basket with deals.
                  </p>
                  <div className="mt-6">
                    <LiquidMetalButton variant="silver" onClick={onClose}>
                      Continue Shopping
                    </LiquidMetalButton>
                  </div>
                </div>
              ) : (
                items.map((item) => {
                  const unit = item.unitBasePrice + item.selectedVariant.priceDelta;
                  return (
                    <div
                      key={item.cartKey}
                      className="flex gap-3.5 pb-4 border-b border-[#D8C3A5]/14"
                    >
                      <MarketVisual
                        image={item.image}
                        alt={item.name}
                        category={item.category}
                        brand={item.brand}
                        className="w-20 h-20 rounded-xl shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm text-[#f5e9d7] truncate">{item.name}</h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#D8C3A5]/55 hover:text-[#B65335] cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#D8C3A5]/68 truncate">
                          {item.brand} · {item.selectedVariant.label}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 rounded-lg bg-[#705443]/30 border border-[#D8C3A5]/15 px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, -1)}
                              aria-label="Decrease quantity"
                              className="w-6 h-6 rounded flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/50 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs text-[#f5e9d7] tabular-nums min-w-[16px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, 1)}
                              aria-label="Increase quantity"
                              className="w-6 h-6 rounded flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/50 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm text-[#f5e9d7] tabular-nums">
                            {formatMoneyExact(unit * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#D8C3A5]/15 bg-[#221712]/90 space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (inputCode.trim()) {
                      onApplyCoupon(inputCode.trim().toUpperCase());
                      setInputCode('');
                    }
                  }}
                  className="space-y-1.5"
                >
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#B65335]/20 border border-[#B65335]/50 text-xs text-[#f5e9d7]">
                      <span className="inline-flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-[#B65335]" />
                        {appliedCoupon.code} — {appliedCoupon.title}
                      </span>
                      <button
                        type="button"
                        onClick={onRemoveCoupon}
                        className="text-[#D8C3A5] hover:text-white underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value)}
                        placeholder="Coupon: BAZAAR15, SAVE25"
                        aria-label="Coupon code"
                        className="flex-1 rounded-xl bg-[#2B1E17] border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl text-xs bg-[#705443] hover:bg-[#B65335] text-white cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {couponError && <p className="text-[11px] text-[#e58968]">{couponError}</p>}
                </form>

                <div className="space-y-1.5 text-xs sm:text-sm text-[#D8C3A5]/85">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#f5e9d7]">{formatMoneyExact(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#e58968]">
                      <span>Coupon Discount</span>
                      <span className="tabular-nums">-{formatMoneyExact(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Express Shipping</span>
                    <span className="tabular-nums text-[#f5e9d7]">
                      {shippingFee === 0 ? 'Free' : formatMoneyExact(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Tax (8%)</span>
                    <span className="tabular-nums text-[#f5e9d7]">{formatMoneyExact(tax)}</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#D8C3A5]/15 text-lg text-[#f5e9d7]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatMoneyExact(total)}</span>
                  </div>
                </div>

                <LiquidMetalButton variant="rust" size="lg" fullWidth onClick={onCheckout}>
                  Proceed to Checkout · {formatMoneyExact(total)}
                </LiquidMetalButton>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
