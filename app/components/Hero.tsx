"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setScrollY(Math.max(0, -rect.top));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-screen"
      id="hero"
    >
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/30 via-charcoal-900/20 to-ivory-50" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          className="text-ivory-100 text-sm md:text-base uppercase tracking-[0.3em] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Luxury Resort & Spa
        </motion.p>

        <motion.h1
          className="font-display text-5xl md:text-7xl lg:text-8xl text-ivory-50 mb-6 max-w-5xl leading-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Where Luxury Meets
          <br />
          <span className="italic text-gold-400">Elegance</span>
        </motion.h1>

        <motion.p
          className="text-ivory-200 text-lg md:text-xl max-w-2xl mb-10 font-light leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Experience transcendent luxury at Lumire. Where every moment becomes
          a cherished memory, and every detail whispers refinement.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <a
            href="#booking"
            className="px-10 py-4 bg-ivory-50 text-charcoal-700 text-sm uppercase tracking-widest font-semibold hover:bg-ivory-100 transition-colors"
          >
            Book Your Stay
          </a>
          <a
            href="#about"
            className="px-10 py-4 border border-ivory-200/50 text-ivory-50 text-sm uppercase tracking-widest font-light hover:bg-ivory-50/10 transition-colors"
          >
            Discover More
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.5,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 0.5,
        }}
      >
        <ChevronDown className="text-ivory-200 w-8 h-8" />
      </motion.div>
    </section>
  );
}
