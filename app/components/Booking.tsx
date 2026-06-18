"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Booking() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [formState, setFormState] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
    roomType: "deluxe",
    name: "",
    email: "",
    requests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic - connect to Supabase here if needed
    alert("Booking inquiry submitted. Our concierge will contact you within 24 hours.");
  };

  return (
    <section
      className="relative py-32 lg:py-48"
      id="booking"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Luxury suite background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-900/50" />
      </div>

      <div ref={containerRef} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">
            Reserve Your Journey
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory-50 mb-6">
            Begin Your <span className="italic">Escape</span>
          </h2>
          <p className="text-ivory-200/70 max-w-2xl mx-auto leading-relaxed font-light">
            Submit your inquiry and our dedicated concierge team will craft
            your personalized reservation within 24 hours.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="glass-card max-w-4xl mx-auto p-8 md:p-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                Check In
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 bg-ivory-50/50 border border-charcoal-200 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                value={formState.checkIn}
                onChange={(e) =>
                  setFormState({ ...formState, checkIn: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                Check Out
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 bg-ivory-50/50 border border-charcoal-200 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                value={formState.checkOut}
                onChange={(e) =>
                  setFormState({ ...formState, checkOut: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                Guests
              </label>
              <select
                className="w-full px-4 py-3 bg-ivory-50/50 border border-charcoal-200 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors appearance-none"
                value={formState.guests}
                onChange={(e) =>
                  setFormState({ ...formState, guests: e.target.value })
                }
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5+ Guests</option>
              </select>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-3">
              Select Your Suite
            </label>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { value: "deluxe", label: "Deluxe Ocean View", price: "From $890" },
                { value: "grand", label: "Grand Suite", price: "From $1,450" },
                { value: "presidential", label: "Presidential Villa", price: "From $3,200" },
              ].map((room) => (
                <label
                  key={room.value}
                  className={`cursor-pointer p-4 border transition-all ${
                    formState.roomType === room.value
                      ? "border-gold-500 bg-gold-50/30"
                      : "border-charcoal-200 hover:border-gold-400"
                  }`}
                >
                  <input
                    type="radio"
                    name="roomType"
                    value={room.value}
                    checked={formState.roomType === room.value}
                    onChange={(e) =>
                      setFormState({ ...formState, roomType: e.target.value })
                    }
                    className="hidden"
                  />
                  <p className="font-display text-charcoal-700 mb-1">
                    {room.label}
                  </p>
                  <p className="text-charcoal-500 text-sm">{room.price}</p>
                </label>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-ivory-50/50 border border-charcoal-200 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                placeholder="Your name"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-ivory-50/50 border border-charcoal-200 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                placeholder="your@email.com"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
              Special Requests
            </label>
            <textarea
              className="w-full px-4 py-3 bg-ivory-50/50 border border-charcoal-200 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors resize-none h-32"
              placeholder="Share any special requests or preferences..."
              value={formState.requests}
              onChange={(e) =>
                setFormState({ ...formState, requests: e.target.value })
              }
            />
          </div>

          <motion.button
            type="submit"
            className="w-full py-4 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-medium hover:bg-charcoal-800 transition-colors"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            Request Reservation
          </motion.button>

          <p className="text-center text-charcoal-500 text-sm mt-4">
            Our concierge will respond within 24 hours to confirm your reservation.
          </p>

          <div className="text-center mt-6">
            <p className="text-charcoal-500">
              Prefer to speak with someone?{" "}
              <a href="/contact" className="text-gold-600 hover:text-gold-700 transition-colors">
                Contact our team directly
              </a>
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
