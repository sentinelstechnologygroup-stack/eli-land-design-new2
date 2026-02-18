import React from "react";
import AnimatedSection from "../shared/AnimatedSection";

export default function PhilosophySection() {
  return (
    <section className="py-40 md:py-48 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">
        <div>
          <AnimatedSection>
            <h2 className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light leading-[1.05] mb-8">
              Informed design. Built to last.
            </h2>
            <div className="w-16 h-px bg-[#1F2E23] mb-8"></div>
          </AnimatedSection>
        </div>

        <div className="space-y-8">
          <AnimatedSection delay={0.2}>
            <p className="text-[#1F2E23]/70 font-sans-clean text-base leading-[1.75]">
              E.L.I. Land Design provides landscape architecture, site planning, and construction services for residential and commercial projects throughout The Woodlands, Houston, and surrounding Texas markets. Established in 1997, we specialize in projects that require technical site planning—grading and drainage design, circulation layouts, construction documentation, and planting systems adapted to regional conditions.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <p className="text-[#1F2E23]/70 font-sans-clean text-base leading-[1.75]">
              With licensed landscape architects on staff and in-house construction crews, we manage projects from concept through installation—ensuring continuity, quality control, and accountability throughout the entire process.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[#1F2E23]/10">
              <div>
                <div className="font-serif-display text-4xl text-[#1F2E23] font-light mb-2">27+</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 font-sans-clean">Years</div>
              </div>
              <div>
                <div className="font-serif-display text-4xl text-[#1F2E23] font-light mb-2">500+</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 font-sans-clean">Projects</div>
              </div>
              <div>
                <div className="font-serif-display text-4xl text-[#1F2E23] font-light mb-2">TX</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 font-sans-clean">Licensed</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}