"use client";
import React, { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import FloatingCart from "./FloatingCart";
import CartDrawer from "./CartDrawer"; 

export default function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
  const { cartItems, updateQuantity, removeItem } = useCart(); // Get these from your context
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Total items for the orange badge
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* FLOATING BASKET - Toggles the drawer */}
      <FloatingCart 
        itemCount={totalItemsCount} 
        onClick={() => setIsDrawerOpen(true)} 
      />

      {/* CART DRAWER - Now wired to global state */}
      <CartDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
      />

      {children}
    </>
  );
}