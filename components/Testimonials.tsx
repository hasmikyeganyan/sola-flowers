"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sofia Marchetti",
    role: "Bride",
    text: "Sola Flowers transformed our wedding day into something I could only have dreamed of. The ceremony arch was breathtaking — a living, breathing work of art. Every guest commented on how magical it looked. I couldn't have asked for a more beautiful or caring team.",
    initial: "S",
    color: "#c49494",
    rating: 5,
  },
  {
    name: "Ariana Khoury",
    role: "Event Planner",
    text: "I've worked with many florists over the years, but Sola Flowers is in a league of their own. Their attention to detail, the quality of the blooms, and their ability to truly understand a brief and bring it to life is exceptional. My go-to for every premium event.",
    initial: "A",
    color: "#c9a96e",
    rating: 5,
  },
  {
    name: "Maya Thornton",
    role: "Interior Designer",
    text: "I ordered a custom arrangement for my studio and it was absolutely stunning. The flowers were fresh for over two weeks. The packaging alone felt luxurious — tied with a satin ribbon and a handwritten note. Pure artistry from start to finish.",
    initial: "M",
    color: "#9880c4",
    rating: 5,
  },
  {
    name: "Leilani Reyes",
    role: "Birthday Celebration",
    text: "I surprised my mother with a birthday arrangement and she cried — in the best way. Sola Flowers understood exactly what I was going for. The bouquet was lush, romantic, and totally her. Service was warm, delivery was on time. Truly a 5-star experience.",
    initial: "L",
    color: "#d8b8a0",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#c9a96e">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => setActiveIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActiveIdx((i) => (i + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-32 bg-cream-dark overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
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
              Client Stories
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
            Words of{" "}
            <em className="italic text-gradient">Love & Gratitude</em>
          </motion.h2>
        </div>

        {/* Testimonial carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="glass rounded-3xl p-10 lg:p-16 relative overflow-hidden"
            >
              {/* Large quote decoration */}
              <div className="absolute top-8 right-10 opacity-8">
                <Quote size={80} className="text-champagne" strokeWidth={0.8} />
              </div>

              {/* Soft background gradient */}
              <div
                className="absolute inset-0 rounded-3xl opacity-30"
                style={{
                  background: `radial-gradient(ellipse at top right, ${testimonials[activeIdx].color}18 0%, transparent 60%)`,
                }}
              />

              <div className="relative z-10 flex flex-col gap-8">
                {/* Stars */}
                <Stars count={testimonials[activeIdx].rating} />

                {/* Quote */}
                <blockquote className="font-display text-xl lg:text-2xl font-light text-dark/80 leading-relaxed italic">
                  &ldquo;{testimonials[activeIdx].text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display text-white text-lg font-medium flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${testimonials[activeIdx].color}, ${testimonials[activeIdx].color}88)` }}
                  >
                    {testimonials[activeIdx].initial}
                  </div>
                  <div>
                    <div className="font-body text-sm font-medium text-dark tracking-wide">
                      {testimonials[activeIdx].name}
                    </div>
                    <div className="font-body text-xs text-dark/45 tracking-wider uppercase mt-0.5">
                      {testimonials[activeIdx].role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIdx
                      ? "w-8 h-2 bg-champagne"
                      : "w-2 h-2 bg-blush-deep hover:bg-rose-dust"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={prev}
                className="w-11 h-11 rounded-full border border-blush-deep hover:border-champagne flex items-center justify-center text-dark/60 hover:text-champagne transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={next}
                className="w-11 h-11 rounded-full border border-blush-deep hover:border-champagne flex items-center justify-center text-dark/60 hover:text-champagne transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
