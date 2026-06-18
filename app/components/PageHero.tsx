"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  accentText?: string;
}

export default function PageHero({ title, subtitle, backgroundImage, accentText }: PageHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const scrollProgress = Math.max(0, -rect.top / rect.height);
        setScrollY(scrollProgress * 30);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-[70vh] min-h-[500px] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY}%)` }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${backgroundImage}')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/60 via-charcoal-900/40 to-charcoal-900/80" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          className="text-gold-400 text-sm md:text-base uppercase tracking-[0.3em] mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {accentText}
        </motion.p>

        <motion.h1
          className="font-display text-5xl md:text-6xl lg:text-7xl text-ivory-50 mb-6 max-w-4xl leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {title}
        </motion.h1>

        <motion.p
          className="text-ivory-200 text-lg md:text-xl max-w-2xl font-light leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
