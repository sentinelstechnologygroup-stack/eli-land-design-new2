import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "../shared/AnimatedSection";
import { ROUTES } from "@/components/utils/routes";

export default function CTASection() {
  return (
    <section className="relative py-40 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1600&q=80"
        alt="Landscape architecture consultation"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#1F2E23]/75" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <AnimatedSection>
          <div className="max-w-2xl">
            <h2 className="font-serif-display text-[#F5F0EA] text-4xl md:text-5xl font-light mb-8 leading-[1.05]">
              Ready to discuss your project?
            </h2>
            <p className="text-[#F5F0EA]/60 font-sans-clean text-base mb-10 max-w-xl">
              Schedule a consultation to discuss your site, project scope, and timeline. We typically respond within one business day.
            </p>
            <Link
              to={ROUTES.contact}
              className="inline-flex items-center gap-3 bg-[#F5F0EA] text-[#1F2E23] px-10 py-4 text-[11px] tracking-[0.25em] uppercase font-sans-clean font-semibold hover:bg-[#E8E0D4] transition-colors"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}