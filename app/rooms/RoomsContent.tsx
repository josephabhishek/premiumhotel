"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Bed, Bath, Users, Maximize, Coffee, Wifi, Tv, Wind } from "lucide-react";

const rooms = [
  {
    id: "deluxe-ocean",
    name: "Deluxe Ocean View",
    tagline: "Where the horizon becomes your backdrop",
    description:
      "Wake to the gentle sound of waves and breathtaking ocean vistas from your private terrace. The Deluxe Ocean View room features floor-to-ceiling windows, a king-size bed dressed in 600-thread-count Egyptian cotton linens, and an elegant seating area perfect for morning contemplation.",
    price: 890,
    size: "65 sqm",
    maxGuests: 2,
    bedType: "King Bed",
    image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    amenities: [
      "Ocean View",
      "Private Terrace",
      "Marble Bathroom",
      "Rainfall Shower",
      "Premium Toiletries",
      "Mini Bar",
      "Coffee Machine",
      "Smart TV",
      "High-Speed WiFi",
      "Air Conditioning",
      "In-Room Safe",
      "24-Hour Room Service",
    ],
    highlights: [
      "Floor-to-ceiling windows",
      "600-thread Egyptian cotton",
      "Natural stone bathroom",
    ],
  },
  {
    id: "grand-suite",
    name: "Grand Suite",
    tagline: "A realm of personal luxury",
    description:
      "A sanctuary of refined elegance featuring separate living quarters, panoramic windows, and curated art pieces throughout. The Grand Suite offers an expanded living space ideal for entertaining or simply savoring moments of tranquility. Your personal butler ensures every need is anticipated.",
    price: 1450,
    size: "95 sqm",
    maxGuests: 4,
    bedType: "King Bed + Sofa Bed",
    image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/250701/pexels-photo-250701.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    amenities: [
      "Panoramic Ocean View",
      "Separate Living Room",
      "Dining Area",
      "Butler Service",
      "Premium Minibar",
      "Espresso Machine",
      "Marble Bathroom",
      "Bathtub with View",
      "Dual Vanities",
      "Smart Home System",
      "In-Room Safe",
      "Laundry Service",
    ],
    highlights: [
      "Butler service included",
      "Entertainment-ready space",
      "Art-curator selection",
    ],
  },
  {
    id: "ocean-penthouse",
    name: "Ocean Penthouse",
    tagline: "Above the world, with the ocean at your feet",
    description:
      "Occupying the top floor, the Ocean Penthouse offers 180-degree panoramas and a private infinity pool that seems to merge with the sea. Two bedrooms with en-suite bathrooms, a gourmet kitchen, and a dedicated entertainment space create the ultimate retreat.",
    price: 2400,
    size: "180 sqm",
    maxGuests: 6,
    bedType: "2 King Beds + Sofa Bed",
    image: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/261184/pexels-photo-261184.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    amenities: [
      "Private Infinity Pool",
      "180-Degree Ocean View",
      "Two Master Bedrooms",
      "Gourmet Kitchen",
      "Entertainment Room",
      "Private Terrace",
      "Butler & Chef Service",
      "Jacuzzi",
      "Wine Cellar",
      "Private Elevator",
      "Fitness Corner",
      "Study Room",
    ],
    highlights: [
      "Private infinity pool",
      "On-call chef service",
      "Panoramic rooftop access",
    ],
  },
  {
    id: "presidential-villa",
    name: "Presidential Villa",
    tagline: "Your private estate in paradise",
    description:
      "The pinnacle of luxury—a private estate with its own infinity pool, personal chef, and dedicated concierge team. Three bedrooms, a private spa, outdoor dining pavilion, and direct beach access create an unparalleled experience for the most discerning guests.",
    price: 3200,
    size: "280 sqm",
    maxGuests: 6,
    bedType: "3 King Beds",
    image: "https://images.pexels.com/photos/3221850/pexels-photo-3221850.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    amenities: [
      "Private Infinity Pool",
      "Private Beach Access",
      "Three Master Suites",
      "In-Villa Spa",
      "Personal Chef",
      "Private Kitchen",
      "Dedicated Concierge",
      "Outdoor Dining Pavilion",
      "Private Garden",
      "Wine Room",
      "Home Theater",
      "Private Gym",
    ],
    highlights: [
      "Private beach access",
      "Dedicated villa staff",
      "Personalized itinerary",
    ],
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  "Ocean View": <Maximize className="w-5 h-5" />,
  "Marble Bathroom": <Bath className="w-5 h-5" />,
  "Butler Service": <Users className="w-5 h-5" />,
  "Coffee Machine": <Coffee className="w-5 h-5" />,
  "High-Speed WiFi": <Wifi className="w-5 h-5" />,
  "Smart TV": <Tv className="w-5 h-5" />,
  "Air Conditioning": <Wind className="w-5 h-5" />,
  "King Bed": <Bed className="w-5 h-5" />,
};

