"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    label: "Fresh & Hot Now",
    title: (
      <>
        Taste the Crunch <br /> of Perfection{" "}
        <span className="italic font-light">with</span>{" "}
        <span className="text-chiki-gold">chikinimonie</span>
      </>
    ),
    desc: "From gourmet pastries to artisanal coffee and signature restaurant dishes, experience a world of flavor crafted with perfection.",
  },
  {
    label: "Quality & Flavor",
    title: (
      <>
        Experience the <br /> <span className="text-chiki-gold">Authentic</span>{" "}
        Taste <br /> of Premium Dining
      </>
    ),
    desc: "Savor the finest ingredients sourced locally and prepared by expert chefs to bring you a dining experience that feels just like home.",
  },
];

// Food plate in the animated background
const bgImages = ["/images/hero-bg.png", "/images/chikini.jpg"];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const bgTimer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 7000);
    return () => clearInterval(bgTimer);
  }, []);

  const slideVariants = {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 50 },
  };

  return (
    <section className="relative min-h-fit md:min-h-screen flex items-center pt-24 pb-6 md:pt-40 lg:pt-48 md:pb-16 overflow-hidden">
      {/* ANIMATED BACKGROUND (No extra dark overlay added) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={bgIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={bgImages[bgIndex]}
            alt="Background"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-8 lg:gap-12 items-center w-full relative z-10">
        {/* TEXT CONTENT (Left-aligned on mobile and desktop) */}
        <div className="space-y-3 md:space-y-6 flex flex-col justify-center items-start text-left order-1">
          {/* Pill label: hidden on mobile to save space, shown on desktop */}
          <div className="hidden md:block h-10 overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={`label-${index}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl"
              >
                <span className="w-2 h-2 rounded-full bg-chiki-gold animate-pulse"></span>
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/90">
                  {slides[index].label}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="min-h-[110px] md:min-h-[180px] lg:min-h-[240px] overflow-hidden relative flex items-center">
            <AnimatePresence mode="wait">
              <motion.h1
                key={`title-${index}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.6, ease: "circOut", delay: 0.1 }}
                className="text-3xl sm:text-4xl lg:text-6xl font-black leading-[1.1] text-white tracking-tighter"
              >
                {slides[index].title}
              </motion.h1>
            </AnimatePresence>
          </div>

          <div className="min-h-[48px] md:min-h-[60px] lg:min-h-[80px] overflow-hidden relative mt-[-4px] md:mt-[-15px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${index}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.6, ease: "circOut", delay: 0.2 }}
                className="text-xs sm:text-sm lg:text-base text-white/80 max-w-md leading-relaxed"
              >
                {slides[index].desc}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* BUTTONS: Stacked full-width & centered on mobile, side-by-side on desktop */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 pt-1 w-full sm:w-auto">
            <Link href="/full-menu" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-gradient-to-r from-[#ff8a00] to-[#ff6b00] text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:-translate-y-1 transition-all duration-500">
                Order Now 🍗
              </button>
            </Link>

            <Link
              href="/full-menu"
              className="w-full sm:w-auto text-center group relative text-white font-bold text-xs uppercase tracking-widest py-3 px-8 rounded-full border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 sm:border-0 sm:bg-transparent sm:backdrop-blur-none sm:px-0 sm:py-1.5"
            >
              View Menu
              <span className="hidden sm:block absolute bottom-0 left-0 w-1/2 h-0.5 bg-chiki-gold transition-all duration-500 group-hover:w-full"></span>
            </Link>
          </div>

          {/* STATS AREA (Compact gap on mobile) */}
          <div className="flex gap-8 lg:gap-12 pt-4 mt-1 border-t border-white/10 w-full justify-start">
            <div>
              <p className="text-xl md:text-2xl font-black text-white">500+</p>
              <p className="text-[8px] md:text-[9px] uppercase text-white/50 font-bold tracking-widest">
                Happy Customers
              </p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-black text-chiki-gold">
                4.9★
              </p>
              <p className="text-[8px] md:text-[9px] uppercase text-white/50 font-bold tracking-widest">
                Top Rated
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: PLATE IMAGE (Hidden on mobile; shown on desktop) */}
        <div className="hidden md:flex relative order-2 flex-col items-center">
          <div className="relative flex justify-center items-center w-full">
            <div className="absolute w-[90%] h-[90%] bg-chiki-gold/10 blur-[80px] md:blur-[120px] rounded-full animate-pulse"></div>

            <div className="relative z-10 w-full max-w-[400px] lg:max-w-[500px] aspect-square rounded-full border-2 border-chiki-gold/30 p-4 bg-white/5 backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="w-full h-full rounded-full border border-white/10 flex items-center justify-center bg-[#1a0502]/40 overflow-hidden relative">
                <Image
                  src="/images/hero-bg.png"
                  alt="Signature Jollof Rice"
                  fill
                  priority
                  className="object-cover scale-110 hover:scale-118 transition-transform duration-700"
                  sizes="500px"
                />
              </div>
            </div>

            <div className="z-20 absolute top-[10%] left-0 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
              <span className="text-xl">🔥</span>
              <p className="text-[10px] font-black text-white uppercase tracking-tighter">
                #1 Best <br /> Seller
              </p>
            </div>

            <div className="z-20 absolute bottom-[15%] right-[-5%] bg-gradient-to-br from-[#ff8a00] to-[#ff6b00] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3">
              <span className="text-xl">🕒</span>
              <p className="text-[10px] font-black text-white uppercase tracking-tighter">
                30 Min <br /> Delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;