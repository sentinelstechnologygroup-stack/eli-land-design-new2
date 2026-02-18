// location: pages/Design.jsx

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Home } from "lucide-react";
import PageShell from "../components/PageShell";
import AnimatedSection from "../components/shared/AnimatedSection";
import GallerySection from "../components/gallery/GallerySection";
import { ROUTES } from "@/components/utils/routes";

const HUB_CARDS = [
  {
    href: ROUTES.designCommercial,
    icon: Building2,
    title: "Commercial Landscape Architecture",
    description: "Site planning, grading design, and landscape architecture for commercial developments, multifamily communities, and office parks.",
    focus: ["Site Planning & Grading", "Entry Monuments & Identity", "Multifamily & Office Campus"],
  },
  {
    href: ROUTES.designResidential,
    icon: Home,
    title: "Residential Landscape Architecture",
    description: "Master planning, outdoor living design, drainage solutions, and planting systems for private estates and custom homes.",
    focus: ["Master Plans & Grading", "Pool & Outdoor Living", "Drainage & Planting Design"],
  },
];

export default function Design() {
  return (
    <PageShell
      hero
      heroImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
      eyebrow="Design Services"
      title="Landscape Architecture Services in The Woodlands & Houston"
      subtitle="Licensed landscape architects providing site planning, grading design, drainage engineering, and construction documentation for residential and commercial projects throughout Texas."
    >
      {/* Intro */}
      <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <AnimatedSection>
              <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light leading-[1.1]">
                Professional Landscape Design & Planning
              </h2>
            </AnimatedSection>
          </div>
          <div className="md:col-span-7">
            <AnimatedSection delay={0.2}>
              <p className="text-[#1F2E23]/60 font-sans-clean text-base leading-[1.8] mb-6">
                E.L.I. Land Design provides landscape architecture, site planning, grading and drainage design, and construction documentation services for residential estates, commercial developments, and community projects. Our licensed landscape architects develop buildable plans that address site conditions, municipal requirements, and long-term performance in Texas climates.
              </p>
              <p className="text-[#1F2E23]/60 font-sans-clean text-base leading-[1.8] mb-6">
                We specialize in projects that require technical expertise—problematic drainage sites, sloped properties, commercial site development, multifamily communities, and estate master plans. Our process integrates site analysis, grading strategy, planting systems, irrigation design, and lighting plans into coordinated construction documents that permit and build as intended.
              </p>
              <p className="text-[#1F2E23]/60 font-sans-clean text-base leading-[1.8]">
                With in-house design and construction capabilities, we manage projects from concept through installation—ensuring continuity, quality control, and accountability throughout the entire process.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto bg-[#F5F0EA]">
        <AnimatedSection>
          <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light mb-12">
            Landscape Architecture Services
          </h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {HUB_CARDS.map((card, idx) => (
            <AnimatedSection key={card.title} delay={idx * 0.1}>
              <Link to={card.href}>
                <div className="group bg-white border border-[#1F2E23]/10 p-8 md:p-10 hover:bg-[#1F2E23] transition-all duration-500">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-12 h-12 border border-[#1F2E23]/10 group-hover:border-[#F5F0EA]/20 flex items-center justify-center flex-shrink-0 transition-colors">
                      <card.icon className="w-6 h-6 text-[#6B7F5E] group-hover:text-[#F5F0EA] transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-serif-display text-[#1F2E23] group-hover:text-[#F5F0EA] text-2xl md:text-3xl font-light mb-3 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-[#1F2E23]/60 group-hover:text-[#F5F0EA]/70 font-sans-clean text-sm leading-[1.8] transition-colors">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#1F2E23]/10 group-hover:border-[#F5F0EA]/10 pt-6 transition-colors">
                    <div className="text-[10px] tracking-[0.25em] uppercase text-[#1F2E23]/40 group-hover:text-[#F5F0EA]/40 font-sans-clean font-semibold mb-3 transition-colors">
                      Services Included
                    </div>
                    <ul className="space-y-2">
                      {card.focus.map((item) => (
                        <li
                          key={item}
                          className="text-[#1F2E23]/50 group-hover:text-[#F5F0EA]/60 font-sans-clean text-sm flex items-center gap-2 transition-colors"
                        >
                          <span className="w-1 h-1 bg-[#6B7F5E] group-hover:bg-[#F5F0EA] rounded-full"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-[#1F2E23] group-hover:text-[#F5F0EA] text-[11px] tracking-[0.2em] uppercase font-sans-clean font-medium transition-colors">
                    Learn More <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="bg-[#E8E0D4] py-24 md:py-36">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <GallerySection
            tag="design"
            limit={8}
            title="Design Project Portfolio"
            ctaLabel="View Full Portfolio"
            ctaHref="/gallery"
            columns={4}
            className="!py-0"
          />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#1F2E23] py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-center">
          <AnimatedSection>
            <p className="font-serif-display text-[#F5F0EA] text-4xl md:text-5xl font-light mb-6">
              Schedule a Design Consultation
            </p>
            <p className="text-[#F5F0EA]/50 font-sans-clean text-base mb-10 max-w-md mx-auto">
              Discuss your project scope, timeline, and site conditions with a licensed landscape architect. We typically respond within one business day.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to={ROUTES.contact}
                className="group inline-flex items-center gap-3 bg-[#F5F0EA] text-[#1F2E23] px-10 py-4 text-[12px] tracking-[0.2em] uppercase font-sans-clean font-semibold hover:bg-[#D4C5A9] transition-all duration-500"
              >
                Contact Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to={ROUTES.projects}
                className="group inline-flex items-center gap-3 border border-[#F5F0EA]/30 text-[#F5F0EA] px-10 py-4 text-[12px] tracking-[0.2em] uppercase font-sans-clean font-semibold hover:bg-[#F5F0EA] hover:text-[#1F2E23] transition-all duration-500"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageShell>
  );
}