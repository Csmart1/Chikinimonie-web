"use client";
import React from "react";
import { ShoppingBasket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingCartProps {
  itemCount: number;
  onClick: () => void;
}

const FloatingCart: React.FC<FloatingCartProps> = ({ itemCount, onClick }) => {
  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.button
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClick}
          className="fixed bottom-10 right-10 z-[90] bg-[#ff8a00] text-white p-5 rounded-full shadow-2xl flex items-center justify-center group"
        >
          {/* BASKET ICON */}
          <ShoppingBasket size={28} className="group-hover:rotate-12 transition-transform" />
          
          {/* ITEM COUNT BADGE */}
          <span className="absolute -top-1 -right-1 bg-[#1a0502] text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#F9F6F2]">
            {itemCount}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default FloatingCart;