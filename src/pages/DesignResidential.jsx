// location: pages/DesignResidential.jsx

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "../components/PageShell";
import AnimatedSection from "../components/shared/AnimatedSection";
import GallerySection from "../components/gallery/GallerySection";
import { ROUTES } from "@/components/utils/routes";

const CATEGORIES = [
  {
    slug: "front-yard",
    title: "Front Yard & Curb Appeal",
    description: "First impressions that set the tone—entry sequence, driveway, and foundation planting.",
    includes: ["Entry design & drives", "Foundation planting", "Hardscape & lighting"],
  },
  {
    slug: "backyard",
    title: "Backyard Master Plan",
    description: "Comprehensive outdoor living design—layout, circulation, grading, and spatial structure.",
    includes: ["Space planning & zones", "Grading & drainage", "Circulation & access"],
  },
  {
    slug: "pool-outdoor-living",
    title: "Pool & Outdoor Living",
    description: "Resort-style outdoor environments with pools, kitchens, fire features, and entertainment.",
    includes: ["Pool deck & coping", "Outdoor kitchen & bar", "Fire features & seating"],
  },
  {
    slug: "drainage-grading",
    title: "Drainage & Grading",
    description: "Site engineering that solves water issues and creates buildable, functional spaces.",
    includes: ["Grading plans", "Drainage solutions", "Retaining walls"],
  },
  {
    slug: "planting-design",
    title: "Planting Design",
    description: "Layered, artful plant compositions that create texture, color, and year-round interest.",
    includes: ["Plant selection & layout", "Seasonal interest", "Native & adapted species"],
  },
  {
    slug: "lighting",
    title: "Outdoor Lighting",
    description: "Integrated lighting design for safety, function, and ambiance in outdoor spaces.",
    includes: ["Path & accent lighting", "Feature lighting", "Safety & function"],
  },
];

export default function DesignResidential() {
  return (
    <PageShell
      hero
      heroImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
      eyebrow="Residential Design"
      title="Residential Landscape Architecture in The Woodlands & Houston"
      subtitle="Comprehensive landscape design services for private estates, custom homes, and residential properties throughout Texas. Licensed landscape architects providing master planning, grading, drainage design, planting systems, and construction documentation."
    >
      {/* Intro Section */}
      <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <AnimatedSection>
              <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light leading-[1.1] mb-6">
                Site-Responsive Residential Design
              </h2>
            </AnimatedSection>
          </div>
          <div className="md:col-span-7">
            <AnimatedSection delay={0.2}>
              <p className="text-[#1F2E23]/60 font-sans-clean text-base leading-[1.8] mb-6">
                E.L.I. Land Design provides residential landscape architecture for homeowners, custom home builders, and estate properties in The Woodlands, Houston, and surrounding areas. We develop buildable master plans that address site grading, drainage infrastructure, outdoor living layout, planting strategy, and lighting design—all documented for permitting and construction.
              </p>
              <p className="text-[#1F2E23]/60 font-sans-clean text-base leading-[1.8] mb-6">
                Our process begins with site analysis—evaluating existing conditions, soil type, drainage patterns, sun exposure, and architectural context. We then develop phased master plans that establish spatial organization, circulation, hardscape zones, and planting systems adapted to Texas climate and soil conditions.
              </p>
              <p className="text-[#1F2E23]/60 font-sans-clean text-base leading-[1.8]">
                With licensed landscape architects on staff and in-house construction crews, we manage projects from concept through installation—ensuring design intent translates into built reality without gaps in quality, communication, or accountability.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto bg-[#F5F0EA]">
        <AnimatedSection>
          <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light mb-4">
            Residential Design Services
          </h2>
          <p className="text-[#1F2E23]/60 font-sans-clean text-base leading-[1.7] max-w-2xl mb-12">
            From front yard renovations to comprehensive estate master plans, we provide landscape architecture services tailored to residential projects of all scales and budgets.
          </p>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <AnimatedSection key={cat.slug} delay={idx * 0.08}>
              <Link to={`${ROUTES.designResidential}/${cat.slug}`}>
                <div className="group bg-white border border-[#1F2E23]/10 p-6 hover:bg-[#1F2E23] transition-all duration-500 h-full">
                  <h3 className="font-serif-display text-[#1F2E23] group-hover:text-[#F5F0EA] text-xl font-light mb-3 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-[#1F2E23]/50 group-hover:text-[#F5F0EA]/60 font-sans-clean text-sm leading-[1.7] mb-4 transition-colors">
                    {cat.description}
                  </p>
                  <div className="border-t border-[#1F2E23]/10 group-hover:border-[#F5F0EA]/10 pt-4 transition-colors">
                    <div className="text-[9px] tracking-[0.25em] uppercase text-[#1F2E23]/40 group-hover:text-[#F5F0EA]/40 font-sans-clean font-semibold mb-2 transition-colors">
                      Deliverables
                    </div>
                    <ul className="space-y-1.5">
                      {cat.includes.map((item) => (
                        <li
                          key={item}
                          className="text-[#1F2E23]/40 group-hover:text-[#F5F0EA]/50 font-sans-clean text-xs flex items-center gap-2 transition-colors"
                        >
                          <span className="w-1 h-1 bg-[#6B7F5E] group-hover:bg-[#F5F0EA] rounded-full flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-[#E8E0D4] py-24 md:py-36">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <GallerySection
            tag="residential"
            limit={9}
            title="Residential Project Portfolio"
            ctaLabel="View All Residential Projects"
            ctaHref="/gallery/residential"
            columns={3}
            className="!py-0"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1F2E23] py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-center">
          <AnimatedSection>
            <p className="font-serif-display text-[#F5F0EA] text-4xl md:text-5xl font-light mb-6">
              Request a Design Consultation
            </p>
            <p className="text-[#F5F0EA]/50 font-sans-clean text-base mb-10 max-w-md mx-auto">
              Discuss your property, timeline, budget, and project goals with a licensed landscape architect. We typically respond within one business day.
            </p>
            <Link
              to={ROUTES.contact}
              className="group inline-flex items-center gap-3 bg-[#F5F0EA] text-[#1F2E23] px-10 py-4 text-[12px] tracking-[0.2em] uppercase font-sans-clean font-semibold hover:bg-[#D4C5A9] transition-all duration-500"
            >
              Contact Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </PageShell>
  );
}