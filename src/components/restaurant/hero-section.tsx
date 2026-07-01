"use client";

import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/restaurant/exterior.webp"
          alt="Samuel Chef & Chan restaurant exterior in Voorhees, NJ"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="overlay-gradient-full absolute inset-0" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-1 h-32 bg-gradient-to-b from-transparent via-brand-gold/30 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-10 w-1 h-32 bg-gradient-to-b from-transparent via-brand-gold/30 to-transparent hidden lg:block" />

      {/* Floating decorative circles */}
      <div className="absolute top-20 left-1/4 w-64 h-64 rounded-full bg-brand-orange/5 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-1/4 w-48 h-48 rounded-full bg-brand-gold/5 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light text-brand-gold text-sm font-medium tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
            Established in Voorhees, NJ
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
        >
          <span className="text-white">A Local Favorite for</span>
          <br />
          <span className="text-gradient-gold">Chinese Cuisine, Sushi</span>
          <br />
          <span className="text-white">& Genuine Hospitality</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-stone-300 leading-relaxed mb-10"
        >
          Fresh flavors, welcoming service, and a decade of customer loyalty.
          Where every meal feels like coming home.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://chefchansvt.com/order/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-order group px-8 py-4 rounded-full text-base font-semibold text-white tracking-wide flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            Order Online
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#favorites"
            className="btn-gold-outline px-8 py-4 rounded-full text-base font-medium tracking-wide w-full sm:w-auto text-center"
          >
            Explore Our Menu
          </a>
        </motion.div>

        {/* Social Proof Micro */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-stone-400"
        >
          <div className="flex items-center gap-1.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span>4.9 from 200+ reviews</span>
          </div>
          <span className="hidden sm:inline text-brand-warm-gray">|</span>
          <span>10+ Years of Loyal Customers</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <a href="#about" className="flex flex-col items-center gap-2 text-stone-500 hover:text-brand-gold transition-colors" aria-label="Scroll down">
            <span className="text-xs tracking-widest uppercase">Discover</span>
            <ChevronDown className="w-5 h-5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}