export default function RoomsContent() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* Filter/Overview Section */}
      <section className="py-16 bg-ivory-100 border-b border-ivory-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {["All Rooms", "Ocean View", "Suites", "Villas"].map((filter) => (
              <button
                key={filter}
                className="px-6 py-3 text-charcoal-600 hover:text-charcoal-900 uppercase tracking-wider transition-colors"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section ref={contentRef} className="py-24 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="space-y-32">
            {rooms.map((room, index) => (
              <motion.article
                key={room.id}
                id={room.id}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                {/* Image Side */}
                <div className={`relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <motion.img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/20 to-transparent" />
                  </div>

                  <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 w-48 aspect-square overflow-hidden border-4 border-ivory-50 shadow-2xl hidden md:block">
                    <img
                      src={room.gallery[0]}
                      alt={`${room.name} detail`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <div className="mb-6">
                    <span className="text-gold-500 font-display text-lg">
                      From ${room.price.toLocaleString()}
                    </span>
                    <span className="text-charcoal-400 text-sm ml-2">per night</span>
                  </div>

                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-700 mb-3">
                    {room.name}
                  </h2>

                  <p className="text-charcoal-500 italic mb-6">{room.tagline}</p>

                  <p className="text-charcoal-600 leading-relaxed mb-8">
                    {room.description}
                  </p>

                  {/* Quick Stats */}
                  <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-ivory-200">
                    <div className="flex items-center gap-2">
                      <Maximize className="w-5 h-5 text-gold-500" />
                      <span className="text-charcoal-600">{room.size}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-gold-500" />
                      <span className="text-charcoal-600">Up to {room.maxGuests} guests</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bed className="w-5 h-5 text-gold-500" />
                      <span className="text-charcoal-600">{room.bedType}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-8">
                    {room.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-3 mb-2">
                        <Check className="w-5 h-5 text-gold-500" />
                        <span className="text-charcoal-600">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Amenities */}
                  <div className="mb-10">
                    <button
                      onClick={() => setSelectedRoom(selectedRoom === room.id ? null : room.id)}
                      className="text-gold-600 text-sm uppercase tracking-wider hover:text-gold-700 transition-colors flex items-center gap-2"
                    >
                      View All Amenities
                      <svg
                        className={`w-4 h-4 transition-transform ${selectedRoom === room.id ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {selectedRoom === room.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4"
                      >
                        {room.amenities.map((amenity) => (
                          <div key={amenity} className="flex items-center gap-2 text-charcoal-500 text-sm">
                            <Check className="w-4 h-4 text-gold-400" />
                            {amenity}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.a
                      href="/contact?room=deluxe-ocean"
                      className="px-8 py-4 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-semibold text-center hover:bg-charcoal-800 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Reserve This Room
                    </motion.a>
                    <motion.a
                      href="#contact"
                      className="px-8 py-4 border-2 border-charcoal-700 text-charcoal-700 text-sm uppercase tracking-widest font-medium text-center hover:bg-charcoal-700 hover:text-ivory-50 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Request Details
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-gradient-to-b from-ivory-100 to-ivory-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl text-charcoal-700">
              Compare Our Rooms
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b-2 border-charcoal-200">
                  <th className="py-4 text-left font-display text-lg text-charcoal-700">
                    Feature
                  </th>
                  {rooms.map((room) => (
                    <th
                      key={room.id}
                      className="py-4 text-center font-display text-lg text-charcoal-700"
                    >
                      {room.name.split(" ")[0]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-ivory-200">
                  <td className="py-4 text-charcoal-600">Size</td>
                  {rooms.map((room) => (
                    <td key={room.id} className="py-4 text-center text-charcoal-700">
                      {room.size}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-ivory-200">
                  <td className="py-4 text-charcoal-600">Max Guests</td>
                  {rooms.map((room) => (
                    <td key={room.id} className="py-4 text-center text-charcoal-700">
                      {room.maxGuests}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-ivory-200">
                  <td className="py-4 text-charcoal-600">Private Pool</td>
                  {rooms.map((room) => (
                    <td key={room.id} className="py-4 text-center">
                      {room.amenities.some((a) => a.includes("Pool")) ? (
                        <Check className="w-5 h-5 text-gold-500 mx-auto" />
                      ) : (
                        <span className="text-charcoal-300">—</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-ivory-200">
                  <td className="py-4 text-charcoal-600">Butler Service</td>
                  {rooms.map((room) => (
                    <td key={room.id} className="py-4 text-center">
                      {room.amenities.includes("Butler Service") ? (
                        <Check className="w-5 h-5 text-gold-500 mx-auto" />
                      ) : (
                        <span className="text-charcoal-300">—</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-ivory-200">
                  <td className="py-4 text-charcoal-600">Butler/Concierge</td>
                  {rooms.map((room) => (
                    <td key={room.id} className="py-4 text-center">
                      {room.amenities.some((a) => a.includes("Butler") || a.includes("Concierge")) ? (
                        <Check className="w-5 h-5 text-gold-500 mx-auto" />
                      ) : (
                        <span className="text-charcoal-300">—</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-ivory-200 border-b-2">
                  <td className="py-4 text-charcoal-600 font-medium">
                    Starting Price
                  </td>
                  {rooms.map((room) => (
                    <td
                      key={room.id}
                      className="py-4 text-center font-display text-lg text-charcoal-700"
                    >
                      ${room.price.toLocaleString()}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-charcoal-900 text-ivory-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl text-ivory-50 mb-6">
            Ready to Reserve Your Sanctuary?
          </h2>
          <p className="text-ivory-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Our reservations team is available 24/7 to assist with your booking.
            Special requests, private events, and group bookings are warmly welcomed.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-gold-500 text-charcoal-800 text-sm uppercase tracking-widest font-semibold hover:bg-gold-400 transition-colors"
          >
            Contact Reservations
          </a>
        </div>
      </section>
    </>
  );
}
