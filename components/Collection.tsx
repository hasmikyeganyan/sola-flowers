"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    title: "Luxury Bouquets",
    description:
      "Masterfully crafted statement bouquets with the season's most coveted blooms.",
    gradient: "linear-gradient(145deg, #f2d8d0 0%, #e8c4b8 45%, #d4a898 100%)",
    accent: "#c49494",
    emoji: "🌸",
  },
  {
    title: "Wedding Flowers",
    description:
      "Romantic, timeless bridal arrangements and altar florals for your perfect day.",
    gradient: "linear-gradient(145deg, #f8f4ef 0%, #f0e8df 50%, #e8d9cc 100%)",
    accent: "#d8b8a0",
    emoji: "🤍",
  },
  {
    title: "Event Décor",
    description:
      "Transformative floral installations and table centerpieces for any occasion.",
    gradient: "linear-gradient(145deg, #f5e8c0 0%, #e8d090 50%, #d4b870 100%)",
    accent: "#c9a96e",
    emoji: "✨",
  },
  {
    title: "Romantic Arrangements",
    description:
      "Intimate, passionate designs that speak the language of love and longing.",
    gradient: "linear-gradient(145deg, #fce4e4 0%, #f0c4c4 45%, #e0a8a8 100%)",
    accent: "#c49494",
    emoji: "🌹",
  },
  {
    title: "Custom Floral Design",
    description:
      "Entirely bespoke creations tailored to your vision, palette, and story.",
    gradient: "linear-gradient(145deg, #e8f0e8 0%, #d4e4d4 45%, #b8d0b8 100%)",
    accent: "#88aa88",
    emoji: "🌿",
  },
  {
    title: "Gift Flowers",
    description:
      "Beautifully wrapped artisan bouquets to celebrate the people you love.",
    gradient: "linear-gradient(145deg, #ede8f8 0%, #ddd0f0 45%, #c8b8e4 100%)",
    accent: "#9880c4",
    emoji: "🎀",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Collection() {
  return (
    <section id="collections" className="py-32 bg-cream-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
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
              Our Collections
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
            Flowers for Every{" "}
            <em className="italic text-gradient">Moment</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-dark/55 max-w-xl leading-relaxed"
          >
            From intimate gestures to grand celebrations, each collection is
            designed to elevate the moment with breathtaking floral artistry.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col, i) => (
            <motion.div
              key={col.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Gradient background */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{ background: col.gradient }}
              />

              {/* Shine overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative z-10 p-8 flex flex-col gap-4 min-h-[280px] justify-between">
                <div>
                  <div className="text-4xl mb-4">{col.emoji}</div>
                  <h3 className="font-display text-2xl font-medium text-dark leading-tight mb-3">
                    {col.title}
                  </h3>
                  <p className="font-body text-sm text-dark/60 leading-relaxed">
                    {col.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <a
                    href="#contact"
                    className="font-body text-xs tracking-[0.2em] uppercase text-dark/60 hover:text-dark transition-colors"
                  >
                    Inquire
                  </a>
                  <motion.div
                    whileHover={{ x: 3, y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: col.accent + "30" }}
                  >
                    <ArrowUpRight size={15} style={{ color: col.accent }} />
                  </motion.div>
                </div>
              </div>

              {/* Bottom decorative line */}
              <div
                className="absolute bottom-0 left-8 right-8 h-px opacity-30"
                style={{ background: col.accent }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
