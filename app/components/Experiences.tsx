"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    title: "Spa & Wellness",
    description:
      "Surrender to healing rituals inspired by ancient traditions. Our world-class spa offers transformative treatments in serene surroundings.",
    image:
      "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
  {
    title: "Fine Dining",
    description:
      "Experience culinary artistry at our signature restaurant, where Mediterranean flavors meet innovative technique.",
    image:
      "https://images.pexels.com/photos/2608046/pexels-photo-2608046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Infinity Pool",
    description:
      "Drift in crystalline waters that seem to merge with the endless horizon. Cabanas and attentive service complete the experience.",
    image:
      "https://images.pexels.com/photos/261104/pexels-photo-261104.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 16v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
  },
  {
    title: "Private Beach",
    description:
      "Pristine sands and azure waters await. Enjoy exclusive beach service, water sports, and unforgettable sunset moments.",
    image:
      "https://images.pexels.com/photos/3250652/pexels-photo-3250652.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
    ),
  },
];

export default function Experiences() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      className="relative py-32 lg:py-48"
      id="experiences"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3221850/pexels-photo-3221850.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Resort background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal-900/70" />
      </div>

      <div ref={containerRef} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">
            Curated Moments
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory-50 mb-6">
            Signature <span className="italic">Experiences</span>
          </h2>
          <p className="text-ivory-200/70 max-w-2xl mx-auto leading-relaxed font-light">
            Discover a collection of thoughtfully curated experiences designed
            to rejuvenate your spirit and create lasting memories.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              className="glass-card p-8 md:p-10 group"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="text-gold-500 bg-gold-100/20 p-3 rounded-lg">
                  {experience.icon}
                </div>
                <h3 className="font-display text-2xl text-charcoal-700 group-hover:text-charcoal-900 transition-colors">
                  {experience.title}
                </h3>
              </div>
              <p className="text-charcoal-600 leading-relaxed mb-6 font-light">
                {experience.description}
              </p>
              <div className="relative overflow-hidden rounded-lg aspect-[16/9]">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <motion.button
                className="mt-6 flex items-center gap-2 text-charcoal-700 hover:text-gold-600 transition-colors text-sm uppercase tracking-widest font-medium"
                whileHover={{ x: 5 }}
              >
                Learn More
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="/experiences"
            className="inline-block px-10 py-4 bg-ivory-50 text-charcoal-700 border border-ivory-50 text-sm uppercase tracking-widest font-medium hover:bg-transparent hover:text-ivory-50 transition-colors"
          >
            Explore All Experiences
          </a>
        </motion.div>
      </div>
    </section>
  );
}
