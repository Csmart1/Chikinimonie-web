"use client";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCart } from "../app/context/CartContext";
import SearchBar from "./SearchBar";
import { menuData, MenuItem } from "@/app/context/MenuData";

const RestaurantSection: React.FC = () => {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState("Restaurant");
  const [activeSubTab, setActiveSubTab] = useState("Rice Dishes");
  const [searchTerm, setSearchTerm] = useState("");

  // 2. DYNAMIC CATEGORIES (Same as Full Menu for consistency)
  const categories = useMemo(() => {
    return Array.from(new Set(menuData.map((item) => item.category)));
  }, []);

  const restaurantSubs = useMemo(() => {
    return Array.from(
      new Set(
        menuData
          .filter((item) => item.category === "Restaurant")
          .map((item) => item.subCategory),
      ),
    ).filter(Boolean) as string[];
  }, []);

  // 3. LOGIC FOR THE TOP "FREQUENTLY ORDERED" ROW
  const frequentItems = useMemo(() => {
    return menuData.filter((item) => item.frequent);
  }, []);

  // 4. LOGIC FOR THE MAIN GRID (Shows only "Featured" items or Search Results)
  const filteredItems = useMemo((): MenuItem[] => {
    if (searchTerm.trim() !== "") {
      return menuData.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    } else {
      // Filter by Tab + Featured status for the Home Page
      return menuData.filter((item) => {
        const matchesCategory = item.category === activeTab;
        const matchesSub =
          activeTab === "Restaurant" ? item.subCategory === activeSubTab : true;
        return matchesCategory && matchesSub && item.featured;
      });
    }
  }, [searchTerm, activeTab, activeSubTab]);

  return (
    <section className="py-24 bg-[#F9F6F2]">
      <div className="max-w-7xl mx-auto px-10">
        {/* --- FREQUENTLY ORDERED SECTION --- */}
        {!searchTerm && (
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-10">
              <h3 className="text-xl font-black text-[#1a0502] uppercase tracking-tighter">
                Frequently Ordered
              </h3>
              <div className="flex-1 h-[1px] bg-[#1a0502]/10"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {frequentItems.map((item) => (
                <div
                  key={`fav-${item.id}`}
                  className="bg-white p-4 rounded-3xl shadow-sm border border-[#1a0502]/5 flex flex-col items-center text-center group"
                >
                  <div className="w-20 h-20 bg-[#F9F6F2] rounded-full mb-3 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h5 className="font-bold text-sm text-[#1a0502] leading-tight mb-2">
                    {item.name}
                  </h5>
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-auto text-[9px] font-black uppercase text-chiki-gold hover:text-[#1a0502] transition-colors"
                  >
                    Add +
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION HEADER */}
        <div className="text-center mb-12 space-y-4">
          <h4 className="text-chiki-gold font-black uppercase tracking-[0.4em] text-[10px]">
            Exclusive Selection
          </h4>
          <h2
            id="restaurant"
            className="text-2xl md:text-5xl font-black text-[#1a0502] tracking-tighter"
          >
            {searchTerm ? `Results for "${searchTerm}"` : "Signature Dishes"}
          </h2>
          <div className="w-20 h-1 bg-chiki-gold mx-auto rounded-full"></div>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          placeholder="Search for any dish..."
        />

        {/* NAVIGATION TABS */}
        <AnimatePresence>
          {!searchTerm && (
            <motion.div
              initial={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              {/* Main Categories - Horizontal Scroll on Mobile */}
              <div className="flex overflow-x-auto pb-4 mb-6 md:mb-10 md:justify-center no-scrollbar gap-3 px-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`whitespace-nowrap px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shrink-0 ${
                      activeTab === cat
                        ? "bg-[#1a0502] text-white shadow-xl scale-105"
                        : "bg-white text-[#1a0502]/40 border border-[#1a0502]/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sub Categories - Horizontal Scroll with Premium Borders */}
              {activeTab === "Restaurant" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex overflow-x-auto no-scrollbar gap-3 mb-16 border-b border-[#1a0502]/5 pb-6 px-4 md:justify-center"
                >
                  {restaurantSubs.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setActiveSubTab(sub)}
                      className={`whitespace-nowrap px-10 py-3 rounded-full text-[11px] font-black uppercase tracking-tighter transition-all shrink-0 border-2 ${
                        activeSubTab === sub
                          ? "text-[#ff8a00] border-[#ff8a00] bg-[#ff8a00]/5"
                          : "text-[#1a0502]/30 border-[#1a0502]/10 bg-transparent hover:text-[#1a0502]"
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* THE GRID */}
        <div className="grid md:grid-cols-3 gap-10 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-[#1a0502]/5 group"
                >
                  <div className="relative aspect-square mb-6 rounded-[2rem] bg-[#F9F6F2] flex items-center justify-center overflow-hidden">
                    <span className="absolute top-4 left-4 bg-[#1a0502] text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest z-20">
                      {item.tag}
                    </span>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-black text-2xl text-[#1a0502] tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-[#1a0502]/60 text-sm leading-relaxed min-h-[60px]">
                      {item.desc}
                    </p>
                    <div className="flex justify-between items-end pt-4 border-t border-[#1a0502]/5">
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase font-bold text-[#1a0502]/30 tracking-widest">
                          Price
                        </span>
                        <span className="text-chiki-gold font-black text-2xl">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={() => addToCart(item)}
                        className="text-[10px] font-black uppercase tracking-widest bg-[#1a0502] text-white px-6 py-3 rounded-xl hover:bg-chiki-gold transition-colors active:scale-95"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div className="col-span-full py-20 text-center font-bold text-[#1a0502]/20 italic">
                No dishes found matching your search.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* VIEW FULL MENU BUTTON */}
        <div className="text-center mt-20">
          <Link href="/full-menu">
            <button className="group relative text-[#1a0502] font-black text-xs uppercase tracking-widest border border-chiki-gold rounded-xl hover:bg-chiki-gold hover:text-white  py-3 px-6">
              View Full Selection
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RestaurantSection;
