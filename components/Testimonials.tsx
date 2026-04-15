"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Chidinma O.",
    role: "Regular Customer",
    text: "Sweet Crumbs made my daughter's birthday cake and it was nothing short of magical. Beautiful, delicious, and delivered on time. Absolutely worth every naira!",
    rating: 5,
    location: "GRA Phase 2, Port Harcourt",
    initial: "C",
  },
  {
    name: "Emeka Nwosu",
    role: "Event Planner",
    text: "I've ordered from Sweet Crumbs for three corporate events now. The pastry boxes are a massive hit every single time. My clients always ask who made them!",
    rating: 5,
    location: "Trans Amadi, Port Harcourt",
    initial: "E",
  },
  {
    name: "Blessing Tamuno",
    role: "Loyal Customer",
    text: "I pick up sourdough every Saturday morning and it honestly changed my breakfast routine. The crust, the flavour — nothing like it in PH. Zero competition.",
    rating: 5,
    location: "Rumuola, Port Harcourt",
    initial: "B",
  },
  {
    name: "Dr. Ify Kalu",
    role: "First-time Customer",
    text: "Ordered a custom wedding cake after a friend's recommendation. The whole experience — consultation, tasting, delivery — was flawless. Exceeded all expectations!",
    rating: 5,
    location: "Old GRA, Port Harcourt",
    initial: "I",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((c) => (c + 1) % reviews.length);

  return (
    <section className="py-24 bg-[#f5e9d8] dark:bg-[#251508] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[#c17f3a] text-xs tracking-[0.3em] uppercase font-medium mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[#2c1810] dark:text-[#fdf6ee]">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="relative">
          {/* Large quote icon */}
          <Quote
            size={80}
            className="absolute -top-4 -left-4 text-[#c17f3a]/10 fill-[#c17f3a]/10"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="bg-white dark:bg-[#1a1008] rounded-3xl p-10 md:p-14 text-center shadow-lg"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-[#e8a84a] text-[#e8a84a]" />
                ))}
              </div>

              {/* Text */}
              <blockquote className="font-cormorant text-2xl md:text-3xl text-[#2c1810] dark:text-[#fdf6ee] leading-relaxed italic mb-8 max-w-3xl mx-auto">
                "{reviews[current].text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 bg-[#c17f3a] rounded-full flex items-center justify-center text-white font-display text-xl font-bold">
                  {reviews[current].initial}
                </div>
                <div className="text-left">
                  <div className="font-display text-[#2c1810] dark:text-[#fdf6ee] font-semibold">
                    {reviews[current].name}
                  </div>
                  <div className="text-[#9a7a60] text-xs">
                    {reviews[current].role} · {reviews[current].location}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border-2 border-[#c17f3a] text-[#c17f3a] flex items-center justify-center hover:bg-[#c17f3a] hover:text-white transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 h-2.5 bg-[#c17f3a]"
                      : "w-2.5 h-2.5 bg-[#c17f3a]/30 hover:bg-[#c17f3a]/60"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full border-2 border-[#c17f3a] text-[#c17f3a] flex items-center justify-center hover:bg-[#c17f3a] hover:text-white transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
