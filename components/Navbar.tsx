"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream/90 backdrop-blur-xl shadow-sm border-b border-blush/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-2.5">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-blush/40 group-hover:border-champagne/50 transition-colors duration-300 flex-shrink-0">
              <Image
                src="/images/logo.jpg"
                alt="Sola Flowers logo"
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className={`font-display text-xl font-light tracking-[0.18em] transition-colors duration-300 group-hover:text-champagne ${scrolled ? "text-dark" : "text-white"}`}>
                SOLA
              </span>
              <span className={`font-body text-[10px] tracking-[0.38em] uppercase mt-[-2px] transition-colors duration-300 ${scrolled ? "text-rose-dust" : "text-champagne/70"}`}>
                Flowers
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`font-body text-sm tracking-widest hover:text-champagne transition-colors duration-300 uppercase relative group ${scrolled ? "text-dark-800/75" : "text-white/85"}`}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-champagne group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden md:flex btn-primary items-center gap-2 px-6 py-2.5 rounded-full font-body text-sm tracking-widest uppercase relative overflow-hidden z-10"
          >
            <span className="relative z-10">Contact Us</span>
          </a>

          {/* Mobile toggle */}
          <button
            className={`md:hidden p-2 transition-colors duration-300 ${scrolled ? "text-dark" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cream/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <button
              className="absolute top-6 right-6 text-dark"
              onClick={() => setMenuOpen(false)}
            >
              <X size={26} />
            </button>

            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="font-display text-4xl font-light tracking-wider text-dark hover:text-champagne transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="#contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.38 }}
              className="btn-primary mt-4 px-10 py-3 rounded-full font-body text-sm tracking-widest uppercase"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
