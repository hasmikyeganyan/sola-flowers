"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Layout: g1 large (col-span-2 row-span-2), g2-g3 right column, g4-g9 fill bottom rows
// 3-col grid: 4 + 1 + 1 + 6 = 12 cells = 3 × 4 rows — zero gaps
const galleryItems = [
  { src: "/images/g1.jpg", alt: "Sola Flowers signature arrangement", cls: "col-span-2 md:row-span-2" },
  { src: "/images/g2.jpg", alt: "Sola Flowers bouquet", cls: "" },
  { src: "/images/g3.jpg", alt: "Sola Flowers floral design", cls: "" },
  { src: "/images/g4.jpg", alt: "Sola Flowers romantic arrangement", cls: "" },
  { src: "/images/g5.jpg", alt: "Sola Flowers premium blooms", cls: "" },
  { src: "/images/g6.jpg", alt: "Sola Flowers editorial", cls: "" },
  { src: "/images/g7.jpg", alt: "Sola Flowers luxury bouquet", cls: "" },
  { src: "/images/g8.jpg", alt: "Sola Flowers rose collection", cls: "" },
  { src: "/images/g9.jpg", alt: "Sola Flowers pastel arrangement", cls: "" },
];

/* Fallback gradient backgrounds if images fail */
const fallbacks = [
  "linear-gradient(145deg,#f2d8d0,#e8c4b8)",
  "linear-gradient(145deg,#f8f4ef,#e8d9cc)",
  "linear-gradient(145deg,#f5e8c0,#e8d090)",
  "linear-gradient(145deg,#fce4e4,#f0c4c4)",
  "linear-gradient(145deg,#e8d9cc,#d8c4b4)",
  "linear-gradient(145deg,#ede8f8,#ddd0f0)",
  "linear-gradient(145deg,#e8f0e8,#d4e4d4)",
  "linear-gradient(145deg,#f2d8d0,#c49494)",
  "linear-gradient(145deg,#f5e8c0,#c9a96e)",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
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
              Our Work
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
            A Gallery of{" "}
            <em className="italic text-gradient">Bloom & Beauty</em>
          </motion.h2>
        </div>

        {/* Bento grid — exact cell math guarantees no gaps */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
          style={{ gridAutoRows: "210px" }}
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              whileHover={{ scale: 1.02 }}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${item.cls}`}
              style={{ background: fallbacks[i] }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/20 transition-colors duration-400" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* View label on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-body text-white text-xs tracking-[0.3em] uppercase bg-dark/40 backdrop-blur-sm px-4 py-2 rounded-full">
                  View
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA below grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <a
            href="https://www.instagram.com/sola.flowers.la"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-3 px-8 py-3 rounded-full font-body text-sm tracking-[0.2em] uppercase"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            See More on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
