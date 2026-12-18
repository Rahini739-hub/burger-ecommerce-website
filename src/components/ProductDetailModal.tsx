import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Minus, Plus, Star, X } from 'lucide-react';
import { formatCurrency } from '../data/menu';
import type { AddOnItem, CustomizationChoice, Product } from '../types/menu';
import { DishVisual } from './DishVisual';
import { LiquidMetalButton } from './LiquidMetalButton';

interface ProductDetailModalProps {
  product: Product | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onAddToCart: (
    product: Product,
    option: CustomizationChoice,
    addOns: AddOnItem[],
    quantity: number,
    note: string,
    openCheckout?: boolean
  ) => void;
}

export function ProductDetailModal({
  product,
  isSaved,
  onClose,
  onToggleSave,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedOption, setSelectedOption] = useState<CustomizationChoice | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnItem[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedOption(product.customization.options[0]);
      setSelectedAddOns([]);
      setQuantity(1);
      setNote('');
    }
  }, [product]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const toggleAddOn = (addOn: AddOnItem) => {
    setSelectedAddOns((prev) =>
      prev.some((item) => item.id === addOn.id)
        ? prev.filter((item) => item.id !== addOn.id)
        : [...prev, addOn]
    );
  };

  const unitPrice = product
    ? product.price +
      (selectedOption?.priceDelta ?? 0) +
      selectedAddOns.reduce((acc, item) => acc + item.price, 0)
    : 0;
  const lineTotal = unitPrice * quantity;

  return (
    <AnimatePresence>
      {product && selectedOption && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-[#1b120d]/78 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-bark-deep w-full max-w-4xl max-h-[92vh] rounded-t-[28px] sm:rounded-[28px] overflow-hidden flex flex-col lg:grid lg:grid-cols-12"
          >
            {/* Left Image Column */}
            <div className="relative lg:col-span-5 h-60 sm:h-72 lg:h-full min-h-[240px] shrink-0">
              <DishVisual
                image={product.image}
                alt={product.name}
                variant={product.artVariant}
                title={product.image ? undefined : product.name}
                tastingNotes={product.image ? undefined : product.tastingNotes}
                className="w-full h-full"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="absolute top-4 left-4 lg:hidden w-10 h-10 rounded-xl glass-bark-deep flex items-center justify-center text-[#D8C3A5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save dish'}
                className="absolute top-4 right-4 w-10 h-10 rounded-xl glass-bark-deep flex items-center justify-center cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isSaved ? 'fill-[#B65335] text-[#B65335]' : 'text-[#D8C3A5]'
                  }`}
                />
              </button>
            </div>

            {/* Right Customization & Purchase Module */}
            <div className="lg:col-span-7 flex flex-col min-h-0 max-h-[calc(92vh-15rem)] lg:max-h-[92vh]">
              <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#B65335] capitalize">
                      {product.category} · {product.prepTime} · {product.calories}
                    </p>
                    <h2
                      id="detail-modal-title"
                      className="mt-1 text-2xl sm:text-3xl text-[#f5e9d7]"
                    >
                      {product.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close product details"
                    className="hidden lg:flex w-10 h-10 rounded-xl border border-[#D8C3A5]/20 items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/40 cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center gap-4 text-sm text-[#D8C3A5]">
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Star className="w-4 h-4 fill-[#B65335] text-[#B65335]" />
                    {product.rating.toFixed(1)} ({product.reviews} reviews)
                  </span>
                  <span className="text-xl text-[#f5e9d7] tabular-nums">
                    {formatCurrency(product.price)}
                  </span>
                </div>

                <p className="text-sm text-[#D8C3A5]/85 leading-relaxed">
                  {product.description}
                </p>

                {/* Customization Options */}
                <div className="pt-3 border-t border-[#D8C3A5]/15">
                  <h3 className="text-sm text-[#f5e9d7] mb-3">
                    {product.customization.title}
                  </h3>
                  <div className="space-y-2">
                    {product.customization.options.map((choice) => {
                      const active = selectedOption.id === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => setSelectedOption(choice)}
                          className={`w-full px-4 py-3 rounded-xl flex items-center justify-between gap-3 text-left text-sm transition-colors cursor-pointer border ${
                            active
                              ? 'bg-[#B65335]/22 border-[#B65335] text-[#fff6ea]'
                              : 'bg-[#705443]/22 border-[#D8C3A5]/15 text-[#D8C3A5] hover:border-[#D8C3A5]/35'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                active ? 'border-[#B65335] bg-[#B65335]' : 'border-[#D8C3A5]/45'
                              }`}
                            >
                              {active && <Check className="w-2.5 h-2.5 text-[#fff6ea]" />}
                            </span>
                            <span>{choice.label}</span>
                          </span>
                          <span className="text-xs tabular-nums text-[#D8C3A5]/85 shrink-0">
                            {choice.priceDelta === 0
                              ? 'Included'
                              : choice.priceDelta > 0
                                ? `+${formatCurrency(choice.priceDelta)}`
                                : `-${formatCurrency(Math.abs(choice.priceDelta))}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Add-Ons */}
                {product.addOns.length > 0 && (
                  <div className="pt-3 border-t border-[#D8C3A5]/15">
                    <h3 className="text-sm text-[#f5e9d7] mb-3">Optional Add-Ons</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {product.addOns.map((addOn) => {
                        const checked = selectedAddOns.some((item) => item.id === addOn.id);
                        return (
                          <button
                            key={addOn.id}
                            type="button"
                            onClick={() => toggleAddOn(addOn)}
                            className={`px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2 text-left text-xs sm:text-sm transition-colors cursor-pointer border ${
                              checked
                                ? 'bg-[#B65335]/20 border-[#B65335] text-[#fff6ea]'
                                : 'bg-[#705443]/20 border-[#D8C3A5]/15 text-[#D8C3A5] hover:border-[#D8C3A5]/35'
                            }`}
                          >
                            <span className="truncate">{addOn.label}</span>
                            <span className="tabular-nums shrink-0 text-xs">
                              +{formatCurrency(addOn.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Kitchen Note */}
                <div className="pt-3 border-t border-[#D8C3A5]/15">
                  <label htmlFor="kitchen-note" className="block text-sm text-[#f5e9d7] mb-2">
                    Kitchen Note (Optional)
                  </label>
                  <input
                    id="kitchen-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="No pickles, sauce on the side..."
                    className="w-full rounded-xl bg-[#221712]/70 border border-[#D8C3A5]/20 px-4 py-2.5 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
                  />
                </div>
              </div>

              {/* Sticky Purchase Footer */}
              <div className="p-4 sm:p-6 border-t border-[#D8C3A5]/15 bg-[#221712]/85 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Quantity Stepper */}
                <div className="flex items-center justify-between sm:justify-center gap-4 px-3 py-2 rounded-xl bg-[#705443]/30 border border-[#D8C3A5]/20 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/50 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-base text-[#f5e9d7] tabular-nums min-w-[20px] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D8C3A5] hover:bg-[#705443]/50 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 grid grid-cols-2 gap-2.5">
                  <LiquidMetalButton
                    variant="silver"
                    size="md"
                    fullWidth
                    onClick={() =>
                      onAddToCart(product, selectedOption, selectedAddOns, quantity, note, false)
                    }
                  >
                    <span>Add {formatCurrency(lineTotal)}</span>
                  </LiquidMetalButton>
                  <LiquidMetalButton
                    variant="rust"
                    size="md"
                    fullWidth
                    onClick={() =>
                      onAddToCart(product, selectedOption, selectedAddOns, quantity, note, true)
                    }
                  >
                    <span>Buy Now</span>
                  </LiquidMetalButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
