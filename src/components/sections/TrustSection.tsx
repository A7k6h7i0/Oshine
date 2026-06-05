"use client";

import { Heart } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { StarRating } from "@/components/ui/StarRating";

export function TrustSection() {
  return (
    <section className="w-full bg-background py-16 md:py-20">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection>
          <div className="grid items-center gap-12 lg:grid-cols-3">
            <div className="text-center lg:text-left">
              <div className="mb-3 flex items-center justify-center gap-2 lg:justify-start">
                <Heart className="h-5 w-5 fill-heart text-heart" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-text">
                  Loved & Trusted by
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-montserrat)] text-5xl font-bold tracking-tight text-foreground md:text-6xl">
                35,000+
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-text">
                Customers
              </p>
            </div>

            <div className="text-center">
              <StarRating rating={4.85} className="mx-auto mb-3" />
              <h3 className="font-[family-name:var(--font-montserrat)] text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                4.85/5
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-text">
                Based on 1,480 Ratings
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 text-center lg:text-left">
              <p className="text-base italic leading-relaxed text-muted-text md:text-lg">
                &ldquo; Great theme with a lot of options. But the best of all,
                the best customer support in the world! &rdquo;
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-muted-text">
                – EYE GRAPHIC
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
