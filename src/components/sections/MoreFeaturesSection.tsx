"use client";

import {
  BookOpen,
  Download,
  FileText,
  Maximize,
  Video,
  Zap,
} from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { andMoreFeatures, moreFeatures } from "@/data/content";

const iconMap = {
  "book-open": BookOpen,
  "file-text": FileText,
  download: Download,
  video: Video,
  maximize: Maximize,
  zap: Zap,
};

export function MoreFeaturesSection() {
  return (
    <section id="features" className="w-full bg-surface py-16 md:py-24">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection className="mb-16 text-center">
          <SectionHeading
            title="More Features"
            subtitle="With Oshine, it just keeps coming. These are what that make Oshine one of the best selling themes of all time."
          />
        </AnimatedSection>

        <StaggerContainer className="mb-20 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {moreFeatures.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={feature.title}>
                <div className="h-full rounded-2xl bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-text">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <AnimatedSection>
          <h3 className="mb-8 text-center font-[family-name:var(--font-montserrat)] text-2xl font-semibold text-foreground">
            And More
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {andMoreFeatures.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg bg-muted px-4 py-3 text-sm text-foreground shadow-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
