import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, FilterState } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  wishlistDrawerOpen: boolean;
  setWishlistDrawerOpen: (open: boolean) => void;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  checkoutModalOpen: boolean;
  setCheckoutModalOpen: (open: boolean) => void;
  readmeModalOpen: boolean;
  setReadmeModalOpen: (open: boolean) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  couponCode: string;
  appliedDiscount: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  activeSection: string;
  scrollToSection: (sectionId: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  collection: 'All',
  minPrice: 0,
  maxPrice: 10000,
  sizes: [],
  colors: [],
  sortBy: 'featured',
  searchQuery: '',
  inStockOnly: false,
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [readmeModalOpen, setReadmeModalOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [couponCode, setCouponCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Local storage for cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('sayar_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Local storage for wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sayar_wishlist');
      return saved ? JSON.parse(saved) : ['sayar-001', 'sayar-003'];
    } catch {
      return ['sayar-001', 'sayar-003'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('sayar_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('sayar_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const addToCart = (product: Product, size?: string, color?: string, quantity: number = 1) => {
    const selectedSize = size || product.sizes[0] || 'Standard';
    const selectedColor = color || (product.colors[0] ? product.colors[0].name : 'Default');
    const itemId = `${product.id}-${selectedSize}-${selectedColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prev, { id: itemId, product, selectedSize, selectedColor, quantity }];
      }
    });

    showToast(`Added "${product.name.slice(0, 24)}..." to bag (${selectedSize})`, 'success');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from shopping bag', 'info');
  };

  const updateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
    setAppliedDiscount(0);
  };

  const toggleWishlist = (productId: string) => {
    const exists = wishlist.includes(productId);
    const prod = products.find((p) => p.id === productId);
    const name = prod ? prod.name.slice(0, 22) : 'Item';

    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast(`Removed "${name}" from your wishlist`, 'info');
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast(`Saved "${name}" to your wishlist`, 'success');
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'SAYAR10' || clean === 'NAGAON10') {
      const discount = Math.round(cartSubtotal * 0.1);
      setCouponCode(clean);
      setAppliedDiscount(discount);
      showToast('Promo code applied: 10% Festive Discount!', 'success');
      return { success: true, message: '10% discount applied successfully' };
    } else if (clean === 'FESTIVE500' && cartSubtotal >= 2999) {
      setCouponCode(clean);
      setAppliedDiscount(500);
      showToast('Promo code applied: Flat ₹500 Off!', 'success');
      return { success: true, message: 'Flat ₹500 discount applied' };
    } else if (clean === 'FESTIVE500' && cartSubtotal < 2999) {
      return { success: false, message: 'FESTIVE500 requires minimum cart value of ₹2,999' };
    } else {
      return { success: false, message: 'Invalid coupon code. Try SAYAR10 or FESTIVE500' };
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setAppliedDiscount(0);
    showToast('Promo code removed', 'info');
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        cartDrawerOpen,
        setCartDrawerOpen,
        wishlistDrawerOpen,
        setWishlistDrawerOpen,
        searchModalOpen,
        setSearchModalOpen,
        quickViewProduct,
        setQuickViewProduct,
        checkoutModalOpen,
        setCheckoutModalOpen,
        readmeModalOpen,
        setReadmeModalOpen,
        filters,
        setFilters,
        resetFilters,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartCount,
        cartSubtotal,
        toast,
        showToast,
        couponCode,
        appliedDiscount,
        applyCoupon,
        removeCoupon,
        activeSection,
        scrollToSection,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
