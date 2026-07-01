"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./scroll-animations";
import {
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  Car,
  UtensilsCrossed,
  Fish,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const hours = [
  { day: "Tuesday", time: "11:00 AM – 9:00 PM" },
  { day: "Wednesday", time: "11:00 AM – 9:00 PM" },
  { day: "Thursday", time: "11:00 AM – 9:00 PM" },
  { day: "Friday", time: "11:00 AM – 10:00 PM" },
  { day: "Saturday", time: "11:00 AM – 10:00 PM" },
  { day: "Sunday", time: "3:00 PM – 9:00 PM" },
  { day: "Monday", time: "Closed", isClosed: true },
];

const faqs = [
  {
    q: "Do you offer takeout?",
    a: "Yes! We offer both dine-in and takeout. You can order online through our website or call us directly at (856) 783-6161. All takeout orders are packed hot and fresh.",
  },
  {
    q: "Do you have vegetarian options?",
    a: "Absolutely. We offer a variety of vegetarian dishes including Vegetable Lo Mein, tofu-based entrées, and vegetable sushi rolls. Just ask our staff for recommendations.",
  },
  {
    q: "Is the restaurant family-friendly?",
    a: "Very much so! We're a family restaurant with high chairs available, a welcoming atmosphere, and generous portions perfect for sharing. Many of our regulars have been bringing their families here for years.",
  },
  {
    q: "Do I need a reservation?",
    a: "Reservations are not required. We operate on a first-come, first-served basis for both dine-in and takeout. For large parties, feel free to call ahead so we can prepare for your group.",
  },
  {
    q: "What makes your sushi special?",
    a: "Our sushi is prepared fresh daily with high-quality ingredients. Customer favorites include the Dragon Roll, Sushi Deluxe, and Spicy Tuna Roll. We take the same pride in our sushi as we do in our Chinese dishes.",
  },
  {
    q: "Is parking available?",
    a: "Yes, we offer free parking for all our customers. Our restaurant is conveniently located at 300 White Horse Rd E #4 in Voorhees Township with ample parking space.",
  },
];

const features = [
  { icon: UtensilsCrossed, label: "Chinese Cuisine" },
  { icon: Fish, label: "Sushi Bar" },
  { icon: Car, label: "Free Parking" },
];

export function LocationSection() {
  const today = new Date().getDay();
  // JS getDay: 0=Sun, 1=Mon, 2=Tue...
  const dayMap = [6, 0, 1, 2, 3, 4, 5]; // map to our array: Mon=0, Tue=1, ...
  const todayIdx = dayMap[today];

  return (
    <section id="location" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark-secondary/30 to-brand-dark" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection>
            <span className="inline-block text-brand-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Visit Us
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
              Find Us in
              <br />
              <span className="text-gradient-gold">Voorhees, NJ</span>
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Info Cards */}
          <div className="space-y-6">
            {/* Address Card */}
            <AnimatedSection variant="fadeLeft">
              <div className="glass-light rounded-2xl p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-brand-orange-light" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white mb-2">
                      Our Location
                    </h3>
                    <p className="text-stone-300 text-base">
                      300 White Horse Rd E #4
                      <br />
                      Voorhees Township, NJ 08043
                    </p>
                    <a
                      href="https://www.google.com/maps/search/300+White+Horse+Rd+E+%234+Voorhees+Township+NJ+08043"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-brand-gold text-sm font-medium mt-3 hover:text-brand-gold-light transition-colors focus-ring"
                    >
                      Get Directions
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Phone Card */}
            <AnimatedSection variant="fadeLeft" delay={0.1}>
              <div className="glass-light rounded-2xl p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-brand-orange-light" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white mb-2">
                      Call Us
                    </h3>
                    <a
                      href="tel:8567836161"
                      className="text-stone-200 text-xl font-medium hover:text-brand-gold transition-colors focus-ring"
                    >
                      (856) 783-6161
                    </a>
                    <p className="text-stone-500 text-sm mt-1">For orders and inquiries</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Features */}
            <AnimatedSection variant="fadeLeft" delay={0.15}>
              <div className="flex gap-3">
                {features.map((feat) => (
                  <div
                    key={feat.label}
                    className="flex-1 glass-light rounded-xl p-4 text-center"
                  >
                    <feat.icon className="w-5 h-5 text-brand-gold mx-auto mb-2" />
                    <span className="text-stone-400 text-xs font-medium">{feat.label}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Hours + FAQ */}
          <div className="space-y-6">
            {/* Hours */}
            <AnimatedSection variant="fadeRight">
              <div className="glass-light rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <Clock className="w-5 h-5 text-brand-gold" />
                  <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white">
                    Business Hours
                  </h3>
                </div>
                <div className="space-y-0">
                  {hours.map((h) => (
                    <div
                      key={h.day}
                      className={`flex justify-between items-center py-2.5 border-b border-brand-warm-gray/10 last:border-b-0 ${
                        todayIdx === hours.indexOf(h) ? "text-brand-gold" : ""
                      }`}
                    >
                      <span className={`text-sm font-medium ${todayIdx === hours.indexOf(h) ? "text-brand-gold" : "text-stone-300"}`}>
                        {h.day}
                        {todayIdx === hours.indexOf(h) && (
                          <span className="ml-2 text-xs bg-brand-orange/20 text-brand-orange-light px-2 py-0.5 rounded-full">
                            Today
                          </span>
                        )}
                      </span>
                      <span className={`text-sm ${h.isClosed ? "text-red-400" : todayIdx === hours.indexOf(h) ? "text-brand-gold font-medium" : "text-stone-400"}`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* FAQ */}
            <AnimatedSection variant="fadeRight" delay={0.15}>
              <div className="glass-light rounded-2xl p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white mb-5">
                  Frequently Asked Questions
                </h3>
                <Accordion type="single" collapsible className="space-y-1">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={idx}
                      value={`faq-${idx}`}
                      className="border-brand-warm-gray/10"
                    >
                      <AccordionTrigger className="text-stone-300 hover:text-white hover:no-underline text-sm sm:text-base py-3">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-stone-400 text-sm leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.3} className="text-center mt-16">
          <div className="glass rounded-2xl p-8 sm:p-12 max-w-3xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-stone-400 mb-8 max-w-xl mx-auto">
              Order online for takeout or visit us for dine-in. Either way, 
              you&apos;ll taste why customers have been loyal for over a decade.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://chefchansvt.com/order/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-order group px-8 py-4 rounded-full text-base font-semibold text-white tracking-wide flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Order Online Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:8567836161"
                className="btn-gold-outline px-8 py-4 rounded-full text-base font-medium tracking-wide w-full sm:w-auto text-center"
              >
                Call (856) 783-6161
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}