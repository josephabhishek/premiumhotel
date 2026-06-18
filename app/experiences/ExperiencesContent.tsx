"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const experiences = [
  {
    id: "spa",
    title: "Spa & Wellness",
    subtitle: "Restore Your Harmony",
    tagline: "Healing rituals inspired by ancient traditions",
    description:
      "Surrender to transformative treatments that blend ancient wisdom with modern techniques. Our 20,000 sq ft spa sanctuary features treatment rooms with ocean views, steam rooms, cold plunge pools, and a meditation garden. Each ritual is curated to restore your natural balance.",
    extendedDescription:
      "Our spa philosophy draws from Balinese, Thai, and Mediterranean wellness traditions. Each treatment begins with a personalized consultation to understand your needs. From the signature 'Ocean Renewal' massage to our exclusive 'Golden Cocoon' wrap, every experience is designed to transcend the ordinary.",
    image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3757164/pexels-photo-3757164.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    features: [
      { name: "Signature Treatments", items: ["Ocean Renewal Massage", "Golden Cocoon Wrap", "Hot Stone Therapy", "Aromatherapy Journey"] },
      { name: "Facilities", items: ["20 Treatment Rooms", "Steam Rooms", "Cold Plunge Pool", "Meditation Garden", "Relaxation Lounge"] },
      { name: "Wellness Programs", items: ["3-Day Detox Retreat", "Yoga & Meditation", "Stress Recovery", "Sleep Enhancement"] },
    ],
    hours: "8:00 AM - 9:00 PM",
    location: "Ground Floor, Ocean Wing",
  },
  {
    id: "dining",
    title: "Fine Dining",
    subtitle: "A Culinary Journey",
    tagline: "Where Mediterranean flavors meet innovative artistry",
    description:
      "Experience culinary excellence at Lumire's signature restaurant, Azure. Our Michelin-trained chefs craft menus that celebrate local ingredients with global sophistication. Each dish is a visual and gustatory masterpiece, served in an atmosphere of refined elegance.",
    extendedDescription:
      "Azure offers a seasonally rotating menu featuring the finest local seafood, organic produce from our garden, and premium imports. Our wine cellar houses over 800 labels from prestigious vineyards worldwide. Private dining experiences, chef's table sessions, and sommelier pairings elevate every meal.",
    image: "https://images.pexels.com/photos/2608046/pexels-photo-2608046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/2608046/pexels-photo-2608046.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    features: [
      { name: "Dining Venues", items: ["Azure Restaurant", "The Terrace", "Poolside Grill", "In-Villa Dining", "Chef's Table"] },
      { name: "Cuisine Style", items: ["Mediterranean", "Fusion", "Seafood Specialty", "Plant-Based Options"] },
      { name: "Private Experiences", items: ["Wine Pairing Dinner", "Cooking Classes", "Sunset Cocktails", "Chef's Table"] },
    ],
    hours: "Breakfast: 7 AM - 11 AM\nLunch: 12 PM - 3 PM\nDinner: 6 PM - 11 PM",
    location: "Main Building, 2nd Floor",
  },
  {
    id: "pool",
    title: "Infinity Pool",
    subtitle: "Crystal Waters, Endless Horizons",
    tagline: "Where water meets sky in perfect harmony",
    description:
      "Drift in crystalline waters that seem to merge with the endless horizon. Our infinity pool is an architectural marvel, offering unobstructed ocean views from every vantage point. Private cabanas, attentive poolside service, and sunset cocktails complete the experience.",
    extendedDescription:
      "The 75-meter infinity pool is temperature-controlled for year-round comfort. Thirteen private cabanas line the terrace, each equipped with plush daybeds, personal service button, and refreshment cooler. The poolside bar serves signature cocktails and light fare from dawn to dusk.",
    image: "https://images.pexels.com/photos/261104/pexels-photo-261104.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/261104/pexels-photo-261104.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    features: [
      { name: "Pool Features", items: ["75m Infinity Edge", "Temperature Control", "Shallow Lounge Area", "Swim-Up Bar"] },
      { name: "Services", items: ["Private Cabanas", "Poolside Dining", "Towel Service", "Sunscreen Station"] },
      { name: "Poolside Offerings", items: ["Signature Cocktails", "Light Fare", "Fresh Juices", "Ice Cream Bar"] },
    ],
    hours: "6:00 AM - 10:00 PM",
    location: "Pool Terrace, Ocean Wing",
  },
  {
    id: "beach",
    title: "Private Beach",
    subtitle: "Your Slice of Paradise",
    tagline: "Pristine sands and azure waters await",
    description:
      "Our private beach offers 500 meters of powdery white sand lapped by crystal-clear waters. Exclusive beach service includes attentive attendants, comfortable loungers, and a beachfront bar. Spectacular sunsets transform the sky into a canvas of amber and rose.",
    extendedDescription:
      "The beach is exclusively for resort guests, ensuring privacy and tranquility. Water sports equipment including paddleboards, kayaks, and snorkeling gear are complimentary. Our marine concierge can arrange diving excursions, sunset cruises, and private beach dinners for truly special occasions.",
    image: "https://images.pexels.com/photos/3250652/pexels-photo-3250652.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/210191/pexels-photo-210191.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/3221850/pexels-photo-3221850.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    features: [
      { name: "Beach Services", items: ["Private Beach Access", "Loungers & Umbrellas", "Beach Attendants", "Beachfront Bar"] },
      { name: "Water Sports", items: ["Paddleboarding", "Kayaking", "Snorkeling", "Jet Skiing"] },
      { name: "Special Experiences", items: ["Sunset Cruises", "Private Beach Dinner", "Diving Excursions", "Fishing Trips"] },
    ],
    hours: "Sunrise - Sunset",
    location: "Beachfront",
  },
  {
    id: "fitness",
    title: "Fitness & Movement",
    subtitle: "Elevate Your Energy",
    tagline: "State-of-the-art facilities with ocean views",
    description:
      "Maintain your wellness routine in our cutting-edge fitness center, featuring Technogym equipment, ocean-view yoga studios, and personal training services. Group classes range from sunrise yoga to high-intensity interval training.",
    extendedDescription:
      "Our fitness philosophy emphasizes movement as medicine. The 5,000 sq ft facility overlooks the ocean, providing an inspiring backdrop for your workout. Certified personal trainers offer customized programs, while daily group classes suit every preference and fitness level.",
    image: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/3775566/pexels-photo-3775566.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4162472/pexels-photo-4162472.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    features: [
      { name: "Equipment", items: ["Technogym Machines", "Free Weights", "Cardio Zone", "Functional Training"] },
      { name: "Classes", items: ["Sunrise Yoga", "Pilates", "HIIT Training", "Meditation Sessions"] },
      { name: "Services", items: ["Personal Training", "Fitness Assessment", "Private Sessions", "Sports Massage"] },
    ],
    hours: "6:00 AM - 9:00 PM",
    location: "Wellness Wing, 2nd Floor",
  },
  {
    id: "kids",
    title: "Kids Club",
    subtitle: "Young Explorers",
    tagline: "Adventures designed for curious minds",
    description:
      "The Lumire Kids Club offers a wonderland of supervised activities for children aged 4-12. From treasure hunts to marine biology lessons, our trained staff ensure young guests have an enriching and memorable vacation while parents enjoy well-deserved relaxation.",
    extendedDescription:
      "Our Kids Club philosophy centers on 'learning through play' and connection with nature. Activities include beach exploration, creative arts, cooking classes, and cultural experiences. Evening programs allow parents to enjoy romantic dinners while children engage in supervised fun.",
    image: "https://images.pexels.com/photos/1648376/pexels-photo-1648376.jpeg?auto=compress&cs=tinysrgb&w=1200",
    gallery: [
      "https://images.pexels.com/photos/1624602/pexels-photo-1624602.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1683953/pexels-photo-1683953.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    features: [
      { name: "Daily Activities", items: ["Beach Exploration", "Arts & Crafts", "Games", "Story Time"] },
      { name: "Educational Programs", items: ["Marine Biology", "Local Culture", "Eco-Learning", "Cooking Classes"] },
      { name: "Evening Programs", items: ["Movie Nights", "Pajama Parties", "Treasure Hunts", "Campfires"] },
    ],
    hours: "9:00 AM - 9:00 PM",
    location: "Garden Wing, Ground Floor",
  },
];

