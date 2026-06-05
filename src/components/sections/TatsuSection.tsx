"use client";

import Image from "next/image";
import { Keyboard, Layers, Type } from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { tatsuFeatures } from "@/data/content";

const iconMap = {
  type: Type,
  layers: Layers,
  keyboard: Keyboard,
};

export function TatsuSection() {
  return (
    <section id="tatsu" className="w-full bg-background py-16 md:py-24">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection className="mb-16">
          <SectionHeading
            eyebrow="Oshine Comes With"
            title="Tatsu – A Revolutionary Fully Visual Page Builder"
            subtitle="A Powerful and Elegant live front end page builder for WordPress, that comes with 50+ styling modules, a live text editor and pre-built concepts. It makes building web pages a breeze and is loved by newbies and pros alike."
          />
        </AnimatedSection>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-xl lg:rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80"
                alt="Tatsu page builder interface"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent" />
            </div>
          </AnimatedSection>

          <StaggerContainer className="space-y-8">
            {tatsuFeatures.map((feature) => {
              const Icon = iconMap[feature.icon as keyof typeof iconMap];
              return (
                <StaggerItem key={feature.title}>
                  <div className="flex gap-5">
                    <div className="feature-icon-ring flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-foreground">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-text">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
