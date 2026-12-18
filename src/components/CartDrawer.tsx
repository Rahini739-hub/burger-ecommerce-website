import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { formatCurrency } from '../data/menu';
import type { CartItem, PromoCode } from '../types/menu';
import { DishVisual } from './DishVisual';
import { LiquidMetalButton } from './LiquidMetalButton';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  appliedPromo: PromoCode | null;
  promoError: string | null;
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onApplyPromoCode: (code: string) => void;
  onRemovePromo: () => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  subtotal,
  discount,
  deliveryFee,
  tax,
  total,
  appliedPromo,
  promoError,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromoCode,
  onRemovePromo,
  onCheckout,
}: CartDrawerProps) {
  const [codeInput, setCodeInput] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const freeDeliveryThreshold = 35;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#1b120d]/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full glass-bark-deep flex flex-col border-l border-[#D8C3A5]/20"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D8C3A5]/15 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl text-[#f5e9d7]">Your Bag</h2>
                <p className="text-xs text-[#D8C3A5]/70 tabular-nums">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} items selected
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="w-10 h-10 rounded-xl border border-[#D8C3A5]/20 flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#705443]/22 border-b border-[#D8C3A5]/12">
                <p className="text-xs text-[#D8C3A5] mb-1.5">
                  {remainingForFree === 0 || deliveryFee === 0
                    ? 'Free delivery unlocked for this order.'
                    : `Add ${formatCurrency(remainingForFree)} more for free delivery.`}
                </p>
                <div className="h-1.5 w-full rounded-full bg-[#221712] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#B65335] transition-all duration-300"
                    style={{
                      width: `${
                        deliveryFee === 0
                          ? 100
                          : Math.min(100, (subtotal / freeDeliveryThreshold) * 100)
                      }%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Items List or Empty State */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-2xl glass-bark-soft flex items-center justify-center text-[#D8C3A5] mb-4">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl text-[#f5e9d7]">Your bag is empty</h3>
                  <p className="mt-2 text-sm text-[#D8C3A5]/75 max-w-[26ch]">
                    Pick a smash burger, hearth pie, or cold brew tonic to get started.
                  </p>
                  <div className="mt-6">
                    <LiquidMetalButton variant="silver" onClick={onClose}>
                      Continue Shopping
                    </LiquidMetalButton>
                  </div>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => {
                    const unitTotal =
                      item.unitBasePrice +
                      item.selectedOption.priceDelta +
                      item.selectedAddOns.reduce((a, b) => a + b.price, 0);
                    return (
                      <motion.div
                        key={item.cartKey}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="flex gap-3.5 pb-4 border-b border-[#D8C3A5]/14"
                      >
                        <DishVisual
                          image={item.image}
                          alt={item.name}
                          variant={item.artVariant}
                          className="w-20 h-20 rounded-xl shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm text-[#f5e9d7] truncate">{item.name}</h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.cartKey)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#D8C3A5]/55 hover:text-[#B65335] transition-colors cursor-pointer shrink-0 p-0.5"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="text-[11px] text-[#D8C3A5]/70 mt-0.5 truncate">
                            {item.selectedOption.label}
                          </p>
                          {item.selectedAddOns.length > 0 && (
                            <p className="text-[11px] text-[#D8C3A5]/60 truncate">
                              + {item.selectedAddOns.map((a) => a.label).join(', ')}
                            </p>
                          )}
                          {item.note && (
                            <p className="text-[11px] text-[#B65335] truncate mt-0.5">
                              Note: {item.note}
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-2 rounded-lg bg-[#705443]/30 border border-[#D8C3A5]/15 px-1.5 py-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.cartKey, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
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
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-6 h-6 rounded flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/50 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="text-sm text-[#f5e9d7] tabular-nums">
                              {formatCurrency(unitTotal * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#D8C3A5]/15 bg-[#221712]/90 space-y-4">
                {/* Promo Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (codeInput.trim()) {
                      onApplyPromoCode(codeInput.trim().toUpperCase());
                      setCodeInput('');
                    }
                  }}
                  className="space-y-1.5"
                >
                  {appliedPromo ? (
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#B65335]/20 border border-[#B65335]/50 text-xs text-[#f5e9d7]">
                      <span className="inline-flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-[#B65335]" />
                        {appliedPromo.code} — {appliedPromo.label}
                      </span>
                      <button
                        type="button"
                        onClick={onRemovePromo}
                        className="text-[#D8C3A5] hover:text-white underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        placeholder="Promo code (try MOOD15)"
                        aria-label="Promo code"
                        className="flex-1 rounded-xl bg-[#2B1E17] border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl text-xs bg-[#705443] hover:bg-[#B65335] text-[#f5e9d7] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {promoError && (
                    <p className="text-[11px] text-[#e07d5c]">{promoError}</p>
                  )}
                </form>

                {/* Price Breakdown */}
                <div className="space-y-1.5 text-xs sm:text-sm text-[#D8C3A5]/85">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#f5e9d7]">{formatCurrency(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#e07d5c]">
                      <span>Offer Discount</span>
                      <span className="tabular-nums">-{formatCurrency(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="tabular-nums text-[#f5e9d7]">
                      {deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Tax (8%)</span>
                    <span className="tabular-nums text-[#f5e9d7]">{formatCurrency(tax)}</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#D8C3A5]/15 text-base sm:text-lg text-[#f5e9d7]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatCurrency(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <LiquidMetalButton
                    variant="rust"
                    size="lg"
                    fullWidth
                    onClick={onCheckout}
                  >
                    <span>Checkout · {formatCurrency(total)}</span>
                  </LiquidMetalButton>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs text-[#D8C3A5]/80 hover:text-[#f5e9d7] py-1 cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
