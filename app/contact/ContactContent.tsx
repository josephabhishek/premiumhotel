"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const contactInfo = [
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Address",
    lines: ["Lumire Hotel & Resort", "1 Paradise Bay", "Maldives"],
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Phone",
    lines: ["Reservations: +1 (888) LUMIRE-1", "Concierge: +1 (888) LUMIRE-2"],
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email",
    lines: ["reservations@lumire.com", "concierge@lumire.com"],
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Concierge Hours",
    lines: ["Available 24/7", "For all guest requests"],
  },
];

const inquiryTypes = [
  { value: "reservation", label: "Room Reservation" },
  { value: "experience", label: "Experience Booking" },
  { value: "group", label: "Group Booking" },
  { value: "event", label: "Private Event" },
  { value: "wedding", label: "Wedding Inquiry" },
  { value: "other", label: "Other" },
];

export default function ContactContent() {
  const formRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true, margin: "-100px" });
  const mapInView = useInView(mapRef, { once: true, margin: "-100px" });

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    inquiryType: "reservation",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Contact Info Cards */}
      <section className="py-16 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                className="bg-ivory-50 p-6 border border-ivory-200 hover:border-gold-400 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-gold-500 mb-4">{info.icon}</div>
                <h3 className="font-display text-lg text-charcoal-700 mb-2">
                  {info.title}
                </h3>
                {info.lines.map((line) => (
                  <p key={line} className="text-charcoal-500 text-sm">
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section ref={formRef} className="py-24 lg:py-32 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
                Send Us a Message
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-charcoal-700 mb-6">
                We&apos;d Love to Hear from You
              </h2>
              <p className="text-charcoal-500 leading-relaxed mb-10">
                Whether you have questions, special requests, or are ready to book your stay, our dedicated team is here to assist. Fill out the form below and we&apos;ll respond within 24 hours.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 p-8 text-center"
                >
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-charcoal-700 mb-2">
                    Message Sent
                  </h3>
                  <p className="text-charcoal-500">
                    Thank you for reaching out. Our team will respond within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-ivory-50 border border-ivory-300 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                        value={formState.firstName}
                        onChange={(e) =>
                          setFormState({ ...formState, firstName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-ivory-50 border border-ivory-300 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                        value={formState.lastName}
                        onChange={(e) =>
                          setFormState({ ...formState, lastName: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 bg-ivory-50 border border-ivory-300 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 bg-ivory-50 border border-ivory-300 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                      Type of Inquiry *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 bg-ivory-50 border border-ivory-300 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors appearance-none"
                      value={formState.inquiryType}
                      onChange={(e) =>
                        setFormState({ ...formState, inquiryType: e.target.value })
                      }
                    >
                      {inquiryTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-charcoal-600 text-sm uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-ivory-50 border border-ivory-300 text-charcoal-700 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors resize-none"
                      placeholder="Tell us about your inquiry or request..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-charcoal-700 text-ivory-50 text-sm uppercase tracking-widest font-semibold hover:bg-charcoal-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="sticky top-32">
                <div className="bg-charcoal-900 text-ivory-100 p-8 lg:p-12 mb-8">
                  <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">
                    Immediate Assistance
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl text-ivory-50 mb-6">
                    Our Concierge is Standing By
                  </h3>
                  <p className="text-ivory-300 leading-relaxed mb-8">
                    For urgent requests or to make an immediate reservation, call our
                    24/7 concierge line. We&apos;re always here to help.
                  </p>
                  <a
                    href="tel:+18888888888"
                    className="inline-flex items-center gap-3 text-gold-400 hover:text-gold-300 transition-colors"
                  >
                    <Phone className="w-6 h-6" />
                    <span className="text-lg font-display">+1 (888) LUMIRE-1</span>
                  </a>
                </div>

                <div className="bg-ivory-100 p-8">
                  <h4 className="font-display text-lg text-charcoal-700 mb-4">
                    Response Time
                  </h4>
                  <p className="text-charcoal-500 text-sm leading-relaxed mb-6">
                    Our team typically responds within a few hours during business
                    days. For faster assistance, please call our concierge directly.
                  </p>

                  <h4 className="font-display text-lg text-charcoal-700 mb-4">
                    Office Hours
                  </h4>
                  <div className="text-charcoal-500 text-sm space-y-1">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday - Sunday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section ref={mapRef} className="py-24 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={mapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
              Location
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal-700">
              Find Us
            </h2>
          </motion.div>

          <motion.div
            className="relative aspect-video bg-ivory-200 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={mapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.pexels.com/photos/3221850/pexels-photo-3221850.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt="Lumire Resort aerial view"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-charcoal-900/30 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gold-400 mx-auto mb-4" />
                <p className="font-display text-2xl text-ivory-50">
                  Lumire Hotel & Resort
                </p>
                <p className="text-ivory-200">1 Paradise Bay, Maldives</p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-ivory-50 p-6 text-center">
              <h4 className="font-display text-lg text-charcoal-700 mb-2">
                From Male Airport
              </h4>
              <p className="text-charcoal-500 text-sm">
                45-minute seaplane journey directly to our private jetty
              </p>
            </div>
            <div className="bg-ivory-50 p-6 text-center">
              <h4 className="font-display text-lg text-charcoal-700 mb-2">
                Transfer Service
              </h4>
              <p className="text-charcoal-500 text-sm">
                Complimentary private transfers included with all bookings
              </p>
            </div>
            <div className="bg-ivory-50 p-6 text-center">
              <h4 className="font-display text-lg text-charcoal-700 mb-2">
                GPS Coordinates
              </h4>
              <p className="text-charcoal-500 text-sm">
                Lat: 3.2028° N, Long: 73.2207° E
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-ivory-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-gold-600 text-sm uppercase tracking-[0.3em] mb-4">
              Questions
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal-700">
              Frequently Asked
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "What time is check-in and check-out?",
                a: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in or late check-out can be arranged based on availability—please contact our team in advance.",
              },
              {
                q: "Is the resort all-inclusive?",
                a: "We offer both room-only and all-inclusive packages. Our all-inclusive option covers all meals, select beverages, water sports, and spa treatments. Contact reservations for package details.",
              },
              {
                q: "What is your cancellation policy?",
                a: "Cancellations made 14+ days before arrival receive a full refund. Cancellations within 14 days forfeit 50% of the room rate. Special considerations apply during peak season.",
              },
              {
                q: "Do you accommodate dietary restrictions?",
                a: "Absolutely. Our culinary team can accommodate all dietary requirements including vegetarian, vegan, gluten-free, kosher, halal, and specific allergies. Please inform us at the time of booking.",
              },
              {
                q: "Is the resort suitable for children?",
                a: "Lumire welcomes guests of all ages. Our Kids Club provides supervised activities for children aged 4-12, while families with younger children can arrange babysitting services.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="border-b border-ivory-200 pb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="font-display text-lg text-charcoal-700 mb-2">
                  {faq.q}
                </h3>
                <p className="text-charcoal-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
