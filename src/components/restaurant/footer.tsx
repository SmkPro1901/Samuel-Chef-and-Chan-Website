"use client";

import { useState, useEffect } from "react";
import { Phone, MapPin, Clock, ArrowUp, ShoppingBag } from "lucide-react";

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Our Menu", href: "#favorites" },
  { label: "Sushi Bar", href: "#sushi" },
  { label: "Customer Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact & Hours", href: "#location" },
];

const popularDishes = [
  "Orange Beef",
  "General Tso's Chicken",
  "Sweet & Sour Chicken",
  "Lo Mein",
  "Dragon Roll",
  "Hot & Sour Soup",
];

export function Footer() {
  const [showFloating, setShowFloating] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloating(window.scrollY > 600);
      setShowScrollTop(window.scrollY > 1200);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-brand-warm-gray/10 bg-brand-dark-secondary">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="inline-block mb-4">
              <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-gradient-gold tracking-wide block">
                Samuel
              </span>
              <span className="text-xs font-medium tracking-[0.25em] text-brand-gold-light/70 uppercase">
                Chef & Chan
              </span>
            </a>
            <p className="text-stone-500 text-sm leading-relaxed mb-5">
              Where Great Food Meets Genuine Hospitality. A beloved local 
              favorite for Chinese cuisine and sushi in Voorhees, NJ.
            </p>
            <a
              href="https://chefchansvt.com/order/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-order px-6 py-2.5 rounded-full text-sm font-semibold text-white tracking-wide inline-block"
            >
              Order Online
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Quick Links
            </h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-stone-500 text-sm hover:text-brand-gold transition-colors duration-200 focus-ring"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Popular Dishes */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Popular Dishes
            </h4>
            <ul className="space-y-2.5">
              {popularDishes.map((dish) => (
                <li key={dish} className="text-stone-500 text-sm">
                  {dish}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
                <span className="text-stone-500 text-sm">
                  300 White Horse Rd E #4
                  <br />
                  Voorhees Township, NJ 08043
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a
                  href="tel:8567836161"
                  className="text-stone-500 text-sm hover:text-brand-gold transition-colors focus-ring"
                >
                  (856) 783-6161
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
                <div className="text-stone-500 text-sm">
                  <p>Tue–Thu: 11AM – 9PM</p>
                  <p>Fri–Sat: 11AM – 10PM</p>
                  <p>Sun: 3PM – 9PM</p>
                  <p className="text-red-400/70">Mon: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-brand-warm-gray/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-600 text-xs">
            © {new Date().getFullYear()} Samuel Chef & Chan. All rights reserved.
          </p>
          <p className="text-stone-700 text-xs">
            Chinese Restaurant & Sushi Bar — Voorhees, NJ
          </p>
        </div>
      </div>

      {/* Floating Action Buttons */}
      {showFloating && (
        <a
          href="https://chefchansvt.com/order/"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 left-6 z-40 btn-order flex items-center gap-2 pl-4 pr-5 py-3 rounded-full text-sm font-semibold text-white shadow-lg shadow-brand-orange/20 focus-ring animate-fade-in-up"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="hidden sm:inline">Order Online</span>
        </a>
      )}

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full glass flex items-center justify-center text-stone-400 hover:text-brand-gold transition-all duration-300 hover:border-brand-gold/30 focus-ring animate-fade-in-up"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}