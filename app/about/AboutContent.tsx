"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  {
    year: "1952",
    title: "The Beginning",
    description:
      "Lumire was founded by the distinguished Moretti family, who envisioned a sanctuary where elegance met tranquility. The original 12-room retreat quickly became a haven for discerning travelers.",
  },
  {
    year: "1978",
    title: "A New Chapter",
    description:
      "The resort expanded to include the iconic Ocean Wing, designed by renowned architect Hiroshi Tanaka. His vision brought Japanese minimalism to Mediterranean luxury.",
  },
  {
    year: "1995",
    title: "The Spa Sanctuary",
    description:
      "Our world-renowned spa was unveiled, featuring treatments inspired by ancient healing traditions from Bali, Thailand, and beyond. A 20,000 sq ft wellness paradise was born.",
  },
  {
    year: "2010",
    title: "Sustainable Luxury",
    description:
      "Lumire became the first luxury resort in the region to achieve carbon neutrality. Solar panels, rainwater harvesting, and marine conservation became integral to our operations.",
  },
  {
    year: "2024",
    title: "Modern Excellence",
    description:
      "Today, Lumire continues to set new standards in hospitality while honoring our heritage. Our commitment to personalized service remains unchanged.",
  },
];

const values = [
  {
    title: "Timeless Elegance",
    description:
      "We believe true luxury transcends trends. Every element of Lumire is designed to be enduringly beautiful, from our architecture to our service philosophy.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Personalized Service",
    description:
      "Every guest is unique. Our dedicated team anticipates your needs, creating bespoke experiences that feel effortlessly perfect.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: "Environmental Stewardship",
    description:
      "We are guardians of our paradise. From coral restoration to zero-waste kitchens, sustainability is woven into every decision we make.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
  },
  {
    title: "Culinary Excellence",
    description:
      "Our kitchens are led by chefs who have trained in Michelin-starred establishments. We source locally, cook passionately, and present artfully.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
];

const stats = [
  { number: "70+", label: "Years of Excellence" },
  { number: "8,000+", label: "Guests Annually" },
  { number: "96%", label: "Return Guest Rate" },
  { number: "127", label: "Team Members" },
];

export default function AboutContent() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  const timelineInView = useInView(timelineRef, { once: true, margin: "-100px" });
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* Intro Section */}
      <section className="py-24 lg:py-32 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
                Welcome to Lumire
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-700 leading-tight mb-8">
                More Than a Resort,
                <br />
                <span className="italic">A Way of Life</span>
              </h2>
              <div className="space-y-6 text-charcoal-600 leading-relaxed font-light">
                <p>
                  Nestled on seven hectares of pristine beachfront, Lumire has been a beacon of refined luxury since 1952. What began as a intimate retreat for the world&apos;s most discerning travelers has evolved into a sanctuary that honors its heritage while embracing modern excellence.
                </p>
                <p>
                  Every stone, every thread, every moment at Lumire is intentional. We don&apos;t simply offer accommodation; we craft experiences that linger in the memory long after our guests return home. Our team of 127 hospitality artisans work tirelessly to ensure that every stay feels like a homecoming.
                </p>
                <p>
                  From the hand-laid Italian marble in our lobby to the hand-selected linens in your suite, luxury here is felt, not flaunted. We invite you to discover what happens when timeless elegance meets contemporary comfort.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Lumire resort luxury pool"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 aspect-square overflow-hidden border-8 border-ivory-50 shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/250701/pexels-photo-250701.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Lumire elegant details"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section ref={timelineRef} className="py-24 lg:py-32 bg-gradient-to-b from-ivory-100 to-ivory-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
              Our History
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-700">
              A Journey Through Time
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gold-200" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className={`relative flex items-center gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.15 }}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                  <span className="text-gold-500 font-display text-5xl">{item.year}</span>
                  <h3 className="font-display text-xl text-charcoal-700 mt-2 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-charcoal-500 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gold-500 rounded-full border-4 border-ivory-50" />

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-24 lg:py-32 bg-charcoal-900 text-ivory-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">
              What Guides Us
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-ivory-50">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="text-center p-8"
                initial={{ opacity: 0, y: 40 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gold-500/10 text-gold-400 rounded-full mb-6">
                  {value.icon}
                </div>
                <h3 className="font-display text-xl text-ivory-50 mb-4">
                  {value.title}
                </h3>
                <p className="text-ivory-300 font-light leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <span className="font-display text-5xl md:text-6xl text-charcoal-800">
                  {stat.number}
                </span>
                <p className="text-charcoal-700 mt-2 uppercase tracking-wider text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-24 lg:py-32 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3756165/pexels-photo-3756165.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Lumire team member"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden mt-12">
                  <img
                    src="https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Lumire concierge"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
                Our Team
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-700 leading-tight mb-8">
                Artisans of
                <br />
                <span className="italic">Hospitality</span>
              </h2>
              <div className="space-y-6 text-charcoal-600 leading-relaxed font-light">
                <p>
                  Behind every memorable stay at Lumire stands a dedicated team of hospitality professionals. From our front desk ambassadors who remember your name to our housekeeping artisans who fold towels into elegant sculptures, each team member is selected for their passion and trained for perfection.
                </p>
                <p>
                  Our leadership team brings together industry veterans from the world&apos;s most prestigious hotels, united by a shared vision of redefining luxury hospitality for the modern era.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="border-l-2 border-gold-500 pl-4">
                  <h4 className="font-display text-lg text-charcoal-700">Alessandro Moretti</h4>
                  <p className="text-charcoal-500 text-sm">General Manager</p>
                </div>
                <div className="border-l-2 border-gold-500 pl-4">
                  <h4 className="font-display text-lg text-charcoal-700">Sophie Chen</h4>
                  <p className="text-charcoal-500 text-sm">Director of Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-ivory-100 to-ivory-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal-700 mb-6">
            Experience Our Story Firsthand
          </h2>
          <p className="text-charcoal-500 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            We invite you to become part of the Lumire legacy. Let us show you why generations of travelers have made us their sanctuary.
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
