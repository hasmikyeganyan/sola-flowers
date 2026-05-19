"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.1 } },
};

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 80]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 z-0"
      >
        {/* Deep romantic base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, #1e1410 0%, #2c1c14 35%, #3a2318 55%, #1a1008 100%)",
          }}
        />

        {/* Soft glow blobs */}
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 animate-pulse-soft"
          style={{
            background:
              "radial-gradient(circle, rgba(201,169,110,0.55) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 animate-float-slow"
          style={{
            background:
              "radial-gradient(circle, rgba(196,148,148,0.5) 0%, transparent 65%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full opacity-12 animate-float-medium"
          style={{
            background:
              "radial-gradient(circle, rgba(216,184,160,0.45) 0%, transparent 65%)",
            filter: "blur(50px)",
          }}
        />
      </motion.div>

      {/* Decorative large floral silhouettes */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Top-left floral decoration */}
        <svg
          className="absolute -top-10 -left-10 opacity-8 animate-float-slow"
          width="420"
          height="420"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="100" cy="100" r="40" fill="rgba(201,169,110,0.06)" />
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="100"
              rx="15"
              ry="38"
              fill="rgba(216,184,160,0.05)"
              transform={`rotate(${deg} 100 100) translate(0, -42)`}
            />
          ))}
        </svg>

        {/* Bottom-right floral decoration */}
        <svg
          className="absolute -bottom-16 -right-16 opacity-8 animate-float"
          width="500"
          height="500"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="100" cy="100" r="35" fill="rgba(196,148,148,0.05)" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="100"
              rx="12"
              ry="42"
              fill="rgba(232,217,204,0.04)"
              transform={`rotate(${deg} 100 100) translate(0, -48)`}
            />
          ))}
        </svg>
      </div>

      {/* Fine grain texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
        }}
      />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-8"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeIn} className="flex items-center gap-4">
            <span className="h-px w-12 bg-champagne/50" />
            <span className="font-body text-xs tracking-[0.45em] text-champagne/80 uppercase">
              Los Angeles · Est. 2019
            </span>
            <span className="h-px w-12 bg-champagne/50" />
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden">
            <motion.h1
              variants={fadeUp}
              className="font-display font-light leading-none text-white"
              style={{ fontSize: "clamp(3rem, 10vw, 9rem)", letterSpacing: "-0.01em" }}
            >
              Flowers Designed
            </motion.h1>
          </div>
          <div className="overflow-hidden -mt-6">
            <motion.h1
              variants={fadeUp}
              className="font-display italic font-light leading-none shimmer-text"
              style={{ fontSize: "clamp(3rem, 10vw, 9rem)", letterSpacing: "-0.01em" }}
            >
              With Emotion
            </motion.h1>
          </div>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUp}
            className="font-body font-light text-white/55 tracking-wide max-w-lg leading-relaxed"
            style={{ fontSize: "clamp(0.95rem, 2vw, 1.15rem)" }}
          >
            Bespoke floral artistry for weddings, special events, and the
            everyday moments that deserve beauty.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center gap-4 mt-2"
          >
            <a
              href="#contact"
              className="btn-primary px-10 py-3.5 rounded-full font-body text-sm tracking-[0.2em] uppercase relative z-10"
            >
              <span className="relative z-10">Contact Us</span>
            </a>
            <a
              href="#collections"
              className="btn-outline px-10 py-3.5 rounded-full font-body text-sm tracking-[0.2em] uppercase text-white border-white/30 hover:border-champagne hover:text-champagne"
            >
              Explore Collection
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={fadeIn}
            className="flex flex-col items-center gap-2 mt-10 text-white/40"
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ChevronDown size={18} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, #f8f4ef 100%)",
        }}
      />
    </section>
  );
}
