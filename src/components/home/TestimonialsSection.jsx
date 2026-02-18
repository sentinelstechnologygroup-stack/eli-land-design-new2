import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimatedSection from "../shared/AnimatedSection";

const TESTIMONIALS = [
  {
    quote: "Chris and his team transformed our backyard into a resort-quality retreat. The attention to detail is extraordinary—every stone, every plant was placed with purpose.",
    author: "The Morrison Family",
    location: "The Woodlands, TX",
  },
  {
    quote: "E.L.I. Land Design exceeded our expectations at every turn. Their design vision and construction quality are unmatched in the Houston area.",
    author: "Vargos Development Group",
    location: "Houston, TX",
  },
  {
    quote: "Working with Chris was seamless from concept to completion. He has an incredible eye for balancing natural beauty with functional design.",
    author: "The Patterson Residence",
    location: "Carlton Woods, TX",
  },
];

export default function TestimonialsSection() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const next = () => setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrentIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 md:py-36 bg-[#E8E0D4] relative overflow-hidden">
      {/* Large decorative quote */}
      <div className="absolute top-12 left-12 opacity-[0.04]">
        <Quote className="w-48 h-48 text-[#1F2E23]" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <AnimatedSection>
          <div className="flex items-center gap-4 mb-16">
            <div className="w-8 h-px bg-[#1F2E23]/30" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#1F2E23]/50 font-sans-clean font-semibold">
              Client Voices
            </span>
          </div>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            >
              <blockquote className="font-serif-display text-[#1F2E23] text-2xl md:text-3xl lg:text-4xl font-light leading-[1.4] mb-10">
                "{TESTIMONIALS[currentIdx].quote}"
              </blockquote>
              <div>
                <div className="font-sans-clean text-[#1F2E23] text-sm font-semibold tracking-wide">
                  {TESTIMONIALS[currentIdx].author}
                </div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-[#1F2E23]/40 font-sans-clean mt-1">
                  {TESTIMONIALS[currentIdx].location}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prev}
              className="w-12 h-12 border border-[#1F2E23]/20 flex items-center justify-center hover:bg-[#1F2E23] hover:text-[#F5F0EA] hover:border-[#1F2E23] transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === currentIdx ? "w-8 bg-[#1F2E23]" : "w-3 bg-[#1F2E23]/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 border border-[#1F2E23]/20 flex items-center justify-center hover:bg-[#1F2E23] hover:text-[#F5F0EA] hover:border-[#1F2E23] transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}