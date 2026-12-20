export type ProductCategory = 'Necklaces' | 'Rings' | 'Earrings' | 'Bracelets' | 'Bridal';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type PaymentStatus = 'Paid' | 'COD' | 'Bank Wire' | 'Refunded';

export type DeliveryMethod = 'armored' | 'boutique';

export type PaymentMethod = 'card' | 'bank' | 'cod';

export type RouteName =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'confirmation'
  | 'admin-dashboard'
  | 'admin-products'
  | 'admin-orders'
  | 'admin-customers'
  | 'admin-analytics'
  | 'admin-settings';

export interface Product {
  id: string;
  sku: string;
  name: string;
  collection: string;
  category: ProductCategory;
  metal: string;
  gemstone: string;
  shortSpec: string;
  price: number;
  stock: number;
  maxStock: number;
  badge?: 'Certified' | 'In Stock' | 'Best Seller';
  featured?: boolean;
  bestSeller?: boolean;
  rating: number;
  reviewsCount: number;
  description: string;
  craftsmanship: string;
  certification: string;
  image: string;
  gallery: string[];
  availableMetals: string[];
  availableLengths: string[];
  lengthLabel: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedMetal: string;
  selectedLength: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  spec: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  city: string;
  items: OrderItem[];
  itemCount: number;
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentLabel: string;
  paymentStatus: PaymentStatus;
  deliveryMethod: DeliveryMethod;
  fulfillmentStatus: OrderStatus;
  date: string;
  estimatedDelivery: string;
  shippingAddress: ShippingAddress;
  giftWrap: boolean;
  giftNote?: string;
}

export interface ViewingAppointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  salon: 'Lahore Gulberg Salon' | 'Karachi Clifton Salon' | 'Islamabad F-7 Atelier';
  preferredDate: string;
  productName?: string;
  notes?: string;
  createdAt: string;
}

export interface ShopFilters {
  categories: ProductCategory[];
  metals: string[];
  gemstones: string[];
  maxPrice: number;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
}
