"use client";

import { AnimatedSection, CountUp, StaggerContainer, StaggerItem } from "./scroll-animations";
import { Heart, Users, Award, Clock, Sparkles, HandHeart } from "lucide-react";

const stats = [
  { icon: Clock, value: 10, suffix: "+", label: "Years Serving Voorhees" },
  { icon: Users, value: 200, suffix: "+", label: "Five-Star Reviews" },
  { icon: Award, value: 4.9, suffix: "", label: "Average Rating", isDecimal: true },
  { icon: Heart, value: 100, suffix: "%", label: "Customer Loyalty" },
];

const hospitalityPoints = [
  {
    icon: HandHeart,
    title: "Remembered by Name",
    description:
      "Our staff doesn't just take orders — they build relationships. Customers tell us they love being recognized and remembered every time they visit.",
  },
  {
    icon: Sparkles,
    title: "Consistent Quality",
    description:
      "Whether it's your first visit or your hundredth, the food tastes the same. That consistency is what turned first-timers into decade-long regulars.",
  },
  {
    icon: Users,
    title: "Family-Friendly Atmosphere",
    description:
      "From high chairs for little ones to generous portions for the whole table, Samuel Chef & Chan is designed to make every family feel at home.",
  },
  {
    icon: Heart,
    title: "Community Trust",
    description:
      "In a world of chains and franchises, this is a local establishment that has earned trust through genuine care, one meal at a time.",
  },
];

export function HospitalitySection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark-secondary via-brand-dark to-brand-dark-secondary" />
        <div className="absolute inset-0 bg-pattern-subtle opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection>
            <span className="inline-block text-brand-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              The Difference
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
              Why Customers Keep
              <br />
              <span className="text-gradient-gold">Coming Back</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="max-w-2xl mx-auto text-stone-400 text-lg">
              Our greatest strength isn&apos;t just our food — it&apos;s the hospitality. 
              Here&apos;s what makes Samuel Chef & Chan different from every other restaurant.
            </p>
          </AnimatedSection>
        </div>

        {/* Stats Grid */}
        <AnimatedSection delay={0.2}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-light rounded-2xl p-6 text-center group hover:border-brand-gold/20 transition-all duration-300"
              >
                <stat.icon className="w-6 h-6 text-brand-orange-light mx-auto mb-3 group-hover:text-brand-gold transition-colors" />
                <div className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-brand-gold mb-1">
                  {stat.isDecimal ? (
                    <CountUp end={4} suffix=".9" />
                  ) : (
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <p className="text-stone-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Hospitality Points */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.15}>
          {hospitalityPoints.map((point) => (
            <StaggerItem key={point.title}>
              <div className="card-premium glass-light rounded-2xl p-6 sm:p-8 h-full">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                    <point.icon className="w-6 h-6 text-brand-orange-light" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-white mb-2">
                      {point.title}
                    </h3>
                    <p className="text-stone-400 leading-relaxed">{point.description}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Pull quote */}
        <AnimatedSection delay={0.3} className="mt-16 text-center">
          <div className="divider-gold max-w-xs mx-auto mb-10" />
          <blockquote className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl text-stone-200 italic max-w-3xl mx-auto leading-relaxed">
            &ldquo;Samuel and Chan are some of the nicest people ever. We keep coming back because the service is nice. They remember everyone who eats there.&rdquo;
          </blockquote>
          <p className="text-brand-gold mt-4 font-medium">— Charles C, Loyal Customer Since Day One</p>
        </AnimatedSection>
      </div>
    </section>
  );
}