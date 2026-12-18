import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  QrCode,
  Wallet,
  X,
} from 'lucide-react';
import { formatMoneyExact } from '../data/marketplace';
import type { CartItem, PaymentMethod, PlacedOrder, UserProfile } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';

interface MarketCheckoutModalProps {
  isOpen: boolean;
  user: UserProfile | null;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  couponCode?: string;
  onClose: () => void;
  onOrderPlaced: (order: PlacedOrder) => void;
  onViewOrders: () => void;
}

export function MarketCheckoutModal({
  isOpen,
  user,
  items,
  subtotal,
  discount,
  shippingFee,
  tax,
  total,
  couponCode,
  onClose,
  onOrderPlaced,
  onViewOrders,
}: MarketCheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('424');
  const [upiId, setUpiId] = useState('shopper@demo');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setSubmitting(false);
      if (user) {
        setFullName((v) => v || user.name);
        setEmail((v) => v || user.email);
        setPhone((v) => v || user.phone);
        setAddress((v) => v || user.address);
        setCity((v) => v || user.city);
        setPostalCode((v) => v || user.postalCode);
      }
    } else {
      setConfirmedOrder(null);
    }
  }, [isOpen, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setError('Please complete your full name, phone, shipping address, and city.');
      return;
    }
    setError(null);
    setSubmitting(true);

    window.setTimeout(() => {
      const order: PlacedOrder = {
        orderId: `EC-${Math.floor(100000 + Math.random() * 899999)}`,
        placedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'Confirmed',
        eta: '2 – 3 business days',
        items: [...items],
        subtotal,
        discount,
        shippingFee,
        tax,
        total,
        couponCode,
        shipping: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
          paymentMethod,
        },
      };
      setSubmitting(false);
      setConfirmedOrder(order);
      onOrderPlaced(order);
    }, 800);
  };

  const methods: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
    { id: 'card', label: 'Card', icon: CreditCard },
    { id: 'upi', label: 'UPI', icon: QrCode },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'cod', label: 'COD', icon: Banknote },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1b120d]/82 backdrop-blur-sm"
          onClick={submitting ? undefined : onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-bark-deep w-full max-w-4xl max-h-[92vh] rounded-[28px] overflow-hidden flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#D8C3A5]/15 flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-[#f5e9d7]">
                  {confirmedOrder ? 'Order Confirmed!' : 'Marketplace Checkout'}
                </h2>
                <p className="text-xs text-[#D8C3A5]/70">
                  {confirmedOrder
                    ? `Receipt #${confirmedOrder.orderId} · Saved to Order History`
                    : 'Demo checkout — no real payment is processed.'}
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
                <div className="w-20 h-20 rounded-full bg-[#B65335]/20 border border-[#B65335] flex items-center justify-center text-[#B65335] mb-5">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl sm:text-3xl text-[#f5e9d7]">
                  Thank you, {confirmedOrder.shipping.fullName.split(' ')[0]}!
                </h3>
                <p className="mt-2 text-sm text-[#D8C3A5]/82 max-w-md">
                  Your parcel will ship to {confirmedOrder.shipping.address},{' '}
                  {confirmedOrder.shipping.city}.
                </p>

                <div className="mt-6 w-full max-w-lg rounded-2xl bg-[#705443]/22 border border-[#D8C3A5]/15 p-5 text-left space-y-2.5 text-xs sm:text-sm">
                  <div className="flex justify-between text-[#D8C3A5]">
                    <span>Order Number</span>
                    <span className="text-[#f5e9d7] tabular-nums">#{confirmedOrder.orderId}</span>
                  </div>
                  <div className="flex justify-between text-[#D8C3A5]">
                    <span>Estimated Arrival</span>
                    <span className="text-[#e58968]">{confirmedOrder.eta}</span>
                  </div>
                  <div className="pt-2.5 border-t border-[#D8C3A5]/15 space-y-1.5">
                    {confirmedOrder.items.map((item) => (
                      <div key={item.cartKey} className="flex justify-between gap-2 text-[#f5e9d7]">
                        <span className="truncate">{item.quantity}x {item.name}</span>
                        <span className="tabular-nums shrink-0">
                          {formatMoneyExact((item.unitBasePrice + item.selectedVariant.priceDelta) * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2.5 border-t border-[#D8C3A5]/15 flex justify-between text-base text-[#f5e9d7]">
                    <span>Total Paid</span>
                    <span className="tabular-nums">{formatMoneyExact(confirmedOrder.total)}</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <LiquidMetalButton
                    variant="rust"
                    onClick={() => {
                      onClose();
                      onViewOrders();
                    }}
                  >
                    View Order History
                  </LiquidMetalButton>
                  <LiquidMetalButton variant="silver" onClick={onClose}>
                    Continue Shopping
                  </LiquidMetalButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 space-y-5">
                  <div>
                    <h3 className="text-base text-[#f5e9d7] mb-3">1. Customer Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name *" className="rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]" />
                      <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number *" className="rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]" />
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="sm:col-span-2 rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D8C3A5]/15">
                    <h3 className="text-base text-[#f5e9d7] mb-3">2. Shipping Address</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street address & apartment *" className="sm:col-span-2 rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]" />
                      <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City *" className="rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]" />
                      <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Postal code" className="rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D8C3A5]/15">
                    <h3 className="text-base text-[#f5e9d7] mb-3">3. Demo Payment Option</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {methods.map((m) => {
                        const Icon = m.icon;
                        const active = paymentMethod === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setPaymentMethod(m.id)}
                            className={`px-3 py-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs border cursor-pointer ${
                              active
                                ? 'bg-[#B65335]/25 border-[#B65335] text-white'
                                : 'bg-[#705443]/22 border-[#D8C3A5]/15 text-[#D8C3A5]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{m.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="Card number" className="col-span-2 rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7] tabular-nums" />
                        <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} placeholder="MM/YY" className="rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7] tabular-nums" />
                        <input type="text" value={cardCvc} onChange={(e) => setCardCvc(e.target.value)} placeholder="CVC" className="rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7] tabular-nums" />
                      </div>
                    )}
                    {paymentMethod === 'upi' && (
                      <input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="name@upi" className="mt-3 w-full rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-2 text-xs text-[#f5e9d7]" />
                    )}
                    {paymentMethod === 'wallet' && (
                      <p className="mt-3 text-xs text-[#D8C3A5]/80">Demo digital wallet balance verified for instant approval.</p>
                    )}
                    {paymentMethod === 'cod' && (
                      <p className="mt-3 text-xs text-[#D8C3A5]/80">Pay {formatMoneyExact(total)} upon doorstep arrival.</p>
                    )}
                  </div>

                  {error && <p className="text-xs text-[#e58968]">{error}</p>}
                </div>

                <div className="lg:col-span-5 p-6 bg-[#221712]/65 border-t lg:border-t-0 lg:border-l border-[#D8C3A5]/15 flex flex-col justify-between gap-6">
                  <div>
                    <h3 className="text-base text-[#f5e9d7] mb-3">Order Summary</h3>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {items.map((item) => (
                        <div key={item.cartKey} className="flex justify-between gap-2 text-xs">
                          <span className="text-[#f5e9d7] truncate">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="text-[#D8C3A5] tabular-nums shrink-0">
                            {formatMoneyExact((item.unitBasePrice + item.selectedVariant.priceDelta) * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#D8C3A5]/15 space-y-1.5 text-xs sm:text-sm text-[#D8C3A5]/85">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="tabular-nums text-[#f5e9d7]">{formatMoneyExact(subtotal)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-[#e58968]">
                          <span>Discount ({couponCode})</span>
                          <span className="tabular-nums">-{formatMoneyExact(discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span className="tabular-nums text-[#f5e9d7]">
                          {shippingFee === 0 ? 'Free' : formatMoneyExact(shippingFee)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (8%)</span>
                        <span className="tabular-nums text-[#f5e9d7]">{formatMoneyExact(tax)}</span>
                      </div>
                      <div className="flex justify-between pt-3 border-t border-[#D8C3A5]/15 text-lg text-[#f5e9d7]">
                        <span>Total</span>
                        <span className="tabular-nums">{formatMoneyExact(total)}</span>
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
                        <span>Confirming Order...</span>
                      </>
                    ) : (
                      <span>Place Order · {formatMoneyExact(total)}</span>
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
