"use client";

import Image from "next/image";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./scroll-animations";
import { Fish, ArrowRight } from "lucide-react";

const sushiItems = [
  {
    name: "Dragon Roll",
    description: "Our most beloved roll — beautifully crafted and bursting with fresh flavor.",
    image: "/images/food/food-2.webp",
    highlight: "Customer #1 Pick",
  },
  {
    name: "Sushi Deluxe",
    description: "A premium assortment of the freshest fish, artfully presented.",
    image: "/images/food/food-4.webp",
    highlight: "Premium Selection",
  },
  {
    name: "Spicy Tuna Roll",
    description: "The perfect balance of heat and fresh tuna for bold flavor seekers.",
    image: "/images/food/food-5.webp",
    highlight: "Bold & Fresh",
  },
  {
    name: "California Roll",
    description: "A crowd-pleasing classic made with the freshest ingredients.",
    image: "/images/food/food-6.webp",
    highlight: "Classic Choice",
  },
];

const sashimiNigiri = [
  "Fresh Salmon Sashimi",
  "Tuna Nigiri",
  "Yellowtail Sashimi",
  "Shrimp Tempura Roll",
  "Eel Avocado Roll",
  "Philadelphia Roll",
];

export function SushiSection() {
  return (
    <section id="sushi" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background decorative element */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Text & List */}
          <div>
            <AnimatedSection variant="fadeLeft">
              <span className="inline-flex items-center gap-2 text-brand-orange-light text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                <Fish className="w-4 h-4" />
                Sushi Bar
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Fresh Sushi &
                <br />
                <span className="text-gradient-gold">Sashimi Daily</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection variant="fadeLeft" delay={0.15}>
              <p className="text-stone-400 text-lg leading-relaxed mb-8">
                Our sushi bar features the freshest fish prepared with the same care and 
                attention that defines everything at Samuel Chef & Chan. From classic rolls 
                to premium sashimi, every piece is crafted to order.
              </p>
            </AnimatedSection>

            {/* Sashimi & Nigiri List */}
            <AnimatedSection variant="fadeLeft" delay={0.25}>
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-brand-gold mb-4">
                Also Available
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                {sashimiNigiri.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 py-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    <span className="text-stone-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Inline review */}
            <AnimatedSection variant="fadeLeft" delay={0.35}>
              <div className="glass-light rounded-xl p-5">
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-stone-300 italic text-sm">
                  &ldquo;My favorite is the Dragon Roll! I highly recommend the sushi and sashimi.&rdquo;
                </p>
                <p className="text-brand-gold text-xs font-medium mt-2">&mdash; Charles C</p>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Sushi Cards Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <StaggerContainer className="contents" staggerDelay={0.12}>
              {sushiItems.map((item, idx) => (
                <StaggerItem key={item.name} className={idx === 0 ? "col-span-2" : ""}>
                  <div className={`card-premium group glass-light rounded-2xl overflow-hidden ${idx === 0 ? "aspect-[2/1]" : "aspect-square"}`}>
                    <div className="relative w-full h-full">
                      <Image
                        src={item.image}
                        alt={`${item.name} sushi at Samuel Chef & Chan`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent" />
                      
                      {/* Content overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                        <span className="text-brand-gold text-xs font-semibold tracking-wider uppercase">
                          {item.highlight}
                        </span>
                        <h3 className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl font-semibold text-white mt-1 group-hover:text-brand-gold transition-colors">
                          {item.name}
                        </h3>
                        {idx === 0 && (
                          <p className="text-stone-400 text-sm mt-1 hidden sm:block">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.4} className="text-center mt-12">
          <a
            href="https://chefchansvt.com/order/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-outline group inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-medium tracking-wide"
          >
            Order Sushi Online
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}