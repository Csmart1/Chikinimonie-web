"use client";
import React, { createContext, useContext, useState, useEffect, useRef } from "react";

// --- INTERFACES GO HERE (At the top) ---

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface DeliveryDetails {
  name: string;
  address: string;
  phone: string;
  landmark?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: any) => void;
  updateQuantity: (id: number, delta: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  // New States for WhatsApp Logic
  checkoutMode: 'dining' | 'delivery';
  setCheckoutMode: (mode: 'dining' | 'delivery') => void;
  tableNumber: string | null;
  setTableNumber: (num: string | null) => void;
  deliveryDetails: DeliveryDetails;
  setDeliveryDetails: (details: DeliveryDetails) => void;
}

const CartContext = createContext<CartContextType | null>(null);

const CART_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // New States
  const [checkoutMode, setCheckoutMode] = useState<'dining' | 'delivery'>('delivery'); // Default to delivery
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [deliveryDetails, setDeliveryDetails] = useState<DeliveryDetails>({
    name: '',
    address: '',
    phone: '',
    landmark: '',
  });

  const isInitialized = useRef(false);

  // 1. Load from storage ONCE on mount (with 10-minute expiry check)
  useEffect(() => {
    const saved = localStorage.getItem("chiki_cart");
    const lastUpdated = localStorage.getItem("chiki_cart_updated_at");

    if (saved && lastUpdated) {
      const isExpired = Date.now() - Number(lastUpdated) > CART_EXPIRY_MS;
      if (isExpired) {
        localStorage.removeItem("chiki_cart");
        localStorage.removeItem("chiki_cart_updated_at");
        setCartItems([]);
      } else {
        try {
          setCartItems(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse cart", e);
        }
      }
    } else if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    
    // 2. CHECK FOR QR CODE (Table Number)
    const params = new URLSearchParams(window.location.search);
    const table = params.get('table');
    if (table) {
      setTableNumber(table);
      setCheckoutMode('dining'); // Auto-switch to dining if table exists
    }

    isInitialized.current = true;
  }, []);

  // Save to storage (and refresh timestamp whenever items change)
  useEffect(() => {
    if (isInitialized.current) {
      if (cartItems.length > 0) {
        localStorage.setItem("chiki_cart", JSON.stringify(cartItems));
        localStorage.setItem("chiki_cart_updated_at", String(Date.now()));
      } else {
        localStorage.removeItem("chiki_cart");
        localStorage.removeItem("chiki_cart_updated_at");
      }
    }
  }, [cartItems]);

  const addToCart = (item: any) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev.map((i) => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i)
    );
  };

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("chiki_cart");
    localStorage.removeItem("chiki_cart_updated_at");
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      updateQuantity, 
      removeItem,
      clearCart,
      checkoutMode,
      setCheckoutMode,
      tableNumber,
      setTableNumber,
      deliveryDetails,
      setDeliveryDetails
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};