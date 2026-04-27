"use client";
import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';

const cultureImages = [
  "/images/culture2.jpg",
  "/images/culture3.jpg",
  "/images/culture1.jpg",
  "/images/chikini.jpg",
  "/images/macchiatto.png",
  "/images/why-us2.jpg",
];

const CultureScroll = () => {
  const images = [...cultureImages, ...cultureImages];
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Settings - Reduced imageWidth for smaller visual footprint
  const speed = -1.2; 
  const imageWidth = 256; // 240px width + 16px gap
  const totalWidth = cultureImages.length * imageWidth;

  useAnimationFrame(() => {
    if (isPaused) return;
    let currentX = x.get();
    let newX = currentX + speed;
    const wrappedX = ((newX % totalWidth) - totalWidth) % totalWidth;
    x.set(wrappedX);
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        let newX = x.get() - e.deltaX;
        const wrappedX = ((newX % totalWidth) - totalWidth) % totalWidth;
        x.set(wrappedX);
      }
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [x, totalWidth]);

  return (
    <section className="py-16 bg-[#F9F6F2]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* --- RE-STYLED HEADER: STRAIGHT LINE --- */}
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-8 border-b border-[#1a0502]/5 pb-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-lg md:text-xl font-black text-[#1a0502] uppercase tracking-tighter">
              A Visual Narrative
            </h2>
            <div className="hidden md:block w-8 h-[1px] bg-chiki-gold"></div>
            <p className="text-[#1a0502]/40 text-[8px] font-black uppercase tracking-[0.2em]">
              Moments from the table
            </p>
          </div>
          
          <div className="text-[8px] font-bold text-chiki-gold uppercase tracking-widest mt-1 md:mt-0">
            Slide to explore —
          </div>
        </div>

        <div 
          ref={containerRef}
          className="relative overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseDown={() => setIsPaused(true)}
          onMouseUp={() => setIsPaused(false)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div 
            style={{ x }}
            drag="x"
            onDrag={(e, info) => {
              let newX = x.get() + info.delta.x;
              const wrappedX = ((newX % totalWidth) - totalWidth) % totalWidth;
              x.set(wrappedX);
            }}
            onDragStart={() => setIsPaused(true)}
            onDragEnd={() => setIsPaused(false)}
            className="flex gap-4"
          >
            {images.map((src, index) => (
              <div
                key={index}
                // Reduced width (240px) and shorter aspect ratio
                className="relative w-[240px] aspect-[4/3] flex-shrink-0 overflow-hidden rounded-2xl border border-[#1a0502]/5 shadow-sm"
              >
                <img
                  src={src}
                  alt={`Moment ${index}`}
                  className="w-full h-full object-cover pointer-events-none transition-transform duration-700 hover:scale-110"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CultureScroll;