"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};


export default function About() {
  return (
    <section id="about" className="py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left: Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative"
          >
            {/* Main large card */}
            <div
              className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl"
              style={{
                background:
                  "linear-gradient(145deg, #e8d9cc 0%, #d8c4b4 30%, #c49494 70%, #b88080 100%)",
              }}
            >
              <Image
                src="/images/640152287_17953069803082995_5689979186368491420_n.jpg"
                alt="Luxury flower arrangement by Sola Flowers"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent" />
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="absolute -bottom-8 -right-6 lg:-right-10 w-52 lg:w-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-cream"
              style={{
                background:
                  "linear-gradient(135deg, #f2d8d0 0%, #e8c8bc 50%, #d8b8a0 100%)",
              }}
            >
              <Image
                src="/images/650840826_17954523168082995_4929079722804480353_n.jpg"
                alt="Rose arrangement detail"
                width={256}
                height={300}
                className="object-cover w-full h-48 transition-transform duration-700 hover:scale-105"
              />
              <div className="p-4 bg-cream">
                <p className="font-display italic text-lg text-dark/80">
                  &ldquo;Every petal tells a story&rdquo;
                </p>
              </div>
            </motion.div>

          </motion.div>

          {/* Right: Story text */}
          <div className="flex flex-col gap-8">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="h-px w-10 bg-champagne" />
              <span className="font-body text-xs tracking-[0.42em] text-champagne uppercase">
                Our Story
              </span>
            </motion.div>

            <motion.h2
              custom={1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="font-display font-light leading-tight text-dark"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)" }}
            >
              Artistry Rooted in{" "}
              <em className="italic text-gradient-gold">Nature&apos;s Beauty</em>
            </motion.h2>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="font-body font-light text-dark/65 leading-relaxed text-lg"
            >
              Sola Flowers was born from a deep reverence for the natural world.
              Nestled in the heart of Los Angeles, we create floral experiences
              that go beyond the ordinary — each arrangement a thoughtful
              composition of color, texture, and emotion.
            </motion.p>

            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="font-body font-light text-dark/65 leading-relaxed text-lg"
            >
              Whether you&apos;re celebrating a wedding, marking a milestone, or
              simply bringing beauty into your space, we source only the
              freshest, most exquisite blooms — then pair them with an artistic
              touch that turns flowers into storytelling.
            </motion.p>

            {/* Feature list */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid grid-cols-2 gap-4 mt-2"
            >
              {[
                "Weddings & Events",
                "Custom Arrangements",
                "Same-Day Delivery",
                "Premium Blooms",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-champagne flex-shrink-0" />
                  <span className="font-body text-sm text-dark/70 tracking-wide">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.a
              custom={5}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              href="#collections"
              className="btn-primary mt-2 self-start px-8 py-3 rounded-full font-body text-sm tracking-[0.2em] uppercase relative z-10"
            >
              <span className="relative z-10">View Collections</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
