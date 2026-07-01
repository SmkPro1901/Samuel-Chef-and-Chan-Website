"use client";

import { Navbar } from "@/components/restaurant/navbar";
import { HeroSection } from "@/components/restaurant/hero-section";
import { TrustBar } from "@/components/restaurant/trust-bar";
import { AboutSection } from "@/components/restaurant/about-section";
import { FavoritesSection } from "@/components/restaurant/favorites-section";
import { SushiSection } from "@/components/restaurant/sushi-section";
import { HospitalitySection } from "@/components/restaurant/hospitality-section";
import { ReviewsSection } from "@/components/restaurant/reviews-section";
import { GallerySection } from "@/components/restaurant/gallery-section";
import { LocationSection } from "@/components/restaurant/location-section";
import { Footer } from "@/components/restaurant/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-dark">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustBar />
        <AboutSection />
        <FavoritesSection />
        <SushiSection />
        <HospitalitySection />
        <ReviewsSection />
        <GallerySection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}