"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RestaurantSection from "@/components/RestaurantSection";
import CartDrawer from "@/components/CartDrawer";
import FloatingCart from "@/components/FloatingCart";
import Features from "@/components/Features";
import CultureScroll from "@/components/OurCulture";
import Testimonials from "@/components/Testimonial";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer"

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  tag?: string;
  desc?: string;
  category?: string;
}

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // FIX: Changed parameter type to 'CartItem' to match the state
  const addToCart = (product: CartItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      }),
    );
  };

  const removeItem = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <main className="hero-rich-bg relative min-h-screen">
      <Navbar />
      <Hero />

      <div id="menu">
        <RestaurantSection addToCart={addToCart} />
      </div>

      {/* 1. Why Choose Us Section */}
      <Features />

      {/* 2. Our Culture Infinite Scroll Section */}
      <CultureScroll />

      <Testimonials />

      <Contact />

      <Footer/>

      <FloatingCart
        itemCount={totalItems}
        onClick={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
      />
    </main>
  );
}
