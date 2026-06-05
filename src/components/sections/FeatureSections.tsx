"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

function FeatureBlock({
  title,
  description,
  image,
  imageAlt,
  reverse = false,
  bg = "background",
}: {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  bg?: "background" | "muted";
}) {
  return (
    <section
      className={`w-full py-16 md:py-24 ${bg === "muted" ? "bg-muted" : "bg-background"}`}
    >
      <div className="grid w-full items-center gap-0 lg:grid-cols-2">
        <div
          className={`px-4 py-8 sm:px-6 md:px-8 lg:px-10 lg:py-16 ${
            reverse ? "lg:order-2" : ""
          }`}
        >
          <AnimatedSection>
            <SectionHeading title={title} subtitle={description} align="left" />
          </AnimatedSection>
        </div>
        <AnimatedSection
          delay={0.15}
          className={reverse ? "lg:order-1" : ""}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[420px]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export function PortfolioFeature() {
  return (
    <FeatureBlock
      title="Build Stunning Portfolios"
      description="Create 2/3/4/5 Column Portfolios and galleries. Change the Spacing and Aspect Ratio of Images for infinite combinations. Wow your visitors with metro style grids and play around with a plethora title styles, hover styles and loading animations."
      image="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&q=80"
      imageAlt="Portfolio grid layout"
    />
  );
}

export function PhotographyFeature() {
  return (
    <FeatureBlock
      title="Great for Photographers"
      description="The photography demos have been crafted with a classy & minimalistic style and a great deal of attention has been paid towards the utilization of screen real estate & responsiveness. Oshine will let your photos do the talking."
      image="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=900&q=80"
      imageAlt="Photography portfolio"
      reverse
      bg="muted"
    />
  );
}

export function WooCommerceFeature() {
  return (
    <FeatureBlock
      title="Sell your products in style"
      description="Oshine is fully compatible with WooCommerce. Showcase & Sell your products with beautiful product grids and individual product pages. Provide a smooth shopping experience with clean cart & checkout pages and a nifty ajax cart in the header."
      image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80"
      imageAlt="E-commerce shop layout"
    />
  );
}

export function HeaderStylesFeature() {
  return (
    <section className="w-full bg-[#1e3a8a] py-16 text-white md:py-24">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <AnimatedSection className="mb-12 text-center">
          <SectionHeading
            eyebrow="Unlimited"
            title="Header & Menu Styles"
            subtitle="Oshine comes with 30 unique and stunning demos. We have crafted each and every demo with extensive care and precision and the theme is power packed yet easy to use."
            dark
          />
        </AnimatedSection>
      </div>

      <AnimatedSection delay={0.1}>
        <div className="relative aspect-[21/9] w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80"
            alt="Header and menu styles showcase"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a] via-transparent to-transparent" />
        </div>
      </AnimatedSection>
    </section>
  );
}
