import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_CART, INITIAL_ORDERS, INITIAL_PRODUCTS } from '../data/seed';
import type {
  CartItem,
  DeliveryMethod,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductCategory,
  RouteName,
  ShippingAddress,
  ShopFilters,
  ViewingAppointment,
} from '../types';
import { formatShortDate, generateOrderId, getEstimatedDeliveryDate } from '../utils/format';

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'default' | 'success' | 'error';
}

interface StoreContextValue {
  route: RouteName;
  selectedProductId: string;
  lastOrderId: string | null;
  navigate: (route: RouteName, opts?: { productId?: string; category?: ProductCategory; search?: string }) => void;

  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartTotal: number;
  promoCode: string;
  promoApplied: boolean;
  promoMessage: string;
  giftWrap: boolean;
  giftNote: string;
  addToCart: (product: Product, opts?: { metal?: string; length?: string; quantity?: number }) => void;
  updateCartQuantity: (index: number, delta: number) => void;
  removeCartItem: (index: number) => void;
  applyPromoCode: (code: string) => boolean;
  setGiftWrap: (val: boolean) => void;
  setGiftNote: (val: string) => void;
  clearCart: () => void;

  orders: Order[];
  createOrder: (payload: {
    shippingAddress: ShippingAddress;
    deliveryMethod: DeliveryMethod;
    paymentMethod: PaymentMethod;
    cardLast4?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  filters: ShopFilters;
  setFilters: React.Dispatch<React.SetStateAction<ShopFilters>>;
  resetFilters: () => void;

  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  bookingProductName: string | null;
  isBookingOpen: boolean;
  openBooking: (productName?: string) => void;
  closeBooking: () => void;
  appointments: ViewingAppointment[];
  submitAppointment: (appt: Omit<ViewingAppointment, 'id' | 'createdAt'>) => void;

  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'default' | 'success' | 'error') => void;
  dismissToast: () => void;
}

const DEFAULT_FILTERS: ShopFilters = {
  categories: [],
  metals: [],
  gemstones: [],
  maxPrice: 1000000,
  searchQuery: '',
  sortBy: 'featured',
};

const STORAGE_KEYS = {
  products: 'bazaar_products_v1',
  cart: 'bazaar_cart_v1',
  orders: 'bazaar_orders_v1',
  wishlist: 'bazaar_wishlist_v1',
  appointments: 'bazaar_appointments_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteName>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(INITIAL_PRODUCTS[0].id);
  const [lastOrderId, setLastOrderId] = useState<string | null>(INITIAL_ORDERS[0].id);

  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.cart, INITIAL_CART),
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, INITIAL_ORDERS),
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadFromStorage(STORAGE_KEYS.wishlist, []),
  );
  const [appointments, setAppointments] = useState<ViewingAppointment[]>(() =>
    loadFromStorage(STORAGE_KEYS.appointments, []),
  );

  const [filters, setFilters] = useState<ShopFilters>(DEFAULT_FILTERS);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState('');
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftNote, setGiftNote] = useState('');

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingProductName, setBookingProductName] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
  }, [appointments]);

  const showToast = (text: string, tone: 'default' | 'success' | 'error' = 'default') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  };

  const dismissToast = () => setToast(null);

  const navigate: StoreContextValue['navigate'] = (target, opts) => {
    if (opts?.productId) {
      setSelectedProductId(opts.productId);
    }
    if (target === 'shop') {
      if (opts?.category) {
        setFilters((prev) => ({
          ...DEFAULT_FILTERS,
          categories: [opts.category!],
          searchQuery: opts.search ?? prev.searchQuery,
        }));
      } else if (opts?.search !== undefined) {
        setFilters((prev) => ({ ...prev, searchQuery: opts.search! }));
      }
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addProduct = (input: Omit<Product, 'id'>) => {
    const id = `${input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const next: Product = { ...input, id };
    setProducts((prev) => [next, ...prev]);
    showToast(`${input.name} added to vault`, 'success');
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Inventory record updated', 'success');
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (target) showToast(`${target.name} archived from catalog`);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = products.find((p) => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart, products],
  );

  const cartDiscount = useMemo(() => {
    if (!promoApplied) return 0;
    const upper = promoCode.trim().toUpperCase();
    if (upper === 'BAZAAR10') return Math.round(cartSubtotal * 0.1);
    return 0;
  }, [promoApplied, promoCode, cartSubtotal]);

  const cartTotal = Math.max(0, cartSubtotal - cartDiscount);

  const addToCart: StoreContextValue['addToCart'] = (product, opts) => {
    const metal = opts?.metal ?? product.availableMetals[0] ?? product.metal;
    const length = opts?.length ?? product.availableLengths[0] ?? 'Standard';
    const qty = opts?.quantity ?? 1;

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (c) =>
          c.productId === product.id &&
          c.selectedMetal === metal &&
          c.selectedLength === length,
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + qty,
        };
        return updated;
      }
      return [...prev, { productId: product.id, quantity: qty, selectedMetal: metal, selectedLength: length }];
    });
    showToast(`Added ${product.name} to your bag`, 'success');
  };

  const updateCartQuantity = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item,
        ),
    );
  };

  const removeCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
    showToast('Item removed from shopping bag');
  };

  const applyPromoCode = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) return false;
    setPromoCode(trimmed);
    setPromoApplied(true);
    if (trimmed === 'BAZAAR10') {
      setPromoMessage('10% private client privilege applied (BAZAAR10).');
      showToast('10% privilege discount applied', 'success');
    } else {
      setPromoMessage('Complimentary insured express shipping applied.');
      showToast('Complimentary insured shipping applied', 'success');
    }
    return true;
  };

  const clearCart = () => {
    setCart([]);
    setPromoApplied(false);
    setPromoCode('');
    setPromoMessage('');
    setGiftNote('');
  };

  const createOrder: StoreContextValue['createOrder'] = ({
    shippingAddress,
    deliveryMethod,
    paymentMethod,
    cardLast4,
  }) => {
    const orderItems = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          spec: `${item.selectedMetal} · ${item.selectedLength}`,
          price: product.price,
          quantity: item.quantity,
          image: product.image,
        };
      })
      .filter((i): i is NonNullable<typeof i> => i !== null);

    const paymentLabel =
      paymentMethod === 'card'
        ? `Visa Signature •••• ${cardLast4 || '4821'}`
        : paymentMethod === 'bank'
          ? 'Bank Transfer (IBFT / RTGS)'
          : 'Cash on Delivery';

    const paymentStatus =
      paymentMethod === 'card'
        ? 'Paid'
        : paymentMethod === 'bank'
          ? 'Bank Wire'
          : 'COD';

    const newOrder: Order = {
      id: generateOrderId(),
      customerName: shippingAddress.fullName,
      customerEmail: shippingAddress.email,
      city: shippingAddress.city,
      items: orderItems,
      itemCount: orderItems.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: cartSubtotal,
      discount: cartDiscount,
      total: cartTotal,
      paymentMethod,
      paymentLabel,
      paymentStatus,
      deliveryMethod,
      fulfillmentStatus: 'Processing',
      date: formatShortDate(),
      estimatedDelivery:
        deliveryMethod === 'boutique' ? 'Ready in 2 business days' : getEstimatedDeliveryDate(),
      shippingAddress,
      giftWrap,
      giftNote: giftNote.trim() || undefined,
    };

    // Decrement vault stock for ordered items
    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = cart
          .filter((c) => c.productId === prod.id)
          .reduce((sum, c) => sum + c.quantity, 0);
        if (orderedQty === 0) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - orderedQty) };
      }),
    );

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrderId(newOrder.id);
    clearCart();
    setRoute('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              fulfillmentStatus: status,
              paymentStatus: status === 'Cancelled' ? 'Refunded' : ord.paymentStatus,
            }
          : ord,
      ),
    );
    showToast(`Order ${orderId} updated to ${status}`, 'success');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from saved pieces' : 'Saved to your wishlist');
      return next;
    });
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const openQuickView = (product: Product) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  const openBooking = (productName?: string) => {
    setBookingProductName(productName ?? null);
    setIsBookingOpen(true);
  };
  const closeBooking = () => {
    setIsBookingOpen(false);
    setBookingProductName(null);
  };

  const submitAppointment = (appt: Omit<ViewingAppointment, 'id' | 'createdAt'>) => {
    const next: ViewingAppointment = {
      ...appt,
      id: `APT-${Date.now().toString().slice(-4)}`,
      createdAt: formatShortDate(),
    };
    setAppointments((prev) => [next, ...prev]);
    closeBooking();
    showToast('Private viewing confirmed. Our concierge will reach out shortly.', 'success');
  };

  const value: StoreContextValue = {
    route,
    selectedProductId,
    lastOrderId,
    navigate,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    promoCode,
    promoApplied,
    promoMessage,
    giftWrap,
    giftNote,
    addToCart,
    updateCartQuantity,
    removeCartItem,
    applyPromoCode,
    setGiftWrap,
    setGiftNote,
    clearCart,
    orders,
    createOrder,
    updateOrderStatus,
    wishlist,
    toggleWishlist,
    filters,
    setFilters,
    resetFilters,
    quickViewProduct,
    openQuickView,
    closeQuickView,
    bookingProductName,
    isBookingOpen,
    openBooking,
    closeBooking,
    appointments,
    submitAppointment,
    toast,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
