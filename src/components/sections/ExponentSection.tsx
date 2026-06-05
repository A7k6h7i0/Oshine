"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ExponentSection() {
  return (
    <section
      id="try-exponent"
      className="relative w-full overflow-hidden bg-accent py-16 text-white md:py-24"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative grid w-full items-center gap-8 px-4 sm:px-6 md:px-8 lg:grid-cols-2 lg:gap-12 lg:px-10">
        <AnimatedSection>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Want More Business Templates?
          </p>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-semibold leading-tight tracking-tight md:text-[40px]">
            A modern business WordPress theme with 25+ purposeful pre-built
            website templates.
          </h2>
          <div className="mt-6 flex flex-wrap gap-6">
            <div>
              <p className="text-2xl font-bold">3600+</p>
              <p className="text-sm text-white/70">Customers</p>
            </div>
            <div>
              <p className="text-2xl font-bold">4.88/5</p>
              <p className="text-sm text-white/70">Rating</p>
            </div>
          </div>
          <a
            href="#"
            className="mt-8 inline-block rounded-full border-2 border-white bg-white px-8 py-3.5 text-sm font-semibold text-accent transition-all hover:bg-transparent hover:text-white"
          >
            Check out Exponent
          </a>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-2xl lg:rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80"
              alt="Exponent business theme preview"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
