"use client";

import { Phone, MessageCircle } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

export default function Hero() {
  const handleCall = () => {
    window.location.href = `tel:${restaurantInfo.phone}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi! I'd like to make a reservation at ${restaurantInfo.name}`
    );
    window.open(
      `https://wa.me/${restaurantInfo.whatsapp}?text=${message}`,
      "_blank"
    );
  };

  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-wide">
          {restaurantInfo.name}
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 font-light tracking-wide">
          {restaurantInfo.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleCall}
            className="group w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Call Now
          </button>
          <button
            onClick={handleWhatsApp}
            className="group w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Order on WhatsApp
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-stone-50 to-transparent" />
    </section>
  );
}
