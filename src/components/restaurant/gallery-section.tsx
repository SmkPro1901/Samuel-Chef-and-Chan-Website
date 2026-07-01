"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./scroll-animations";
import { Camera, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const galleryImages = [
  { src: "/images/restaurant/interior-1.webp", alt: "Warm and inviting dining area at Samuel Chef & Chan", category: "Interior" },
  { src: "/images/food/food-1.webp", alt: "Signature Chinese dishes beautifully plated", category: "Food" },
  { src: "/images/restaurant/interior-2.webp", alt: "Restaurant ambiance and seating area", category: "Interior" },
  { src: "/images/food/food-2.webp", alt: "Fresh sushi and Japanese cuisine", category: "Sushi" },
  { src: "/images/food/food-4.webp", alt: "Crispy General Tso's Chicken", category: "Food" },
  { src: "/images/food/food-5.webp", alt: "Delicious Lo Mein noodles", category: "Food" },
  { src: "/images/food/food-6.webp", alt: "Hot and sour soup with egg rolls", category: "Food" },
  { src: "/images/food/food-7.webp", alt: "Fresh egg rolls and appetizers", category: "Food" },
  { src: "/images/restaurant/exterior.webp", alt: "Samuel Chef & Chan restaurant exterior on White Horse Road", category: "Exterior" },
];

const categories = ["All", "Interior", "Food", "Sushi", "Exterior"];

export function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter);

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 text-brand-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              <Camera className="w-4 h-4" />
              Gallery
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
              A Glimpse Inside
              <br />
              <span className="text-gradient-gold">Samuel Chef & Chan</span>
            </h2>
          </AnimatedSection>
        </div>

        {/* Filter Tabs */}
        <AnimatedSection delay={0.15} className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-ring ${
                filter === cat
                  ? "bg-brand-orange text-white"
                  : "glass-light text-stone-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Gallery Grid */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4" staggerDelay={0.06}>
          {filtered.map((img, idx) => (
            <StaggerItem
              key={img.src + img.category}
              className={idx === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}
            >
              <button
                onClick={() => setLightbox(idx)}
                className={`relative w-full rounded-xl overflow-hidden img-zoom group focus-ring ${
                  idx === 0 ? "aspect-[3/4]" : "aspect-square"
                }`}
                aria-label={`View ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/50 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                {/* Category tag */}
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-2.5 py-1 rounded-full bg-brand-dark/70 text-white text-xs backdrop-blur-sm">
                    {img.category}
                  </span>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-brand-gold transition-colors z-10 focus-ring"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[85vh] w-full aspect-[4/3] rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightbox].src}
                alt={filtered[lightbox].alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}