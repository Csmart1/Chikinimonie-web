"use client";
import React, { useState, useEffect } from "react";
import BrandLogo from "./BrandLogo";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const [isMobileMenuDropdownOpen, setIsMobileMenuDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Restaurant", slug: "restaurant" },
    { name: "Pastries", slug: "pastries" },
    { name: "Coffee", slug: "coffee" }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-12 flex justify-between items-center ${
          isScrolled 
            ? "py-4 bg-black/80 backdrop-blur-2xl border-b border-white/10 shadow-2xl" 
            : "py-10 bg-transparent"
        }`}
      >
        {/* LEFT: LOGO */}
        <div className="flex-1">
          <BrandLogo />
        </div>

        {/* CENTER: NAV LINKS (Desktop) */}
        <div className="hidden md:flex flex-1 justify-center items-center space-x-10">
          <a href="/" className="text-white/90 hover:text-chiki-gold font-bold text-xs uppercase tracking-[0.2em] transition-all">
            Home
          </a>
          
          <div 
            className="relative py-2 group"
            onMouseEnter={() => setIsDesktopMenuOpen(true)}
            onMouseLeave={() => setIsDesktopMenuOpen(false)}
          >
            <button className="flex items-center gap-1 text-white/90 group-hover:text-chiki-gold font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer">
              Menu 
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDesktopMenuOpen ? "rotate-180" : ""}`} />
            </button>
            
            <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 w-48 transition-all duration-300 origin-top ${
              isDesktopMenuOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
            }`}>
              <div className="bg-[#1a0502] backdrop-blur-3xl border border-white/10 rounded-2xl p-2 shadow-2xl">
                {menuItems.map((item) => (
                  <a 
                    key={item.slug}
                    href={`#${item.slug}`}
                    className="block px-4 py-3 text-white/60 hover:text-chiki-gold hover:bg-white/5 rounded-xl text-[10px] uppercase tracking-widest font-bold transition-all"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a href="#contact" className="text-white/90 hover:text-chiki-gold font-bold text-xs uppercase tracking-[0.2em] transition-all">
            Contact
          </a>
          <a href="#about" className="text-white/90 hover:text-chiki-gold font-bold text-xs uppercase tracking-[0.2em] transition-all">
            About
          </a>
        </div>

        {/* RIGHT: CTA & Hamburger */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <div className="hidden md:block">
            <a href="#menu" className="bg-gradient-to-r from-[#ff8a00] to-[#ff6b00] text-white px-9 py-3.5 rounded-full font-black text-[11px] uppercase tracking-wider shadow-[0_10px_25px_rgba(255,107,0,0.3)] hover:shadow-[0_15px_35px_rgba(255,107,0,0.5)] hover:-translate-y-0.5 transition-all duration-300 active:scale-95">
              Order Now
            </a>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white/90 hover:text-chiki-gold transition-colors"
          >
            {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU (Untitled UI Style) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] pt-32 px-10 flex flex-col md:hidden"
          >
            <div className="flex flex-col space-y-8 items-start">
              <a 
                href="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-bold text-white/90 hover:text-chiki-gold transition-all"
              >
                Home
              </a>

              {/* Mobile Dropdown */}
              <div className="w-full">
                <button 
                  onClick={() => setIsMobileMenuDropdownOpen(!isMobileMenuDropdownOpen)}
                  className="flex items-center justify-between w-full text-2xl font-bold text-white/90 hover:text-chiki-gold transition-all"
                >
                  Menu
                  <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${isMobileMenuDropdownOpen ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {isMobileMenuDropdownOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 mt-4 space-y-4 border-l border-white/10"
                    >
                      {menuItems.map((item) => (
                        <a
                          key={item.slug}
                          href={`#${item.slug}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block text-lg font-medium text-white/50 hover:text-chiki-gold transition-all"
                        >
                          {item.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-bold text-white/90 hover:text-chiki-gold transition-all"
              >
                Contact
              </a>
              <a 
                href="#about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-bold text-white/90 hover:text-chiki-gold transition-all"
              >
                About
              </a>

              {/* Mobile Order Now - Keeping your design */}
              <div className="pt-10 w-full">
                <a 
                  href="#menu" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-block bg-gradient-to-r from-[#ff8a00] to-[#ff6b00] text-white px-9 py-4 rounded-full font-black text-sm uppercase tracking-wider shadow-lg active:scale-95 transition-all w-full text-center"
                >
                  Order Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;