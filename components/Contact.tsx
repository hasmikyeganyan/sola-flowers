"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";
import type { LucideIcon } from "lucide-react";

function InstagramIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

type ContactItem = {
  icon: LucideIcon | typeof InstagramIcon;
  label: string;
  value: string;
  href: string;
};

const contactItems: ContactItem[] = [
  {
    icon: Phone,
    label: "Phone",
    value: "(323) 555-0184",
    href: "tel:+13235550184",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Los Angeles, California",
    href: "https://maps.google.com/?q=Los+Angeles,+CA",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@sola.flowers.la",
    href: "https://www.instagram.com/sola.flowers.la",
  },
];

const hours = [
  { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday", time: "11:00 AM – 5:00 PM" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-cream overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-0 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px] translate-x-1/4 -translate-y-1/4 rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(196,148,148,0.1) 0%, transparent 65%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-20 flex flex-col items-center gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-4"
          >
            <span className="h-px w-10 bg-champagne" />
            <span className="font-body text-xs tracking-[0.42em] text-champagne uppercase">
              Get in Touch
            </span>
            <span className="h-px w-10 bg-champagne" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="font-display font-light text-dark leading-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Let&apos;s Create Something{" "}
            <em className="italic text-gradient">Beautiful</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-dark/55 max-w-xl leading-relaxed"
          >
            Whether you&apos;re planning a wedding, ordering a gift, or simply
            craving a touch of beauty — we&apos;d love to hear from you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact info cards */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="glass rounded-2xl p-6 flex flex-col gap-3 group glow-champagne hover:glow-champagne transition-all duration-300 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-champagne/15 group-hover:bg-champagne/25 transition-colors">
                      <Icon size={18} className="text-champagne" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="font-body text-xs tracking-[0.25em] text-dark/40 uppercase mb-1">
                        {item.label}
                      </div>
                      <div className="font-body text-sm text-dark/80 group-hover:text-dark transition-colors">
                        {item.value}
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Hours card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-champagne/15">
                  <Clock size={18} className="text-champagne" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-body text-xs tracking-[0.25em] text-dark/40 uppercase">
                    Business Hours
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between">
                    <span className="font-body text-sm text-dark/60">{h.day}</span>
                    <span className="font-body text-sm text-dark/80 font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
            style={{ minHeight: "480px" }}
          >
            {/* Champagne frame */}
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-champagne/20 z-10 pointer-events-none" />

            <iframe
              title="Sola Flowers location — Los Angeles, CA"
              src="https://maps.google.com/maps?q=Los+Angeles,+CA&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "480px", filter: "sepia(18%) saturate(90%) brightness(1.02)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Location pin label */}
            <div className="absolute bottom-5 left-5 z-20 glass rounded-xl px-4 py-3 flex items-center gap-2.5 shadow-lg">
              <span className="text-base">📍</span>
              <div>
                <p className="font-body text-xs font-medium text-dark tracking-wide">Sola Flowers</p>
                <p className="font-body text-[11px] text-dark/50">Los Angeles, California</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
