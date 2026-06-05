"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/content";

export function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="w-full bg-background py-16 md:py-24">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection className="mb-16 text-center">
          <SectionHeading
            eyebrow="Rated as one the best creative themes of all time"
            title="What our customers say"
          />
        </AnimatedSection>

        <div className="relative mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="testimonial-card rounded-2xl bg-surface p-6 md:p-12"
            >
              <Quote className="mb-6 h-10 w-10 text-accent/40" />
              <p className="text-lg leading-relaxed text-foreground md:text-xl">
                {testimonials[current].quote}
              </p>
              <p className="mt-8 font-[family-name:var(--font-montserrat)] text-sm font-semibold uppercase tracking-wider text-muted-text">
                {testimonials[current].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to review ${i + 1}`}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? "w-8 bg-accent" : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-16 hidden gap-4 md:grid md:grid-cols-3 md:gap-6">
          {testimonials.slice(0, 3).map((t) => (
            <div
              key={t.name}
              className="testimonial-card rounded-xl bg-surface p-6"
            >
              <p className="text-sm leading-relaxed text-muted-text">
                {t.quote}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-text">
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
