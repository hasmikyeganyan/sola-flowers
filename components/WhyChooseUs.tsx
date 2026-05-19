"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Star, Clock, Leaf, Palette } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Premium Fresh Blooms",
    description:
      "We source only the finest, freshest flowers daily — hand-selected from trusted growers for peak vitality and beauty.",
    gradient: "linear-gradient(135deg, #e8f0e8 0%, #d4e4d4 100%)",
    iconColor: "#6a9e6a",
  },
  {
    icon: Palette,
    title: "Artistic Floral Design",
    description:
      "Every arrangement is a canvas. Our designers bring an editorial eye and genuine passion to each piece they create.",
    gradient: "linear-gradient(135deg, #ede8f8 0%, #ddd0f0 100%)",
    iconColor: "#9880c4",
  },
  {
    icon: Heart,
    title: "Custom Arrangements",
    description:
      "We listen. Whether it's a color palette, a feeling, or a memory — we translate your vision into flowers.",
    gradient: "linear-gradient(135deg, #fce4e4 0%, #f0c4c4 100%)",
    iconColor: "#c49494",
  },
  {
    icon: Star,
    title: "Luxury Presentation",
    description:
      "From hand-tied satin ribbons to premium glass vases, every detail of packaging reflects the quality inside.",
    gradient: "linear-gradient(135deg, #f5e8c0 0%, #e8d090 100%)",
    iconColor: "#c9a96e",
  },
  {
    icon: Clock,
    title: "Reliable Delivery",
    description:
      "Same-day delivery available throughout Los Angeles. Your flowers arrive fresh, on time, every time.",
    gradient: "linear-gradient(135deg, #f8f4ef 0%, #e8d9cc 100%)",
    iconColor: "#d8b8a0",
  },
  {
    icon: Sparkles,
    title: "Event Expertise",
    description:
      "From intimate dinner parties to grand weddings, we have the experience to make any event unforgettable.",
    gradient: "linear-gradient(135deg, #f2d8d0 0%, #e8c4b8 100%)",
    iconColor: "#c49494",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 overflow-hidden" style={{ background: "linear-gradient(160deg, #1e1410 0%, #2c1c14 50%, #1a1008 100%)" }}>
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
            <span className="h-px w-10 bg-champagne/60" />
            <span className="font-body text-xs tracking-[0.42em] text-champagne/80 uppercase">
              Why Sola Flowers
            </span>
            <span className="h-px w-10 bg-champagne/60" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="font-display font-light text-white leading-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            The Art of{" "}
            <em className="italic shimmer-text">Exceptional Flowers</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-white/50 max-w-xl leading-relaxed"
          >
            We believe flowers are more than decoration — they are emotion made
            visible. Everything we do is designed to honor that belief.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.7, delay: i * 0.09 }}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="group relative rounded-3xl p-8 overflow-hidden cursor-default"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {/* Gradient bg on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                  style={{ background: feat.gradient + "18" }}
                />

                {/* Icon */}
                <div
                  className="relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: feat.gradient, boxShadow: `0 4px 20px ${feat.iconColor}30` }}
                >
                  <Icon size={22} style={{ color: feat.iconColor }} strokeWidth={1.5} />
                </div>

                <h3 className="relative z-10 font-display text-xl font-medium text-white mb-3 leading-tight">
                  {feat.title}
                </h3>
                <p className="relative z-10 font-body text-sm text-white/50 leading-relaxed">
                  {feat.description}
                </p>

                {/* Corner accent */}
                <div
                  className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at bottom right, ${feat.iconColor}15, transparent 70%)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
