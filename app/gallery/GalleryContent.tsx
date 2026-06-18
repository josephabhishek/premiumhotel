"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const categories = [
  { id: "all", name: "All" },
  { id: "rooms", name: "Rooms & Suites" },
  { id: "dining", name: "Dining" },
  { id: "spa", name: "Spa & Wellness" },
  { id: "pool", name: "Pool & Beach" },
  { id: "exterior", name: "Exterior" },
  { id: "details", name: "Details" },
];

const galleryImages = [
  { id: 1, src: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "rooms", title: "Deluxe Ocean View Suite", span: "col-span-2 row-span-2" },
  { id: 2, src: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "rooms", title: "Grand Suite Living Area" },
  { id: 3, src: "https://images.pexels.com/photos/261184/pexels-photo-261184.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "rooms", title: "Luxury Bedroom" },
  { id: 4, src: "https://images.pexels.com/photos/2608046/pexels-photo-2608046.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "dining", title: "Azure Restaurant", span: "col-span-2" },
  { id: 5, src: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "dining", title: "Culinary Artistry" },
  { id: 6, src: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "spa", title: "Spa Treatment Room", span: "col-span-2 row-span-2" },
  { id: 7, src: "https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "spa", title: "Relaxation Lounge" },
  { id: 8, src: "https://images.pexels.com/photos/3757164/pexels-photo-3757164.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "spa", title: "Wellness Rituals" },
  { id: 9, src: "https://images.pexels.com/photos/261104/pexels-photo-261104.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "pool", title: "Infinity Pool at Sunset", span: "col-span-2" },
  { id: 10, src: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "pool", title: "Poolside Retreat" },
  { id: 11, src: "https://images.pexels.com/photos/3250652/pexels-photo-3250652.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "pool", title: "Private Beach" },
  { id: 12, src: "https://images.pexels.com/photos/3221850/pexels-photo-3221850.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "exterior", title: "Resort Aerial View", span: "col-span-2 row-span-2" },
  { id: 13, src: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "exterior", title: "Beachfront Resort" },
  { id: 14, src: "https://images.pexels.com/photos/250701/pexels-photo-250701.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "exterior", title: "Grand Entrance" },
  { id: 15, src: "https://images.pexels.com/photos/4162472/pexels-photo-4162472.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "details", title: "Yoga Session" },
  { id: 16, src: "https://images.pexels.com/photos/1454075/pexels-photo-1454075.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "details", title: "Sunset Cocktails" },
  { id: 17, src: "https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "details", title: "Spa Details", span: "col-span-2" },
  { id: 18, src: "https://images.pexels.com/photos/210191/pexels-photo-210191.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "pool", title: "Beach at Dawn" },
  { id: 19, src: "https://images.pexels.com/photos/1126765/pexels-photo-1126765.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "exterior", title: "Garden Terrace" },
  { id: 20, src: "https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=1200", category: "details", title: "Exceptional Service" },
];

export default function GalleryContent() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const currentImageIndex = filteredImages.findIndex((img) => img.id === lightboxImage);
  const currentImage = lightboxImage !== null ? filteredImages[currentImageIndex] : null;

  const navigateImage = (direction: "prev" | "next") => {
    if (lightboxImage === null) return;
    let newIndex = direction === "prev" ? currentImageIndex - 1 : currentImageIndex + 1;
    if (newIndex < 0) newIndex = filteredImages.length - 1;
    if (newIndex >= filteredImages.length) newIndex = 0;
    setLightboxImage(filteredImages[newIndex].id);
  };

  return (
    <>
      {/* Category Filter */}
      <section className="py-16 bg-ivory-100 border-b border-ivory-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 text-sm uppercase tracking-wider transition-all ${
                  activeCategory === category.id
                    ? "bg-charcoal-700 text-ivory-50"
                    : "text-charcoal-600 hover:bg-ivory-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`relative overflow-hidden cursor-pointer group ${image.span || ""}`}
                  onClick={() => setLightboxImage(image.id)}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/40 transition-colors duration-300 flex items-end justify-start">
                    <div className="p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-ivory-50 font-display text-lg">{image.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage !== null && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal-900/95 flex items-center justify-center"
            onClick={() => setLightboxImage(null)}
            ref={lightboxRef}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 text-ivory-50/70 hover:text-ivory-50 transition-colors z-10"
              onClick={() => setLightboxImage(null)}
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-4 md:left-8 text-ivory-50/50 hover:text-ivory-50 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage("prev");
              }}
            >
              <ChevronLeft className="w-10 h-10 md:w-12 md:h-12" />
            </button>

            <button
              className="absolute right-4 md:right-8 text-ivory-50/50 hover:text-ivory-50 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage("next");
              }}
            >
              <ChevronRight className="w-10 h-10 md:w-12 md:h-12" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-[90vw] max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentImage.src}
                alt={currentImage.title}
                className="max-w-full max-h-[85vh] object-contain"
              />
              <p className="text-center text-ivory-200 mt-4 font-display text-xl">
                {currentImage.title}
              </p>
              <p className="text-center text-ivory-400 text-sm">
                {currentImageIndex + 1} / {filteredImages.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Behind the Lens */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-ivory-100 to-ivory-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
            Behind The Lens
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-700 mb-6">
            Captured with Purpose
          </h2>
          <p className="text-charcoal-500 leading-relaxed font-light max-w-2xl mx-auto mb-8">
            Our gallery is curated by award-winning photographers who understand how to capture the essence of luxury. Each image tells a story of craftsmanship, attention to detail, and moments of transcendent beauty.
          </p>
          <p className="text-charcoal-400 text-sm">
            Photography by{" "}
            <span className="text-charcoal-600">Alexandre Dumont</span> &{" "}
            <span className="text-charcoal-600">Marina Liu</span>
          </p>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24 bg-charcoal-900 text-ivory-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="aspect-video relative overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Lumire video preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-gold-500/90 rounded-full flex items-center justify-center hover:bg-gold-400 hover:scale-105 transition-all border-4 border-gold-300/50">
                  <svg className="w-8 h-8 text-charcoal-800 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </button>
              </div>
            </div>
            <div>
              <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">
                Video Journey
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-ivory-50 mb-6">
                Experience Lumire in Motion
              </h2>
              <p className="text-ivory-300 leading-relaxed mb-8">
                Let our cinematic video transport you to Lumire. Witness the interplay of light and water, feel the rhythm of our service, and imagine yourself immersed in our world of refined luxury.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
              >
                Watch Full Video
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-ivory-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl text-charcoal-700 mb-6">
            Create Your Own Visual Story
          </h2>
          <p className="text-charcoal-500 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Experience the beauty in person and create memories worth capturing. Book your stay and become part of the Lumire story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/rooms"
              className="px-10 py-4 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-semibold hover:bg-charcoal-800 transition-colors"
            >
              View Our Rooms
            </a>
            <a
              href="/contact"
              className="px-10 py-4 border-2 border-charcoal-700 text-charcoal-700 text-sm uppercase tracking-widest font-medium hover:bg-charcoal-700 hover:text-ivory-50 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
