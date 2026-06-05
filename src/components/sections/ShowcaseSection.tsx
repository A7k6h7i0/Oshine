"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { showcaseSites } from "@/data/content";

export function ShowcaseSection() {
  return (
    <section id="showcase" className="w-full bg-muted py-16 md:py-24">
      <div className="mb-12 w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection className="text-center">
          <SectionHeading
            title="Showcase"
            subtitle="Checkout some of the stunning websites built by our customers using Oshine"
          />
        </AnimatedSection>
      </div>

      <StaggerContainer className="grid w-full grid-cols-1 gap-3 px-2 sm:grid-cols-2 sm:gap-4 sm:px-4 md:grid-cols-3 md:px-6 lg:px-8 xl:px-10">
        {showcaseSites.map((site) => (
          <StaggerItem key={site.title}>
            <article className="group overflow-hidden rounded-lg bg-card shadow-sm sm:rounded-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={site.image}
                  alt={site.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#1e3a8a]/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#1e40af]">
                    View Site
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="bg-surface p-4 sm:p-5">
                <h3 className="font-[family-name:var(--font-montserrat)] text-base font-semibold text-foreground">
                  {site.title}
                </h3>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
