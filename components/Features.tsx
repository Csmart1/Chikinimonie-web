"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, UtensilsCrossed, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <QrCode size={28} />,
    title: "Scan, Order & Pay",
    desc: "Experience a new level of convenience. Browse our digital menu, place your order, and complete your payment directly from your table, no queues, just seamless dining."
  },
  {
    icon: <UtensilsCrossed size={28} />,
    title: "Culinary Excellence",
    desc: "Our master chefs combine time-honored traditional recipes with Michelin-star presentation, ensuring every Signature dish is a masterpiece of authentic flavor and visual art."
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Unmatched Standards",
    desc: "Quality you can trust. We source our ingredients daily from local farmers and maintain a strictly sanitized, transparent kitchen environment that prioritizes your wellbeing."
  }
];

// Your new images from public/images/
const bgImages = ["/images/why-us1.jpg", "/images/why-us2.jpg"];

const Features = () => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-24 bg-[#2a0a04] overflow-hidden">
      {/* --- CINEMATIC FIXED BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={bgIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }} 
            exit={{ opacity: 0 }}
            transition={{ duration: 3, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url(${bgImages[bgIndex]})` }}
          />
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-20 space-y-4">
          <motion.h4 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-chiki-gold font-black uppercase tracking-[0.4em] text-[10px]"
          >
            The Chikinimonie Way
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-black text-white tracking-tighter" // Changed to white
          >
            Why We Are The Best
          </motion.h2>
          <div className="w-20 h-1 bg-chiki-gold mx-auto rounded-full"></div>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-white/10 group hover:scale-[1.02] transition-all duration-500"
            >
              {/* ICON AREA */}
              <div className="mb-8 w-16 h-16 bg-[#F9F6F2] rounded-[1.5rem] flex items-center justify-center text-chiki-gold group-hover:bg-[#1a0502] group-hover:text-white transition-all duration-500">
                {item.icon}
              </div>
              
              <h3 className="font-black text-xl text-[#1a0502] uppercase tracking-tight mb-4">
                {item.title}
              </h3>
              
              <p className="text-sm leading-relaxed text-[#1a0502]/60 font-medium">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;