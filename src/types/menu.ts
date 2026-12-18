export type CategoryId =
  | 'all'
  | 'burgers'
  | 'pizza'
  | 'sandwiches'
  | 'pasta'
  | 'drinks'
  | 'desserts'
  | 'saved';

export type FoodCategory =
  | 'burgers'
  | 'pizza'
  | 'sandwiches'
  | 'pasta'
  | 'drinks'
  | 'desserts';

export interface CustomizationChoice {
  id: string;
  label: string;
  priceDelta: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  options: CustomizationChoice[];
}

export interface AddOnItem {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: FoodCategory;
  shortDesc: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  prepTime: string;
  calories: string;
  image?: string;
  artVariant: 'burger' | 'pizza' | 'sandwich' | 'pasta' | 'drink' | 'dessert';
  featured?: boolean;
  trending?: boolean;
  tag?: string;
  tastingNotes: string[];
  customization: CustomizationGroup;
  addOns: AddOnItem[];
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: FoodCategory;
  image?: string;
  artVariant: Product['artVariant'];
  unitBasePrice: number;
  selectedOption: CustomizationChoice;
  selectedAddOns: AddOnItem[];
  quantity: number;
  note?: string;
}

export interface PromoCode {
  code: string;
  label: string;
  description: string;
  discountPercent?: number;
  freeDelivery?: boolean;
  minSubtotal?: number;
}

export type PaymentMethod = 'card' | 'digital' | 'cod';

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  instructions: string;
  paymentMethod: PaymentMethod;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

export interface PlacedOrder {
  orderId: string;
  placedAt: string;
  eta: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  promoApplied?: string;
  customer: CheckoutFormData;
}
