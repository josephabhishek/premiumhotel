"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const storyPoints = [
  {
    number: "01",
    title: "Our Heritage",
    description:
      "Nestled along pristine shores, Lumire has been a sanctuary of refined elegance since 1952. Our legacy is built on generations of impeccable service.",
  },
  {
    number: "02",
    title: "The Experience",
    description:
      "We believe luxury lies in the details. From hand-selected linens to curated culinary journeys, every element is thoughtfully crafted for your pleasure.",
  },
  {
    number: "03",
    title: "Our Promise",
    description:
      "We invite you to discover a world where time stands still, where every moment is an opportunity to reconnect with what truly matters.",
  },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 lg:py-48 bg-ivory-50" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          ref={containerRef}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Luxury resort poolside view"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/20 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-8 lg:-bottom-12 lg:-right-12 w-40 lg:w-56 h-40 lg:h-56 gold-gradient opacity-20" />
          </motion.div>

          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
                Our Story
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal-700 leading-tight">
                A Legacy of
                <br />
                <span className="italic">Refined Luxury</span>
              </h2>
            </motion.div>

            {storyPoints.map((point, index) => (
              <motion.div
                key={point.number}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
              >
                <div className="flex items-start gap-6">
                  <span className="text-gold-400/60 font-display text-2xl">
                    {point.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-charcoal-700 mb-2">
                      {point.title}
                    </h3>
                    <p className="text-charcoal-500 leading-relaxed font-light">
                      {point.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <a
                href="#about"
                className="inline-flex items-center gap-3 text-charcoal-700 hover:text-gold-600 transition-colors group"
              >
                <span className="text-sm uppercase tracking-widest font-medium">
                  Read Our Full Story
                </span>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
