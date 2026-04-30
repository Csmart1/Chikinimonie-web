"use client";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Info } from "lucide-react";
import { useCart } from "../context/CartContext";
import SearchBar from "@/components/SearchBar";
import { menuData, MenuItem } from "@/app/context/MenuData";

const FullMenuPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("Restaurant");
  const [activeSubTab, setActiveSubTab] = useState("Rice Dishes");

  // 2. GET UNIQUE CATEGORIES FOR THE TABS
  const categories = useMemo(() => {
    return Array.from(new Set(menuData.map((item) => item.category)));
  }, []);

  // 3. GET UNIQUE SUBS FOR THE RESTAURANT TAB
  const restaurantSubs = useMemo(() => {
    return Array.from(
      new Set(
        menuData
          .filter((item) => item.category === "Restaurant")
          .map((item) => item.subCategory),
      ),
    ).filter(Boolean) as string[];
  }, []);

  // 4. SEARCH FILTERING
  const searchedItems = useMemo(() => {
    return menuData.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);

  // 5. TAB FILTERING
  const currentDisplayItems = useMemo(() => {
    return menuData.filter((item) => {
      if (activeTab === "Restaurant") {
        return (
          item.category === "Restaurant" && item.subCategory === activeSubTab
        );
      }
      return item.category === activeTab;
    });
  }, [activeTab, activeSubTab]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} // Cinematic "Cubic Bezier" ease
      className="min-h-screen bg-[#F9F6F2] py-16 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <Link
          href="/#menu"
          className="inline-flex items-center gap-2 text-[#ff8a00] hover:text-[#1a0502]/60 transition-colors mb-12 uppercase text-[10px] font-black tracking-widest"
        >
          <ArrowLeft size={14} />
          Back to Featured
        </Link>

        <div className="mb-12">
          <h1 className="text-6xl font-black text-[#1a0502] tracking-tighter mb-4 uppercase">
            The Full Menu
          </h1>
          <p className="text-[#1a0502]/50 text-sm tracking-wide uppercase font-bold">
            Explore our complete collection of delicacies
          </p>
        </div>

        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {!searchTerm && (
          <div className="mt-8 mb-12 bg-white/50 border border-chiki-gold/20 p-4 rounded-3xl flex items-center gap-4">
            <div className="bg-chiki-gold/10 p-2 rounded-full text-chiki-gold">
              <Info size={18} />
            </div>
            <p className="text-[11px] md:text-xs font-bold text-[#1a0502]/70 leading-relaxed uppercase tracking-tight">
              <span className="text-[#1a0502] font-black">
                Complete Your Experience:
              </span>{" "}
              Our restaurant dishes are served individually. Don't forget to add
              a protein!
            </p>
          </div>
        )}

        {searchTerm ? (
          <div className="space-y-10">
            <h2 className="text-xl font-black uppercase text-[#1a0502]/40">
              Search Results ({searchedItems.length})
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {searchedItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* MAIN TABS */}
            <div className="flex overflow-x-auto gap-3 no-scrollbar border-b border-[#1a0502]/5 pb-8 -mx-6 px-6 md:mx-0 md:px-0 md:justify-start">
              {categories.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 rounded-full text-[11px] font-black uppercase tracking-widest transition-all shrink-0 whitespace-nowrap ${
                    activeTab === tab
                      ? "bg-[#1a0502] text-white shadow-xl shadow-[#1a0502]/20"
                      : "bg-white text-[#1a0502]/40 hover:bg-[#1a0502]/5"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* SUB TABS */}
            {activeTab === "Restaurant" && (
              <div className="flex items-center gap-4">
                <div className="flex-1 flex overflow-x-auto gap-2 no-scrollbar pb-2">
                  {restaurantSubs.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setActiveSubTab(sub)}
                      className={`px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                        activeSubTab === sub
                          ? "border-[#ff8a00] bg-[#ff8a00]/5 text-[#ff8a00]"
                          : "border-[#1a0502]/10 text-[#1a0502]/40 hover:border-[#1a0502]/30"
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + activeSubTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 md:grid-cols-5 gap-8"
              >
                {currentDisplayItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.main>
  );
};

const MenuCard = ({ item }: { item: MenuItem }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-4 rounded-[2.5rem] border border-[#1a0502]/5 shadow-sm group flex flex-col h-full"
    >
      <div className="aspect-square bg-[#F9F6F2] rounded-[2rem] mb-4 flex items-center justify-center overflow-hidden relative">
        {/* DYNAMIC IMAGE FROM THE NEW DATA FILE */}
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col flex-1 px-1">
        <h4 className="font-bold text-[#1a0502] text-[13px] leading-tight mb-1 group-hover:text-[#ff8a00] transition-colors">
          {item.name}
        </h4>
        <p className="text-chiki-gold font-black text-sm mb-4">
          ${item.price.toFixed(2)}
        </p>

        <button
          onClick={() => addToCart(item)}
          className="mt-auto w-full py-2.5 bg-[#1a0502] text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-[#ff8a00] transition-all active:scale-95 shadow-md shadow-[#1a0502]/10"
        >
          Add +
        </button>
      </div>
    </motion.div>
  );
};

export default FullMenuPage;
