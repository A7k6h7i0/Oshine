"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function CtaSection() {
  return (
    <section
      id="cta"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#1e40af] via-[#3b82f6] to-[#93c5fd] py-20 md:py-28"
    >
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 10, delay: 2 }}
          className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-buy/20 blur-3xl"
        />
      </div>

      <div className="relative w-full px-4 text-center sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Join 35,000+ happy customers
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-blue-100 md:text-lg">
            It&apos;s hard to find a theme that looks and works great, is
            powerful yet simple to use & performant. Oshine is definitely a rare
            breed.
          </p>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-block rounded-full bg-buy px-10 py-4 text-sm font-semibold text-white shadow-lg transition-shadow hover:shadow-xl"
          >
            Buy Oshine Now
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
}
