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

const bgImages = ["/images/resta.jpg", "/images/chikini.jpg"];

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
    <section className="relative min-h-screen flex items-center pt-32 md:pt-40 lg:pt-48 pb-16 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={bgIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={bgImages[bgIndex]}
            alt="Background"
            fill
            priority // This tells Next.js to load this immediately
            className="object-cover grayscale-[20%]"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-8 lg:gap-12 items-center w-full relative z-10">
        <div className="space-y-4 md:space-y-6 flex flex-col justify-center order-1">
          <div className="h-10 overflow-hidden relative">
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

          {/* 2. Text sizing reduced for mobile breathing room */}
          <div className="min-h-[120px] md:min-h-[180px] lg:min-h-[240px] overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.h1
                key={`title-${index}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.6, ease: "circOut", delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-6xl font-black leading-[1.1] text-white tracking-tighter"
              >
                {slides[index].title}
              </motion.h1>
            </AnimatePresence>
          </div>

          <div className="min-h-[50px] md:min-h-[60px] lg:min-h-[80px] overflow-hidden relative mt-[-10px] md:mt-[-15px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${index}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.6, ease: "circOut", delay: 0.2 }}
                className="text-xs md:text-sm lg:text-base text-white/70 max-w-md leading-relaxed"
              >
                {slides[index].desc}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4 md:gap-6 pt-2">
            <Link href="/full-menu">
              <button className="bg-gradient-to-r from-[#ff8a00] to-[#ff6b00] text-white px-6 md:px-8 py-3 rounded-full font-black text-[10px] md:text-xs uppercase tracking-widest shadow-xl hover:-translate-y-1 transition-all duration-500">
                Order Now 🍗
              </button>
            </Link>

            <button className="group relative text-white font-bold text-[10px] md:text-xs uppercase tracking-widest py-2 transition-all duration-300">
              <Link href="/full-menu">View Menu</Link>

              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-chiki-gold transition-all duration-500 group-hover:w-full"></span>
            </button>
          </div>

          {/* STATS AREA (Hidden on very small screens to save space) */}
          <div className="hidden md:flex gap-8 lg:gap-12 pt-6 border-t border-white/10">
            <div>
              <p className="text-xl md:text-2xl font-black text-white">500+</p>
              <p className="text-[8px] md:text-[9px] uppercase text-white/40 font-bold tracking-widest">
                Happy Customers
              </p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-black text-chiki-gold">
                4.9★
              </p>
              <p className="text-[8px] md:text-[9px] uppercase text-white/40 font-bold tracking-widest">
                Top Rated
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: IMAGE (Comes second on mobile) */}
        <div className="relative order-2 flex flex-col items-center">
          {/* Wrap the image and placards in their own relative div to keep them centered together */}
          <div className="relative flex justify-center items-center w-full">
            <div className="absolute w-[90%] h-[90%] bg-chiki-gold/10 blur-[80px] md:blur-[120px] rounded-full animate-pulse"></div>

            <div className="relative z-10 w-full max-w-[300px] md:max-w-[400px] lg:max-w-[500px] aspect-square rounded-full border-2 border-chiki-gold/30 p-2 md:p-4 bg-white/5 backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="w-full h-full rounded-full border border-white/10 flex items-center justify-center bg-[#1a0502]/40 overflow-hidden relative">
                {/* Added 'relative' to the div above because 'fill' needs a relative parent */}
                <Image
                  src="/images/hero-bg.png"
                  alt="Signature Jollof Rice"
                  fill
                  priority
                  className="object-cover scale-110 hover:scale-118 transition-transform duration-700"
                  sizes="(max-width: 768px) 300px, 500px"
                />
              </div>
            </div>

            {/* Labels (Placards) stay absolute to the image wrapper */}
            <div className="z-20 absolute top-[10%] left-[-5%] md:left-0 bg-white/10 backdrop-blur-xl border border-white/20 px-3 md:px-4 py-2 md:py-3 rounded-2xl shadow-2xl flex items-center gap-2 md:gap-3 animate-bounce">
              <span className="text-sm md:text-xl">🔥</span>
              <p className="text-[8px] md:text-[10px] font-black text-white uppercase tracking-tighter">
                #1 Best <br /> Seller
              </p>
            </div>

            <div className="z-20 absolute bottom-[15%] right-[-5%] bg-gradient-to-br from-[#ff8a00] to-[#ff6b00] px-4 md:px-5 py-2 md:py-3 rounded-2xl shadow-2xl flex items-center gap-2 md:gap-3">
              <span className="text-sm md:text-xl">🕒</span>
              <p className="text-[8px] md:text-[10px] font-black text-white uppercase tracking-tighter">
                30 Min <br /> Delivery
              </p>
            </div>
          </div>

          {/* This now sits safely UNDER the image wrapper on mobile */}
          <div className="flex md:hidden gap-10 mt-3 border-white/10 w-full justify-center">
            <div className="text-center">
              <p className="text-xl font-black text-white">500+</p>
              <p className="text-[8px] uppercase text-white/40 font-bold tracking-widest">
                Happy Customers
              </p>
            </div>
            <div className="text-center">
              <p className="text-xl font-black text-chiki-gold">4.9★</p>
              <p className="text-[8px] uppercase text-white/40 font-bold tracking-widest">
                Top Rated
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
