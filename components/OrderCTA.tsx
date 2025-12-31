"use client";

import { Phone, MessageCircle } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

export default function OrderCTA() {
  const handleCall = () => {
    window.location.href = `tel:${restaurantInfo.phone}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi! I'd like to place an order from ${restaurantInfo.name}`
    );
    window.open(
      `https://wa.me/${restaurantInfo.whatsapp}?text=${message}`,
      "_blank"
    );
  };

  return (
    <section className="py-20 bg-gradient-to-br from-amber-600 to-amber-700">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready to Experience Amazing Flavors?
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Whether you're craving a cozy dinner or planning a celebration,
            we're here to serve you. Call us or send a message on WhatsApp to
            place your order or make a reservation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleCall}
              className="group w-full sm:w-auto bg-white hover:bg-stone-50 text-amber-700 px-10 py-5 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl hover:scale-105"
            >
              <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              {restaurantInfo.phone}
            </button>
            <button
              onClick={handleWhatsApp}
              className="group w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl hover:scale-105"
            >
              <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
