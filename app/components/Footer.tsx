"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

const footerLinks = [
  { name: "About", href: "/about" },
  { name: "Rooms", href: "/rooms" },
  { name: "Experiences", href: "/experiences" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
];

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <footer className="relative bg-charcoal-900 text-ivory-100" id="contact">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={containerRef}
          className="py-20 lg:py-32"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="grid lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
            <div className="lg:col-span-2">
              <h3 className="font-display text-4xl lg:text-5xl text-ivory-50 mb-6">
                Lumire
              </h3>
              <p className="text-ivory-300 leading-relaxed font-light max-w-md mb-8">
                A sanctuary of refined elegance where every moment is crafted for
                discerning travelers seeking transcendent luxury.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-ivory-300">
                  <MapPin className="w-5 h-5 text-gold-500" />
                  <span>1 Paradise Bay, Maldives</span>
                </div>
                <div className="flex items-center gap-3 text-ivory-300">
                  <Phone className="w-5 h-5 text-gold-500" />
                  <span>+1 (888) LUMIRE-1</span>
                </div>
                <div className="flex items-center gap-3 text-ivory-300">
                  <Mail className="w-5 h-5 text-gold-500" />
                  <span>reservations@lumire.com</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-ivory-50 font-display text-lg mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {footerLinks.slice(0, 5).map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-ivory-400 hover:text-gold-400 transition-colors font-light"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-ivory-50 font-display text-lg mb-6">
                Follow Our Journey
              </h4>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, name: "Instagram" },
                  { icon: Facebook, name: "Facebook" },
                  { icon: Twitter, name: "Twitter" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="w-10 h-10 flex items-center justify-center border border-ivory-600 text-ivory-400 hover:border-gold-500 hover:text-gold-500 transition-colors"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              <h4 className="text-ivory-50 font-display text-lg mt-8 mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.slice(5).map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-ivory-400 hover:text-gold-400 transition-colors font-light"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-ivory-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-ivory-500 text-sm font-light">
                © 2024 Lumire Hotel & Resort. All rights reserved.
              </p>
              <p className="text-ivory-600 text-sm font-light">
                Crafted with elegance
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
