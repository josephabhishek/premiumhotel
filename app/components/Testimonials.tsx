"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote:
      "Every moment at Lumire felt like a dream. The attention to detail, the impeccable service, and the serene beauty created memories that will last a lifetime.",
    author: "Alexandra Chen",
    location: "Singapore",
    rating: 5,
    image:
      "https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote:
      "We stayed at the Presidential Villa for our anniversary. The private chef, the infinity pool, the ocean views — it exceeded every expectation we had.",
    author: "Marcus & Eleanor Wright",
    location: "London",
    rating: 5,
    image:
      "https://images.pexels.com/photos/3756165/pexels-photo-3756165.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote:
      "The spa experience was transformative. I arrived exhausted and left feeling completely renewed. This is what true luxury feels like.",
    author: "Isabella Romano",
    location: "Milan",
    rating: 5,
    image:
      "https://images.pexels.com/photos/3756180/pexels-photo-3756180.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 lg:py-48 bg-gradient-to-b from-ivory-100 to-ivory-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={containerRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
            Our Guests
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal-700 mb-6">
            Stories of <span className="italic">Refined Moments</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto leading-relaxed font-light">
            Discover what our cherished guests share about their transformative
            experiences at Lumire.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              className="glass-card p-8 lg:p-10 relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
              whileHover={{ y: -5 }}
            >
              <div className="absolute top-8 right-8 text-gold-400/20 font-display text-8xl leading-none pointer-events-none font-serif">
                &ldquo;
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-gold-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-charcoal-600 leading-relaxed mb-8 font-light italic text-lg">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-lg text-charcoal-700">
                    {testimonial.author}
                  </p>
                  <p className="text-charcoal-400 text-sm">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
