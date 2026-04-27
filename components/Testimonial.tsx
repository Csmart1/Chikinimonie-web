"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Tobi Adeyemi",
    role: "Regular Customer",
    stars: 5,
    image: "/images/portrait1.png",
    text: "This is easily the best dining experience I've had. The Jollof is perfect every time. I love that I can just scan the menu at my table to order without waiting for a waiter. It makes everything so fast and professional.",
  },
  {
    id: 2,
    name: "Blessing Okafor",
    role: "Local Resident",
    stars: 5,
    image: "/images/portrait2.png",
    text: "The hygiene standards here are 10/10. The kitchen is clean and the environment is very comfortable. Their proteins are well-seasoned and grilled exactly how I like them. It’s a premium spot but the food still tastes like home.",
  },
  {
    id: 3,
    name: "Segun Arinze",
    role: "Tech Professional",
    stars: 4.5,
    image: "/images/portrait3.png",
    text: "I come here for the atmosphere and the speed. The staff are incredibly professional, and you can tell they really care about the quality of the ingredients they serve.",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % reviews.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-[#F9F6F2]">
      <div className="max-w-7xl mx-auto px-10">
        {/* HEADER - Global and Professional */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-6">
          <div className="space-y-4 text-left">
            <h4 className="text-chiki-gold font-black uppercase tracking-[0.4em] text-[10px]">
              Guest Experiences
            </h4>
            <h2 className="text-xl md:text-4xl font-black text-[#1a0502] tracking-tighter uppercase">
              What They Say
            </h2>
            <div className="w-20 h-1 bg-chiki-gold rounded-full"></div>
          </div>
        </div>

        <div className="relative min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full bg-white rounded-[2.5rem] p-10 md:p-14 shadow-sm border border-[#1a0502]/5 flex flex-col md:flex-row gap-10 items-center"
            >
              {/* IMAGE SECTION - Now using real human images */}
              <div className="flex-shrink-0">
                <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-[#F9F6F2]">
                  <img
                    src={reviews[index].image}
                    alt={reviews[index].name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* CONTENT SECTION */}
              <div className="flex-1 space-y-6 text-center md:text-left">
                <div className="flex justify-center md:justify-start gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < Math.floor(reviews[index].stars)
                          ? "text-chiki-gold fill-chiki-gold"
                          : "text-chiki-gold/20"
                      }
                    />
                  ))}
                </div>

                <p className="text-lg md:text-xl font-medium text-[#1a0502]/70 leading-relaxed italic">
                  "{reviews[index].text}"
                </p>

                <div>
                  <h5 className="text-lg font-black text-[#1a0502] uppercase tracking-tight">
                    {reviews[index].name}
                  </h5>
                  <span className="text-[10px] font-bold text-chiki-gold uppercase tracking-widest">
                    {reviews[index].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-4 mt-5">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border border-[#1a0502]/10 flex items-center justify-center text-[#1a0502] hover:bg-[#1a0502] hover:text-white transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="w-12 h-12 rounded-full border border-[#1a0502]/10 flex items-center justify-center text-[#1a0502] hover:bg-[#1a0502] hover:text-white transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
