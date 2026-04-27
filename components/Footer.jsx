"use client";
import { motion } from "framer-motion";
import { SiInstagram, SiFacebook, SiX } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";

// Fixed variants definition to stop the red underline error
const fadeInSide = (direction) => ({
  hidden: { opacity: 0, x: direction === "left" ? -30 : 30 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  },
});

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative pt-20 pb-10 overflow-hidden text-white border-t border-white/5"
      style={{ background: "var(--chiki-bg, #2a0a04)" }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-chiki-gold/50 to-transparent opacity-30" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* BRAND COLUMN */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInSide('left')}
            className="space-y-6 lg:col-span-1"
          >
            {/* Replaced manual text with your BrandLogo component */}
            <div className="scale-110 origin-left">
               <BrandLogo />
            </div>

            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              From gourmet pastries to artisanal coffee, experience a world of
              flavor crafted with perfection.
            </p>
            <div className="flex gap-4">
              {[SiInstagram, SiFacebook, SiX].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, color: "#facc15" }}
                  className="p-3 rounded-full bg-white/5 border border-white/10 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* LINK COLUMNS */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 lg:col-span-3">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-chiki-gold">
                Quick Links
              </h4>
              <ul className="space-y-4">
                {["Home", "Menu", "About", "Contact"].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-sm text-white/50 hover:text-white transition-colors flex items-center group"
                    >
                      {item}
                      <ArrowUpRight
                        size={14}
                        className="ml-1 opacity-0 group-hover:opacity-100 transition-all -translate-y-1"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-chiki-gold">
                Our Menu
              </h4>
              <ul className="space-y-4">
                {["Pastries", "Coffee", "Signature Dishes", "Desserts"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 col-span-2 lg:col-span-1">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-chiki-gold">
                Operating Hours
              </h4>
              <div className="space-y-3">
                <p className="text-sm text-white/80 font-bold">Mon — Fri</p>
                <p className="text-xs text-white/50 italic tracking-wider">08:00 AM - 10:00 PM</p>
                <div className="h-px w-8 bg-chiki-gold/30 my-2" />
                <p className="text-sm text-white/80 font-bold">Sat — Sun</p>
                <p className="text-xs text-white/50 italic tracking-wider">09:00 AM - 11:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-medium">
            &copy; {currentYear} Chikinimonie. All Rights Reserved.
          </p>

          <div className="flex gap-8">
            <a href="#" className="text-[10px] text-white/30 hover:text-white transition-colors uppercase tracking-widest">
              Privacy Policy
            </a>
            <a href="#" className="text-[10px] text-white/30 hover:text-white transition-colors uppercase tracking-widest">
              Terms of Service
            </a>
          </div>

          <div className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-black italic">
            Developed by RalphX
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;