"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatedSection } from "./scroll-animations";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Erica Weis",
    text: "I've been going to Chef Chan's for 10 years, since 2015, and the amazing quality of food and the incredible service they've provided has never wavered. Whether dining in or doing take out, the food portions and taste are always consistently good! They are the most friendly and attentive staff I've ever encountered at any restaurant.",
    highlight: "Sweet & Sour Chicken, Lo Mein, Dragon Roll",
    years: "10 Years",
  },
  {
    name: "Jeff Rolex",
    text: "Easily the most impressive Chinese food I've tried. Their lunch menu offers so much choice with every dish tasting fresh. The Orange Beef feels unforgettable. The egg roll pairs perfectly with the hot-sour soup, creating a comforting start to the meal.",
    highlight: "Orange Beef, Egg Rolls, Hot & Sour Soup",
    years: "Regular",
  },
  {
    name: "Gino Crispi",
    text: "Awesome food! A customer here for a long time. Best Chinese food I've ever had. Love the variety of lunch and dinner dishes. Incredible Orange Beef! The egg roll and hot and sour soup is awesome!",
    highlight: "Orange Beef, Egg Rolls, Hot & Sour Soup",
    years: "Long-Time",
  },
  {
    name: "Fred Twum-Acheampong",
    text: "The flavors in these dishes are great and all the meat is cooked properly. Everyone at the restaurant is friendly and they have a nice set up inside. I placed a large order for takeout and everything was hot and fresh. Great options if you're looking for Chinese food in the Voorhees area.",
    highlight: "Takeout Expert",
    years: "Regular",
  },
  {
    name: "Aaron Rosenthal",
    text: "Went last night and had a wonderful experience. From the kind and attentive staff to the delicious entries we ordered, everyone enjoyed their meal. We ordered the wonton soup, vegetable lo mein, general Tso's, and chicken walnut cream sauce. Everything was crispy and flavorful.",
    highlight: "General Tso's, Wonton Soup, Lo Mein",
    years: "New Fan",
  },
  {
    name: "Charles C",
    text: "I've been coming here for years! Samuel and Chan are some of the nicest people ever. The food is absolutely fresh and delicious. I highly recommend the sushi and sashimi. My favorite is the Dragon Roll! We keep coming back because the service is nice. They remember everyone who eats there.",
    highlight: "Dragon Roll, Sushi & Sashimi",
    years: "Years",
  },
];

export function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % reviews.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section id="reviews" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-red-deep/20 to-brand-dark" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection>
            <span className="inline-block text-brand-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Customer Love
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
              Words From Our
              <br />
              <span className="text-gradient-gold">Loyal Customers</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="max-w-2xl mx-auto text-stone-400 text-lg">
              Don&apos;t take our word for it. Here&apos;s what the people who keep coming back have to say.
            </p>
          </AnimatedSection>
        </div>

        {/* Main Carousel */}
        <AnimatedSection variant="scaleIn" delay={0.2}>
          <div className="max-w-4xl mx-auto">
            <div className="relative glass rounded-2xl p-8 sm:p-10 lg:p-12 overflow-hidden min-h-[320px] sm:min-h-[280px] flex items-center">
              {/* Quote icon decoration */}
              <Quote className="absolute top-6 right-6 w-16 h-16 text-brand-gold/5" />

              <div className="w-full">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-brand-gold fill-brand-gold" />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-stone-200 text-lg sm:text-xl leading-relaxed mb-6 italic font-light">
                      &ldquo;{reviews[current].text}&rdquo;
                    </p>

                    {/* Author & Highlight */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <p className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white">
                          {reviews[current].name}
                        </p>
                        <p className="text-brand-gold text-sm">
                          Customer for {reviews[current].years}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-stone-500 text-sm">Loves:</span>
                        <span className="text-stone-300 text-sm font-medium">
                          {reviews[current].highlight}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-stone-400 hover:text-brand-gold hover:border-brand-gold/30 transition-all focus-ring"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > current ? 1 : -1);
                      setCurrent(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 focus-ring ${
                      idx === current
                        ? "w-8 bg-brand-gold"
                        : "w-2 bg-stone-600 hover:bg-stone-500"
                    }`}
                    aria-label={`Go to review ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-stone-400 hover:text-brand-gold hover:border-brand-gold/30 transition-all focus-ring"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </AnimatedSection>

        {/* Mini Review Cards Row */}
        <AnimatedSection delay={0.4} className="mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {reviews.slice(0, 3).map((review) => (
              <div
                key={review.name}
                className="glass-light rounded-xl p-5 card-premium"
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                  ))}
                </div>
                <p className="text-stone-300 text-sm leading-relaxed line-clamp-3 mb-3">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="text-brand-gold text-sm font-medium">{review.name}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}