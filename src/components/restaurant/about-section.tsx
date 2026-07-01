"use client";

import Image from "next/image";
import { AnimatedSection, ParallaxSection } from "./scroll-animations";
import { Quote } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-pattern-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Side */}
          <div>
            <AnimatedSection variant="fadeLeft">
              <span className="inline-block text-brand-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                Our Story
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                More Than a Restaurant.
                <br />
                <span className="text-gradient-gold">A Community Tradition.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection variant="fadeLeft" delay={0.15}>
              <p className="text-stone-400 text-lg leading-relaxed mb-6">
                Samuel Chef & Chan has been a cornerstone of the Voorhees community, 
                building its reputation one meal at a time. This isn&apos;t just another 
                Chinese restaurant &mdash; it&apos;s a place where customers become family, 
                where the staff remembers your name, and where every dish is made with 
                the same care as the very first day.
              </p>
            </AnimatedSection>

            <AnimatedSection variant="fadeLeft" delay={0.25}>
              <p className="text-stone-400 text-lg leading-relaxed mb-8">
                Combining traditional Chinese cuisine with a fresh sushi bar, Samuel Chef & Chan 
                offers something truly special: exceptional food delivered with the kind of 
                genuine hospitality that keeps customers returning year after year.
              </p>
            </AnimatedSection>

            {/* Inline Review Highlight */}
            <AnimatedSection variant="fadeLeft" delay={0.35}>
              <div className="glass-light rounded-xl p-6 relative">
                <Quote className="absolute top-4 left-4 w-8 h-8 text-brand-gold/20" />
                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-stone-300 italic mb-3 pl-2">
                  &ldquo;They remember everyone who eats there.&rdquo;
                </p>
                <p className="text-brand-gold text-sm font-medium pl-2">&mdash; Charles C, Loyal Customer</p>
              </div>
            </AnimatedSection>
          </div>

          {/* Image Side */}
          <AnimatedSection variant="fadeRight" delay={0.2}>
            <div className="relative">
              <ParallaxSection speed={0.15}>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                  <Image
                    src="/images/restaurant/interior-1.webp"
                    alt="Samuel Chef & Chan warm and inviting restaurant interior"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
                </div>
              </ParallaxSection>

              {/* Floating accent card */}
              <div className="absolute -bottom-6 -left-6 sm:-left-10 glass rounded-xl p-4 sm:p-5 animate-float">
                <p className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-brand-gold">10+</p>
                <p className="text-stone-400 text-sm">Years of<br />Loyal Service</p>
              </div>

              {/* Decorative border */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-brand-gold/20 rounded-2xl -z-10" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}