"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/sola.flowers.la",
    svg: (
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Sola-Flowers-La/61551346242814/?ref=NONE_xav_ig_profile_page_web&utm_source=hayashat&utm_medium=social&utm_campaign=social_follow",
    svg: (
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    ),
  },
];

export default function Footer() {
  return (
    <footer
      className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1e1410 0%, #0f0a08 100%)" }}
    >
      {/* Top soft line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/30 to-transparent" />

      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,169,110,0.5) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Logo + tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-4"
          >
            {/* Logo image with frame */}
            <div className="flex flex-col items-start gap-3">
              <div
                className="relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0"
                style={{
                  boxShadow:
                    "0 0 0 1px rgba(201,169,110,0.25), 0 0 0 4px rgba(201,169,110,0.07), 0 8px 32px rgba(0,0,0,0.4)",
                }}
              >
                <Image
                  src="/images/logo.jpg"
                  alt="Sola Flowers logo"
                  fill
                  className="object-cover"
                  sizes="80px"
                />
                {/* Champagne border overlay */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-champagne/20 pointer-events-none" />
              </div>
              <div>
                <div className="font-display text-2xl font-light tracking-[0.18em] text-white">
                  SOLA
                </div>
                <div className="font-body text-[10px] tracking-[0.42em] text-champagne/70 uppercase -mt-1">
                  Flowers
                </div>
              </div>
            </div>
            <p className="font-body text-sm text-white/40 leading-relaxed max-w-xs">
              Luxury floral artistry for life&apos;s most meaningful moments.
              Based in Los Angeles, CA.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full border border-white/10 hover:border-champagne/40 flex items-center justify-center text-white/40 hover:text-champagne transition-all duration-300"
                  aria-label={s.label}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
                    {s.svg}
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Nav links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <h4 className="font-body text-xs tracking-[0.35em] text-white/30 uppercase mb-1">
              Navigate
            </h4>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-sm text-white/50 hover:text-champagne transition-colors duration-300 w-fit group relative"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-champagne/50 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <h4 className="font-body text-xs tracking-[0.35em] text-white/30 uppercase mb-1">
              Contact
            </h4>
            <div className="flex flex-col gap-2">
              <p className="font-body text-sm text-white/50">Los Angeles, California</p>
              <a
                href="tel:+13235550184"
                className="font-body text-sm text-white/50 hover:text-champagne transition-colors w-fit"
              >
                (323) 555-0184
              </a>
            </div>

          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="font-body text-xs text-white/20 tracking-wider">
            © {new Date().getFullYear()} Sola Flowers. All rights reserved.
          </p>

          {/* Hayashat badge */}
          <motion.a
            href="https://hayashat.com/business/sola-flowers-biz-61682"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-champagne/20 hover:border-champagne/50 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 group"
          >
            <span className="text-base leading-none">🌿</span>
            <div className="flex flex-col leading-none">
              <span className="font-body text-[9px] tracking-[0.3em] uppercase text-white/30 group-hover:text-white/50 transition-colors">
                Listed on
              </span>
              <span className="font-body text-xs font-medium tracking-wide text-champagne/70 group-hover:text-champagne transition-colors">
                Hayashat
              </span>
            </div>
            <svg viewBox="0 0 24 24" className="w-3 h-3 text-white/20 group-hover:text-champagne/50 transition-colors ml-0.5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
