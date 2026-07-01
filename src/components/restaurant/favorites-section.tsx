"use client";

import Image from "next/image";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./scroll-animations";
import { Flame, ArrowRight } from "lucide-react";

const favorites = [
  {
    name: "Orange Beef",
    description: "Crispy, tangy, and utterly unforgettable. Our most requested dish.",
    image: "/images/food/food-1.webp",
    tag: "Most Popular",
  },
  {
    name: "General Tso's Chicken",
    description: "Perfectly crispy with a bold, savory-sweet glaze.",
    image: "/images/food/food-2.webp",
    tag: "Fan Favorite",
  },
  {
    name: "Sweet & Sour Chicken",
    description: "A classic done right — crispy, vibrant, and perfectly balanced.",
    image: "/images/food/food-4.webp",
    tag: "Classic",
  },
  {
    name: "House Special Lo Mein",
    description: "Fresh noodles tossed with premium ingredients and rich flavor.",
    image: "/images/food/food-5.webp",
    tag: "Signature",
  },
  {
    name: "Hot & Sour Soup",
    description: "A comforting start with bold, complex flavors in every spoonful.",
    image: "/images/food/food-6.webp",
    tag: "Staple",
  },
  {
    name: "Egg Rolls",
    description: "Golden, crispy, and packed with fresh ingredients.",
    image: "/images/food/food-7.webp",
    tag: "Must Try",
  },
];

export function FavoritesSection() {
  return (
    <section id="favorites" className="relative py-24 sm:py-32">
      {/* Section background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark-secondary/50 to-brand-dark" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 text-brand-orange-light text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              <Flame className="w-4 h-4" />
              Customer Favorites
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
              Dishes That Keep People
              <br />
              <span className="text-gradient-gold">Coming Back</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="max-w-2xl mx-auto text-stone-400 text-lg">
              These are the dishes our customers can&apos;t stop ordering. Each one is crafted 
              with fresh ingredients and the same consistent quality that&apos;s built our reputation.
            </p>
          </AnimatedSection>
        </div>

        {/* Dishes Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {favorites.map((dish) => (
            <StaggerItem key={dish.name}>
              <div className="card-premium group glass-light rounded-2xl overflow-hidden">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={`${dish.name} at Samuel Chef & Chan, Voorhees NJ`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent" />

                  {/* Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-brand-orange/90 text-white text-xs font-semibold tracking-wide backdrop-blur-sm">
                      {dish.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <AnimatedSection delay={0.4} className="text-center mt-12">
          <a
            href="https://chefchansvt.com/order/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-order group inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white tracking-wide"
          >
            View Full Menu & Order
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}