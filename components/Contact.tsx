"use client";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Phone, MapPin, Send, ChevronDown } from "lucide-react";

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7 fill-chiki-gold" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .081 5.363.079 11.97c0 2.112.552 4.175 1.598 6.013L0 24l6.135-1.61a11.893 11.893 0 005.911 1.569h.005c6.608 0 11.971-5.366 11.974-11.974a11.9 11.9 0 00-3.481-8.47z"/>
  </svg>
);

const Contact = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("General Inquiry");

  const subjects = ["General Inquiry", "Laying a Complaint", "Event Booking", "Partnership"];

  const fadeInSide = (direction: "left" | "right"): Variants => ({
    hidden: { opacity: 0, x: direction === "left" ? -30 : 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  });

  return (
    <section id="contact" className="py-16 md:py-20 bg-[#F9F6F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* COMPACT CENTERED HEADING */}
        <div className="text-center mb-12 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-black text-[#1a0502] tracking-tighter uppercase leading-[1.0]"
          >
            contact us
          </motion.h2>
          <div className="w-12 h-1 bg-chiki-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* LEFT CARD: FORM */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInSide("left")}
            className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-[#1a0502]/5 shadow-sm"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-widest text-[#1a0502]/40 ml-4 italic">Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 focus:ring-1 focus:ring-chiki-gold outline-none text-[#1a0502] font-semibold transition-all placeholder:text-[#1a0502]/20"
                />
              </div>

              {/* CLICK-ONLY DROPDOWN */}
              <div className="space-y-1 relative">
                <label className="text-[9px] font-black uppercase tracking-widest text-[#1a0502]/40 ml-4 italic">Subject</label>
                <div 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full bg-[#F9F6F2] rounded-2xl px-6 py-4 flex justify-between items-center cursor-pointer group"
                >
                  <span className="text-[#1a0502] font-black uppercase text-[10px] tracking-widest">{selectedSubject}</span>
                  <ChevronDown className={`text-chiki-gold transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} size={16} />
                </div>
                
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute top-full left-0 w-full mt-2 bg-white border border-[#1a0502]/5 rounded-2xl shadow-xl z-50 overflow-hidden p-1"
                    >
                      {subjects.map((sub) => (
                        <div 
                          key={sub}
                          onClick={() => { setSelectedSubject(sub); setIsDropdownOpen(false); }}
                          className="px-5 py-3 rounded-xl hover:bg-[#F9F6F2] text-[#1a0502] font-bold uppercase text-[9px] tracking-widest cursor-pointer transition-colors"
                        >
                          {sub}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-widest text-[#1a0502]/40 ml-4 italic">Message</label>
                <textarea 
                  rows={3}
                  placeholder="How can we help you?"
                  className="w-full bg-[#F9F6F2] border-none rounded-2xl px-6 py-4 focus:ring-1 focus:ring-chiki-gold outline-none text-[#1a0502] font-semibold resize-none transition-all placeholder:text-[#1a0502]/20"
                ></textarea>
              </div>

              <motion.button 
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#1a0502] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 hover:bg-chiki-gold transition-all"
              >
                Send Message
                <Send size={14} />
              </motion.button>
            </form>
          </motion.div>

          {/* RIGHT CARD: INFO & MAP */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInSide("right")}
            className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-[#1a0502]/5 shadow-sm flex flex-col justify-between"
          >
            <div className="mb-6">
              <h4 className="text-chiki-gold font-black uppercase tracking-[0.4em] text-[10px] mb-6">
                Get in Touch
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="p-4 rounded-2xl border border-[#1a0502]/5 hover:bg-[#F9F6F2] transition-all flex flex-col items-start">
                  <WhatsAppIcon />
                  <h5 className="font-black text-[#1a0502] uppercase text-[9px] mt-3 tracking-widest">WhatsApp</h5>
                  <p className="text-[8px] text-[#1a0502]/40 font-bold uppercase">Instant Chat</p>
                </a>

                <a href="#" className="p-4 rounded-2xl border border-[#1a0502]/5 hover:bg-[#F9F6F2] transition-all flex flex-col items-start">
                  <Phone className="text-chiki-gold" size={24} />
                  <h5 className="font-black text-[#1a0502] uppercase text-[9px] mt-3 tracking-widest">Call Us</h5>
                  <p className="text-[8px] text-[#1a0502]/40 font-bold uppercase">Direct Line</p>
                </a>
              </div>
            </div>

            <div className="relative w-full h-[220px] bg-[#f0f0f0] rounded-[2rem] overflow-hidden border border-[#1a0502]/5">
              <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 300" preserveAspectRatio="none">
                <path d="M-50,150 Q100,140 200,160 T450,150" stroke="#1a0502" strokeWidth="12" fill="none" />
                <path d="M150,-50 Q160,100 140,200 T150,350" stroke="#1a0502" strokeWidth="8" fill="none" />
                <path d="M0,50 C100,60 200,40 400,100" stroke="#1a0502" strokeWidth="4" fill="none" />
                <circle cx="150" cy="155" r="30" stroke="#1a0502" strokeWidth="1" fill="none" opacity="0.3"/>
              </svg>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -inset-6 bg-chiki-gold/20 rounded-full animate-ping"></div>
                  <div className="relative bg-chiki-gold p-4 rounded-full shadow-2xl">
                    <MapPin size={20} className="text-white fill-white/20" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-xl text-center">
                <p className="text-[9px] font-black text-[#1a0502] uppercase tracking-widest">
                  Chikinimonie, Akure
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;