"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MapPin,
  Utensils,
  ArrowRight,
  Info,
} from "lucide-react";
import { useCart } from "../app/context/CartContext";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const {
    cartItems,
    updateQuantity,
    removeItem,
    checkoutMode,
    setCheckoutMode,
    tableNumber,
    deliveryDetails,
    setDeliveryDetails,
  } = useCart();

  // Local state to handle the two-step "slide out" for delivery details
  const [showDeliveryForm, setShowDeliveryForm] = useState(false);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const deliveryFee = checkoutMode === "delivery" ? 15.0 : 0.0;
  const total = subtotal + deliveryFee;

  const isFormComplete =
    deliveryDetails.name && deliveryDetails.phone && deliveryDetails.address;

  const handlePlaceOrder = () => {
    // 1. YOUR SETTINGS
    const PHONE_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

    if (!PHONE_NUMBER) {
      console.error("WhatsApp number is not configured.");
      return;
    }
    // 2. FORMAT THE ITEM LIST
    const itemList = cartItems
      .map(
        (item) =>
          `• ${item.quantity}x ${item.name} ($${(item.price * item.quantity).toFixed(2)})`,
      )
      .join("\n");

    // 3. BUILD THE HEADER WITH BOLDING (*) AND SPACING (\n\n)
    const header =
      checkoutMode === "dining"
        ? `*🍽️ NEW IN-HOUSE ORDER*\n\n*Table:* ${tableNumber || "Manual Entry"}`
        : `*🚚 NEW DELIVERY ORDER*\n\n*Name:* ${deliveryDetails.name}\n*Phone:* ${deliveryDetails.phone}\n*Address:* ${deliveryDetails.address}\n*Landmark:* ${deliveryDetails.landmark || "N/A"}`;

    // 4. ASSEMBLE FINAL MESSAGE WITH CLEAR VERTICAL GAPS
    const message = `${header}\n\n*--- ORDER ITEMS ---*\n${itemList}\n\n*Subtotal:* $${subtotal.toFixed(2)}\n*Delivery:* $${deliveryFee.toFixed(2)}\n*---*\n*TOTAL: $${total.toFixed(2)}*`;

    const encodedMessage = encodeURIComponent(message);

    // 5. SMART REDIRECT LOGIC
    // Check if user is on mobile
    const isMobile = /iPhone|Android/i.test(navigator.userAgent);

    if (isMobile) {
      // Use the deep link protocol for a seamless jump on mobile
      window.location.href = `whatsapp://send?phone=${PHONE_NUMBER}&text=${encodedMessage}`;
    } else {
      // On desktop, use the API link in a smaller popup window for a cleaner look
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encodedMessage}`;
      window.open(
        whatsappUrl,
        "WhatsApp",
        "width=600,height=700,status=no,scrollbars=yes,resizable=yes",
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1a0502]/60 backdrop-blur-sm z-[100]"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#F9F6F2] z-[101] shadow-2xl flex flex-col"
          >
            {/* HEADER */}
            <div className="p-8 border-b border-[#1a0502]/5 flex justify-between items-center bg-white">
              <h2 className="text-2xl font-black text-[#1a0502] tracking-tighter uppercase">
                Your Selection
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-[#F9F6F2] rounded-full transition-colors text-[#1a0502]"
              >
                <X size={24} />
              </button>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* SERVICE TOGGLE */}
              <div className="flex bg-white p-1 rounded-2xl border border-[#1a0502]/10 shadow-sm">
                <button
                  onClick={() => {
                    setCheckoutMode("dining");
                    setShowDeliveryForm(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${checkoutMode === "dining" ? "bg-[#1a0502] text-white shadow-md" : "text-[#1a0502]/40"}`}
                >
                  <Utensils size={14} /> Dining In
                </button>
                <button
                  onClick={() => setCheckoutMode("delivery")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${checkoutMode === "delivery" ? "bg-[#1a0502] text-white shadow-md" : "text-[#1a0502]/40"}`}
                >
                  <MapPin size={14} /> Delivery
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-20 opacity-20 text-[#1a0502]">
                  <ShoppingBag size={64} className="mx-auto mb-4" />
                  <p className="font-bold uppercase tracking-widest text-xs">
                    Your cart is empty
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* DINING NOTE */}
                  {checkoutMode === "dining" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-white border border-[#1a0502]/5 p-4 rounded-2xl flex gap-3 items-start"
                    >
                      <Info
                        size={18}
                        className="text-[#ff8a00] shrink-0 mt-0.5"
                      />
                      <p className="text-[11px] font-medium text-[#1a0502]/70 leading-relaxed">
                        Please ensure you are comfortably seated at your table
                        before placing your order so our team can serve you
                        promptly.
                      </p>
                    </motion.div>
                  )}

                  {/* CART ITEMS */}
                  {!showDeliveryForm &&
                    cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 bg-white p-4 rounded-3xl shadow-sm border border-[#1a0502]/5"
                      >
                        <div className="w-20 h-20 bg-[#F9F6F2] rounded-2xl flex-shrink-0 overflow-hidden border border-[#1a0502]/5 relative">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                              onError={(e) => {
                              }}
                            />
                             ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#1a0502]/20 font-black text-[10px]">
                              NO IMG
                            </div>
                          )}
                        </div>
                        <div className="flex-1 py-1">
                          <div className="flex justify-between">
                            <h4 className="font-black text-[#1a0502] text-sm">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 hover:scale-110 transition-transform"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-[#ff8a00] font-black mt-1">
                            ${item.price.toFixed(2)}
                          </p>
                          <div className="flex items-center gap-3 mt-3 bg-[#F9F6F2] w-fit rounded-xl px-2 py-1 border border-[#1a0502]/5">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 text-[#1a0502]"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-black text-xs w-4 text-center text-[#1a0502]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 text-[#1a0502]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                  {/* DELIVERY FORM STEP */}
                  <AnimatePresence>
                    {checkoutMode === "delivery" && showDeliveryForm && (
                      <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="space-y-5 py-2"
                      >
                        <button
                          onClick={() => setShowDeliveryForm(false)}
                          className="text-[10px] font-black uppercase text-[#ff8a00] flex items-center gap-2 mb-4"
                        >
                          ← Back to Items
                        </button>

                        <div>
                          <label className="text-[10px] font-black uppercase text-[#1a0502]/40 tracking-widest ml-2 mb-2 block">
                            Full Name
                          </label>
                          <input
                            type="text"
                            placeholder="Enter your name"
                            className="w-full bg-white border border-[#1a0502]/10 p-4 rounded-2xl text-sm text-[#1a0502] outline-none focus:border-[#ff8a00]"
                            value={deliveryDetails.name}
                            onChange={(e) =>
                              setDeliveryDetails({
                                ...deliveryDetails,
                                name: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-black uppercase text-[#1a0502]/40 tracking-widest ml-2 mb-2 block">
                            Phone Number
                          </label>
                          <input
                            type="tel" // This triggers the number pad on mobile
                            inputMode="numeric" // Extra hint for mobile browsers
                            placeholder="e.g. 08012345678"
                            className="w-full bg-white border border-[#1a0502]/10 p-4 rounded-2xl text-sm text-[#1a0502] outline-none focus:border-[#ff8a00]"
                            value={deliveryDetails.phone}
                            onChange={(e) => {
                              // REGEX: Replace anything that is NOT a number with an empty string
                              const onlyNums = e.target.value.replace(
                                /[^0-9]/g,
                                "",
                              );
                              setDeliveryDetails({
                                ...deliveryDetails,
                                phone: onlyNums,
                              });
                            }}
                          />
                          <p className="text-[9px] text-[#1a0502]/50 italic mt-2 ml-2">
                            We only use your number to clarify delivery
                            directions or provide order updates. Your privacy is
                            our priority.
                          </p>
                        </div>

                        <div>
                          <label className="text-[10px] font-black uppercase text-[#1a0502]/40 tracking-widest ml-2 mb-2 block">
                            Precise Address
                          </label>
                          <input
                            type="text"
                            placeholder="Street Address / Apartment No."
                            className="w-full bg-white border border-[#1a0502]/10 p-4 rounded-2xl text-sm text-[#1a0502] outline-none focus:border-[#ff8a00]"
                            value={deliveryDetails.address}
                            onChange={(e) =>
                              setDeliveryDetails({
                                ...deliveryDetails,
                                address: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-black uppercase text-[#1a0502]/40 tracking-widest ml-2 mb-2 block">
                            Nearby Landmark (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Opposite the big bank"
                            className="w-full bg-white border border-[#1a0502]/10 p-4 rounded-2xl text-sm text-[#1a0502] outline-none focus:border-[#ff8a00]"
                            value={deliveryDetails.landmark || ""}
                            onChange={(e) =>
                              setDeliveryDetails({
                                ...deliveryDetails,
                                landmark: e.target.value,
                              })
                            }
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* SUMMARY AREA */}
            <div className="p-8 bg-white border-t border-[#1a0502]/5 space-y-4">
              <div className="space-y-2 text-sm font-bold text-[#1a0502]/60">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#1a0502]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-[#1a0502]">
                    {checkoutMode === "delivery"
                      ? `$${deliveryFee.toFixed(2)}`
                      : "FREE"}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-[#1a0502]/10">
                <span className="font-black text-xl text-[#1a0502]">Total</span>
                <span className="font-black text-2xl text-[#ff8a00]">
                  ${total.toFixed(2)}
                </span>
              </div>

              {checkoutMode === "delivery" && !showDeliveryForm ? (
                <button
                  onClick={() => setShowDeliveryForm(true)}
                  disabled={cartItems.length === 0}
                  className="w-full bg-[#1a0502] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 disabled:opacity-30"
                >
                  Continue to Details <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  disabled={
                    cartItems.length === 0 ||
                    (checkoutMode === "delivery" && !isFormComplete)
                  }
                  className="w-full bg-[#1a0502] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-[#ff8a00] transition-all duration-500 mt-4 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {checkoutMode === "dining" && tableNumber
                    ? `Order for Table ${tableNumber}`
                    : "Place Order on WhatsApp →"}
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
