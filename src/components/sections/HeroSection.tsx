"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      id="intro"
      className="hero-gradient hero-wave relative w-full overflow-hidden pt-[72px]"
    >
      <div className="w-full px-4 pb-32 pt-20 sm:px-6 md:pb-48 md:pt-32 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 text-center text-sm font-medium uppercase tracking-[0.25em] text-blue-100"
        >
          Multipurpose Creative WordPress Theme
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center font-[family-name:var(--font-montserrat)] text-4xl font-semibold leading-tight tracking-tight text-white md:text-[56px] md:leading-[70px]"
        >
          Build your dream website
          <br />
          <span className="inline-flex items-center gap-2">
            with Oshine
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-3xl md:text-4xl"
            >
              ⚡
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-blue-100 md:text-lg"
        >
          Oshine is a beautiful and flexible{" "}
          <strong className="font-semibold text-white">
            portfolio theme for WordPress
          </strong>{" "}
          that comes with 52 unique and stunning demos, suitable for all creatives
          and businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#demos"
            className="group rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#1e40af] shadow-md transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-xl"
          >
            Get Started Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
