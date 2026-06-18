"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const rooms = [
  {
    name: "Deluxe Ocean View",
    description:
      "Wake to breathtaking ocean vistas from your private terrace. Featuring king-size bedding and an elegant seating area.",
    price: "From $890",
    size: "65 sqm",
    guests: "2 guests",
    image:
      "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1200",
    amenities: ["Ocean View", "Private Terrace", "Marble Bathroom"],
  },
  {
    name: "Grand Suite",
    description:
      "A sanctuary of refined elegance with separate living quarters, panoramic windows, and curated art pieces throughout.",
    price: "From $1,450",
    size: "95 sqm",
    guests: "4 guests",
    image:
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200",
    amenities: ["Living Room", "Butler Service", "Premium Minibar"],
  },
  {
    name: "Presidential Villa",
    description:
      "The pinnacle of luxury. A private estate with infinity pool, personal chef, and dedicated concierge service.",
    price: "From $3,200",
    size: "280 sqm",
    guests: "6 guests",
    image:
      "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200",
    amenities: ["Private Pool", "Personal Chef", "24/7 Concierge"],
  },
];

export default function Rooms() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      className="relative py-32 lg:py-48 bg-gradient-to-b from-ivory-100 to-ivory-50"
      id="rooms"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={containerRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
            Accommodations
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal-700 mb-6">
            Rooms & <span className="italic">Suites</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto leading-relaxed font-light">
            Each room and suite is designed as a personal sanctuary, featuring
            bespoke furnishings, breathtaking views, and thoughtful amenities
            that anticipate your every need.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <RoomCard key={room.name} room={room} index={index} isInView={isInView} />
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="/rooms"
            className="inline-block px-10 py-4 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-semibold hover:bg-charcoal-800 transition-colors"
          >
            View All Accommodations
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function RoomCard({
  room,
  index,
  isInView,
}: {
  room: (typeof rooms)[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.article
      className="group relative"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
    >
      <div className="relative overflow-hidden aspect-[4/5]">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
          <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
            <p className="text-gold-400 text-sm font-medium mb-2">
              {room.price}/night
            </p>
            <h3 className="font-display text-2xl md:text-3xl text-ivory-50 mb-3">
              {room.name}
            </h3>
            <p className="text-ivory-200/80 text-sm mb-4 line-clamp-2">
              {room.description}
            </p>

            <div className="flex items-center gap-4 text-ivory-300/60 text-xs uppercase tracking-wider mb-4">
              <span>{room.size}</span>
              <span className="w-1 h-1 rounded-full bg-ivory-300/60" />
              <span>{room.guests}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {room.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="px-3 py-1 text-xs text-ivory-200 border border-ivory-200/30 rounded-full"
                >
                  {amenity}
                </span>
              ))}
            </div>

            <motion.button
              className="w-full py-3 bg-ivory-50 text-charcoal-700 text-sm uppercase tracking-widest font-medium hover:bg-ivory-100 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Reserve This Suite
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
