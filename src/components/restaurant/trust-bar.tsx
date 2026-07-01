"use client";

import { UtensilsCrossed, Fish, Leaf, Armchair, Car, Baby, Star, Heart } from "lucide-react";
import { StaggerContainer, StaggerItem } from "./scroll-animations";

const features = [
  { icon: UtensilsCrossed, label: "Chinese Cuisine" },
  { icon: Fish, label: "Sushi Bar" },
  { icon: Leaf, label: "Vegetarian Options" },
  { icon: Armchair, label: "Dine-In" },
  { icon: Heart, label: "Takeout" },
  { icon: Baby, label: "Family Friendly" },
  { icon: Car, label: "Free Parking" },
  { icon: Star, label: "10+ Years Trusted" },
];

export function TrustBar() {
  return (
    <section className="relative z-10 -mt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-4 sm:p-6">
          <StaggerContainer
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
            staggerDelay={0.08}
          >
            {features.map((feature) => (
              <StaggerItem key={feature.label}>
                <div className="flex items-center justify-center gap-2.5 sm:gap-3 py-2 group">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-orange/10 flex items-center justify-center group-hover:bg-brand-orange/20 transition-colors">
                    <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange-light" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-stone-300 whitespace-nowrap">
                    {feature.label}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}