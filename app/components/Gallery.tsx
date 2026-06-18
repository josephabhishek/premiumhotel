"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/250701/pexels-photo-250701.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Luxury resort lobby",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.pexels.com/photos/1454075/pexels-photo-1454075.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Elegant dining experience",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/261184/pexels-photo-261184.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Luxury bedroom suite",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Spa treatment room",
    span: "md:col-span-2",
  },
  {
    src: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Infinity pool at sunset",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/210191/pexels-photo-210191.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Beach view",
    span: "md:col-span-2",
  },
  {
    src: "https://images.pexels.com/photos/1126765/pexels-photo-1126765.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Resort garden",
    span: "",
  },
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-32 lg:py-48 bg-ivory-50" id="gallery">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={containerRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
            Visual Journeys
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal-700 mb-6">
            Moments of <span className="italic">Beauty</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto leading-relaxed font-light">
            A visual narrative of transcendent luxury. Each frame captures the
            essence of lumire&apos;s refined elegance.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className={`relative overflow-hidden aspect-square ${image.span}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 + index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out"
                style={{
                  transform: hoveredIndex === index ? "scale(1.08)" : "scale(1)",
                }}
              />
              <motion.div
                className="absolute inset-0 bg-charcoal-900/40 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.p
                  className="text-ivory-50 font-display text-lg md:text-xl"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{
                    y: hoveredIndex === index ? 0 : 10,
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {image.alt}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a
            href="/gallery"
            className="inline-block px-10 py-4 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-semibold hover:bg-charcoal-800 transition-colors"
          >
            View Full Gallery
          </a>
        </motion.div>
      </div>
    </section>
  );
}
