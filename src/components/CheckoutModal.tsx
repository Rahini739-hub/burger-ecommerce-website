import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  Smartphone,
  X,
} from 'lucide-react';
import { formatCurrency } from '../data/menu';
import type {
  CartItem,
  CheckoutFormData,
  PaymentMethod,
  PlacedOrder,
} from '../types/menu';
import { LiquidMetalButton } from './LiquidMetalButton';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  promoCode?: string;
  onClose: () => void;
  onOrderPlaced: (order: PlacedOrder) => void;
}

const initialForm: CheckoutFormData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  instructions: '',
  paymentMethod: 'card',
  cardNumber: '4242 4242 4242 4242',
  cardExpiry: '09/28',
  cardCvc: '424',
};

export function CheckoutModal({
  isOpen,
  items,
  subtotal,
  discount,
  deliveryFee,
  tax,
  total,
  promoCode,
  onClose,
  onOrderPlaced,
}: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormData>(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setSubmitting(false);
    } else {
      setConfirmedOrder(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, submitting, onClose]);

  const updateField = <K extends keyof CheckoutFormData>(
    key: K,
    val: CheckoutFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      setError('Please complete your name, phone number, street address, and city.');
      return;
    }
    if (form.email && !form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.paymentMethod === 'card' && form.cardNumber.replace(/\s+/g, '').length < 12) {
      setError('Please enter a valid demo card number.');
      return;
    }

    setError(null);
    setSubmitting(true);

    window.setTimeout(() => {
      const idNum = Math.floor(1000 + Math.random() * 8999);
      const order: PlacedOrder = {
        orderId: `EC-${idNum}`,
        placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        eta: '25 – 32 min',
        items: [...items],
        subtotal,
        discount,
        deliveryFee,
        tax,
        total,
        promoApplied: promoCode,
        customer: { ...form },
      };
      setSubmitting(false);
      setConfirmedOrder(order);
      onOrderPlaced(order);
    }, 850);
  };

  const paymentOptions: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
    { id: 'card', label: 'Card (Demo)', icon: CreditCard },
    { id: 'digital', label: 'Quick Pay', icon: Smartphone },
    { id: 'cod', label: 'Cash on Drop', icon: Banknote },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1b120d]/82 backdrop-blur-sm"
          onClick={submitting ? undefined : onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-bark-deep w-full max-w-4xl max-h-[92vh] rounded-[28px] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D8C3A5]/15 flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-[#f5e9d7]">
                  {confirmedOrder ? 'Order Confirmed!' : 'Checkout'}
                </h2>
                <p className="text-xs text-[#D8C3A5]/70">
                  {confirmedOrder
                    ? `Receipt #${confirmedOrder.orderId} · Placed at ${confirmedOrder.placedAt}`
                    : 'Demo checkout — no real card is charged.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                aria-label="Close checkout"
                className="w-10 h-10 rounded-xl border border-[#D8C3A5]/20 flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmedOrder ? (
              <div className="p-6 sm:p-10 overflow-y-auto flex-1 flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-20 h-20 rounded-full bg-[#B65335]/20 border border-[#B65335] flex items-center justify-center text-[#B65335] mb-5"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>

                <h3 className="text-2xl sm:text-3xl text-[#f5e9d7]">
                  Fire&apos;s On, {confirmedOrder.customer.fullName.split(' ')[0]}!
                </h3>
                <p className="mt-2 text-sm text-[#D8C3A5]/85 max-w-md">
                  Your dishes are being prepared fresh and headed to{' '}
                  {confirmedOrder.customer.address}, {confirmedOrder.customer.city}.
                </p>

                <div className="mt-6 w-full max-w-lg rounded-2xl bg-[#705443]/22 border border-[#D8C3A5]/15 p-5 text-left space-y-3">
                  <div className="flex justify-between text-xs text-[#D8C3A5]/80">
                    <span>Order Reference</span>
                    <span className="text-[#f5e9d7] tabular-nums">#{confirmedOrder.orderId}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#D8C3A5]/80">
                    <span>Estimated Arrival</span>
                    <span className="text-[#B65335]">{confirmedOrder.eta}</span>
                  </div>
                  <div className="pt-3 border-t border-[#D8C3A5]/15 space-y-2">
                    {confirmedOrder.items.map((item) => {
                      const itemPrice =
                        (item.unitBasePrice +
                          item.selectedOption.priceDelta +
                          item.selectedAddOns.reduce((a, b) => a + b.price, 0)) *
                        item.quantity;
                      return (
                        <div key={item.cartKey} className="flex justify-between text-xs sm:text-sm text-[#f5e9d7]">
                          <span className="truncate pr-3">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="tabular-nums shrink-0">{formatCurrency(itemPrice)}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="pt-3 border-t border-[#D8C3A5]/15 flex justify-between text-base text-[#f5e9d7]">
                    <span>Total Paid ({confirmedOrder.customer.paymentMethod === 'cod' ? 'Cash on Drop' : 'Demo'})</span>
                    <span className="tabular-nums">{formatCurrency(confirmedOrder.total)}</span>
                  </div>
                </div>

                <div className="mt-7">
                  <LiquidMetalButton variant="silver" size="lg" onClick={onClose}>
                    Back to Menu
                  </LiquidMetalButton>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handlePlaceOrder}
                className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Form Fields */}
                <div className="lg:col-span-7 p-6 space-y-5">
                  <div>
                    <h3 className="text-base text-[#f5e9d7] mb-3">1. Customer Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Full name *"
                        className="w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="Phone number *"
                        className="w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="Email for receipt (optional)"
                        className="sm:col-span-2 w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D8C3A5]/15">
                    <h3 className="text-base text-[#f5e9d7] mb-3">2. Delivery Address</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={form.address}
                        onChange={(e) => updateField('address', e.target.value)}
                        placeholder="Street address & apt *"
                        className="sm:col-span-2 w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        placeholder="City *"
                        className="w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                      <input
                        type="text"
                        value={form.postalCode}
                        onChange={(e) => updateField('postalCode', e.target.value)}
                        placeholder="Postal code"
                        className="w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                      <input
                        type="text"
                        value={form.instructions}
                        onChange={(e) => updateField('instructions', e.target.value)}
                        placeholder="Drop-off note (gate code, leave at door...)"
                        className="sm:col-span-2 w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D8C3A5]/15">
                    <h3 className="text-base text-[#f5e9d7] mb-3">3. Payment Method</h3>
                    <div className="grid grid-cols-3 gap-2.5">
                      {paymentOptions.map((opt) => {
                        const Icon = opt.icon;
                        const active = form.paymentMethod === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => updateField('paymentMethod', opt.id)}
                            className={`px-3 py-3 rounded-xl flex flex-col items-center gap-1.5 text-xs transition-colors cursor-pointer border ${
                              active
                                ? 'bg-[#B65335]/25 border-[#B65335] text-[#fff6ea]'
                                : 'bg-[#705443]/22 border-[#D8C3A5]/15 text-[#D8C3A5] hover:border-[#D8C3A5]/35'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span className="whitespace-nowrap">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {form.paymentMethod === 'card' && (
                      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <input
                          type="text"
                          value={form.cardNumber}
                          onChange={(e) => updateField('cardNumber', e.target.value)}
                          placeholder="Card number"
                          className="col-span-2 w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] tabular-nums focus:outline-none focus:border-[#B65335]"
                        />
                        <input
                          type="text"
                          value={form.cardExpiry}
                          onChange={(e) => updateField('cardExpiry', e.target.value)}
                          placeholder="MM/YY"
                          className="w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] tabular-nums focus:outline-none focus:border-[#B65335]"
                        />
                        <input
                          type="text"
                          value={form.cardCvc}
                          onChange={(e) => updateField('cardCvc', e.target.value)}
                          placeholder="CVC"
                          className="w-full rounded-xl bg-[#221712]/75 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] tabular-nums focus:outline-none focus:border-[#B65335]"
                        />
                      </div>
                    )}
                    {form.paymentMethod === 'digital' && (
                      <p className="mt-3 text-xs text-[#D8C3A5]/80">
                        Instant demo wallet confirmation will trigger when you click Place Order.
                      </p>
                    )}
                    {form.paymentMethod === 'cod' && (
                      <p className="mt-3 text-xs text-[#D8C3A5]/80">
                        Pay {formatCurrency(total)} in cash or tap directly to your courier.
                      </p>
                    )}
                  </div>

                  {error && (
                    <p className="text-xs text-[#e07d5c] bg-[#B65335]/15 border border-[#B65335]/40 rounded-xl px-4 py-2.5">
                      {error}
                    </p>
                  )}
                </div>

                {/* Right Order Summary */}
                <div className="lg:col-span-5 p-6 bg-[#221712]/60 border-t lg:border-t-0 lg:border-l border-[#D8C3A5]/15 flex flex-col justify-between gap-6">
                  <div>
                    <h3 className="text-base text-[#f5e9d7] mb-3">Order Summary</h3>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {items.map((item) => {
                        const linePrice =
                          (item.unitBasePrice +
                            item.selectedOption.priceDelta +
                            item.selectedAddOns.reduce((a, b) => a + b.price, 0)) *
                          item.quantity;
                        return (
                          <div key={item.cartKey} className="flex justify-between gap-3 text-xs sm:text-sm">
                            <div className="min-w-0">
                              <p className="text-[#f5e9d7] truncate">
                                {item.quantity}x {item.name}
                              </p>
                              <p className="text-[11px] text-[#D8C3A5]/65 truncate">
                                {item.selectedOption.label}
                              </p>
                            </div>
                            <span className="text-[#D8C3A5] tabular-nums shrink-0">
                              {formatCurrency(linePrice)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#D8C3A5]/15 space-y-2 text-xs sm:text-sm text-[#D8C3A5]/85">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="tabular-nums text-[#f5e9d7]">{formatCurrency(subtotal)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-[#e07d5c]">
                          <span>Discount ({promoCode})</span>
                          <span className="tabular-nums">-{formatCurrency(discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Delivery</span>
                        <span className="tabular-nums text-[#f5e9d7]">
                          {deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (8%)</span>
                        <span className="tabular-nums text-[#f5e9d7]">{formatCurrency(tax)}</span>
                      </div>
                      <div className="flex justify-between pt-3 border-t border-[#D8C3A5]/15 text-lg text-[#f5e9d7]">
                        <span>Total</span>
                        <span className="tabular-nums">{formatCurrency(total)}</span>
                      </div>
                    </div>
                  </div>

                  <LiquidMetalButton
                    type="submit"
                    variant="rust"
                    size="lg"
                    fullWidth
                    disabled={submitting || items.length === 0}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Placing Order...</span>
                      </>
                    ) : (
                      <span>Place Order · {formatCurrency(total)}</span>
                    )}
                  </LiquidMetalButton>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
