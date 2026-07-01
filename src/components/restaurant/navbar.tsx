"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#favorites" },
  { label: "Sushi", href: "#sushi" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#location" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass py-3 shadow-lg shadow-black/20"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex flex-col gap-0.5 group">
              <span className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold text-gradient-gold tracking-wide">
                Samuel
              </span>
              <span className="text-xs sm:text-sm font-medium tracking-[0.25em] text-brand-gold-light/80 uppercase">
                Chef & Chan
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-stone-300 hover:text-brand-gold transition-colors duration-300 tracking-wide focus-ring"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:8567836161"
                className="flex items-center gap-2 text-sm text-stone-400 hover:text-brand-gold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>(856) 783-6161</span>
              </a>
              <a
                href="https://chefchansvt.com/order/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-order px-5 py-2.5 rounded-full text-sm font-semibold text-white tracking-wide"
              >
                Order Online
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-stone-300 hover:text-brand-gold transition-colors focus-ring rounded-md"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-[280px] bg-brand-dark-secondary border-l border-brand-warm-gray/20"
            >
              <div className="flex flex-col h-full pt-24 px-6 pb-8">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      onClick={() => setMobileOpen(false)}
                      className="py-3 text-lg font-medium text-stone-200 hover:text-brand-gold transition-colors border-b border-brand-warm-gray/10 focus-ring"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>

                <div className="mt-auto flex flex-col gap-4">
                  <a
                    href="tel:8567836161"
                    className="flex items-center gap-3 text-stone-400 hover:text-brand-gold transition-colors py-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>(856) 783-6161</span>
                  </a>
                  <a
                    href="#location"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 text-stone-400 hover:text-brand-gold transition-colors py-2"
                  >
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">300 White Horse Rd E, Voorhees</span>
                  </a>
                  <div className="flex items-center gap-3 text-stone-400 py-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Tue-Sun | See Hours</span>
                  </div>
                  <a
                    href="https://chefchansvt.com/order/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-order px-5 py-3 rounded-full text-sm font-semibold text-white text-center tracking-wide mt-4"
                  >
                    Order Online
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}