export default function ExperiencesContent() {
  const [activeExperience, setActiveExperience] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* Intro */}
      <section className="py-24 lg:py-32 bg-ivory-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
            Signature Experiences
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-700 mb-6">
            Every Moment, <span className="italic">Crafted</span>
          </h2>
          <p className="text-charcoal-500 leading-relaxed font-light max-w-2xl mx-auto">
            At Lumire, experiences go beyond activities—they become memories. Each offering is thoughtfully curated to inspire, restore, and delight, ensuring your stay transcends the ordinary.
          </p>
        </div>
      </section>

      {/* Experience Cards */}
      <section ref={contentRef} className="bg-ivory-100 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              id={experience.id}
              className="relative overflow-hidden mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/90 via-charcoal-900/50 to-charcoal-900/30" />

                <div className="absolute inset-0 flex items-center p-8 md:p-12 lg:p-16">
                  <div className="max-w-xl">
                    <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-2">
                      {experience.subtitle}
                    </p>
                    <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-ivory-50 mb-4">
                      {experience.title}
                    </h3>
                    <p className="text-ivory-200/80 leading-relaxed mb-6 hidden md:block">
                      {experience.tagline}
                    </p>
                    <button
                      onClick={() => setActiveExperience(activeExperience === experience.id ? null : experience.id)}
                      className="px-6 py-3 bg-gold-500 text-charcoal-800 text-sm uppercase tracking-widest font-semibold hover:bg-gold-400 transition-colors"
                    >
                      Explore
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {activeExperience === experience.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.4 }}
                  className="bg-ivory-50 p-8 lg:p-12"
                >
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Description */}
                    <div className="lg:col-span-2">
                      <h4 className="font-display text-xl text-charcoal-700 mb-4">
                        About This Experience
                      </h4>
                      <p className="text-charcoal-600 leading-relaxed mb-6">
                        {experience.extendedDescription}
                      </p>

                      <div className="grid sm:grid-cols-3 gap-6 text-sm mb-6">
                        <div>
                          <p className="text-charcoal-400 uppercase tracking-wider mb-1">Hours</p>
                          <p className="text-charcoal-700 whitespace-pre-line">{experience.hours}</p>
                        </div>
                        <div>
                          <p className="text-charcoal-400 uppercase tracking-wider mb-1">Location</p>
                          <p className="text-charcoal-700">{experience.location}</p>
                        </div>
                        <div>
                          <p className="text-charcoal-400 uppercase tracking-wider mb-1">Reservation</p>
                          <p className="text-charcoal-700">Recommended</p>
                        </div>
                      </div>

                      {/* Gallery */}
                      <div className="grid grid-cols-2 gap-4">
                        {experience.gallery.map((img, i) => (
                          <div key={i} className="aspect-video overflow-hidden">
                            <img
                              src={img}
                              alt={`${experience.title} gallery`}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-6">
                      {experience.features.map((feature) => (
                        <div key={feature.name} className="bg-ivory-100 p-6">
                          <h5 className="font-display text-lg text-charcoal-700 mb-3">
                            {feature.name}
                          </h5>
                          <ul className="space-y-2">
                            {feature.items.map((item) => (
                              <li key={item} className="flex items-center gap-2 text-charcoal-600 text-sm">
                                <svg className="w-4 h-4 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 pt-8 border-t border-ivory-200 flex flex-wrap items-center gap-4">
                    <a
                      href="/contact"
                      className="px-8 py-3 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-semibold hover:bg-charcoal-800 transition-colors"
                    >
                      Make a Reservation
                    </a>
                    <a
                      href="tel:+18888888888"
                      className="text-charcoal-600 hover:text-gold-600 transition-colors flex items-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Call Concierge
                    </a>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Special Packages */}
      <section className="py-24 lg:py-32 bg-charcoal-900 text-ivory-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">
              Curated Packages
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ivory-50">
              Experience Combos
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Wellness Journey",
                includes: ["3-Night Stay", "Daily Spa Treatment", "Personal Trainer Session", "Yoga Classes", "Detox Menu"],
                price: "$3,500",
              },
              {
                name: "Romantic Escape",
                includes: ["5-Night Stay in Suite", "Couples Spa Ritual", "Private Beach Dinner", "Sunset Cruise", "Champagne on Arrival"],
                price: "$5,800",
              },
              {
                name: "Family Adventure",
                includes: ["7-Night Villa Stay", "Kids Club Unlimited", "Family Water Sports", "Private Excursion", "Family Cooking Class"],
                price: "$8,200",
              },
            ].map((pkg) => (
              <div key={pkg.name} className="p-8 border border-gold-500/30 hover:border-gold-500 transition-colors">
                <h3 className="font-display text-2xl text-ivory-50 mb-4">{pkg.name}</h3>
                <ul className="space-y-3 mb-8">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-ivory-300 text-sm">
                      <svg className="w-4 h-4 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="font-display text-2xl text-gold-400 mb-4">From {pkg.price}</p>
                <a href="/contact" className="inline-block px-6 py-3 border border-gold-500 text-gold-400 text-sm uppercase tracking-widest hover:bg-gold-500 hover:text-charcoal-900 transition-colors">
                  Inquire
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-ivory-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl text-charcoal-700 mb-6">
            Let Us Craft Your Perfect Experience
          </h2>
          <p className="text-charcoal-500 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Whether you seek adventure, relaxation, or celebration, our concierge team will design a custom itinerary tailored to your desires.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-4 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-semibold hover:bg-charcoal-800 transition-colors"
          >
            Contact Our Concierge
          </a>
        </div>
      </section>
    </>
  );
}
