"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import {
  demos,
  filterCategories,
  type DemoCategory,
} from "@/data/content";

export function DemosSection() {
  const [activeFilter, setActiveFilter] = useState<DemoCategory>("all");

  const filteredDemos = useMemo(
    () =>
      activeFilter === "all"
        ? demos
        : demos.filter((demo) => demo.categories.includes(activeFilter)),
    [activeFilter],
  );

  return (
    <section id="demos" className="w-full bg-muted py-16 md:py-24">
      <div className="mb-10 w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            52 Stunning Demos
          </p>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-semibold tracking-tight text-foreground md:text-[46px]">
            Choose Your Perfect Layout
          </h2>
        </AnimatedSection>
      </div>

      <div className="scrollbar-hide mb-8 flex w-full gap-2 overflow-x-auto px-4 pb-2 sm:px-6 md:flex-wrap md:justify-center md:px-8 lg:px-10">
        {filterCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveFilter(cat.id)}
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
              activeFilter === cat.id
                ? "bg-accent text-white shadow-md"
                : "bg-surface text-foreground hover:bg-accent/20 hover:text-accent"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid w-full grid-cols-1 gap-2 px-2 sm:grid-cols-2 sm:gap-3 sm:px-4 md:grid-cols-3 md:px-6 lg:grid-cols-4 lg:gap-4 lg:px-8 xl:px-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredDemos.map((demo) => (
            <motion.article
              key={demo.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              className="group relative overflow-hidden rounded-lg bg-card shadow-sm sm:rounded-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={demo.image}
                  alt={demo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="demo-card-overlay absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {demo.isNew && (
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                    New
                  </span>
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#1e40af] shadow-lg">
                    View Demo
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="bg-surface p-3 sm:p-4">
                <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                  {demo.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
