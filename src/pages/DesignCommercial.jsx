// location: pages/DesignCommercial.jsx

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "../components/PageShell";
import AnimatedSection from "../components/shared/AnimatedSection";
import GallerySection from "../components/gallery/GallerySection";
import { ROUTES } from "@/components/utils/routes";

const CATEGORIES = [
  {
    slug: "site-planning",
    title: "Site Planning & Master Plans",
    description: "Comprehensive site analysis, grading design, circulation planning, and phased development strategies for commercial properties.",
    includes: ["Grading & drainage plans", "Circulation & parking layout", "Phasing & cost estimates"],
  },
  {
    slug: "entry-monuments",
    title: "Entry Monuments & Site Identity",
    description: "Branded entry features, monument signage design, and landscape integration for commercial developments.",
    includes: ["Monument signage design", "Entry landscape design", "Lighting & materials"],
  },
  {
    slug: "amenities",
    title: "Community Amenity Design",
    description: "Pool decks, cabanas, trails, fitness zones, dog parks, and outdoor gathering spaces for multifamily communities.",
    includes: ["Pool & cabana design", "Trail & fitness systems", "Dog parks & play areas"],
  },
  {
    slug: "multifamily",
    title: "Multifamily Landscape Architecture",
    description: "Courtyard design, streetscape planning, and common area landscape for apartment communities and senior living facilities.",
    includes: ["Courtyard & common area design", "Streetscape & parking landscape", "Amenity space planning"],
  },
  {
    slug: "retail",
    title: "Retail Landscape Design",
    description: "High-traffic commercial landscape for shopping centers, restaurants, and retail developments—designed for durability and low maintenance.",
    includes: ["Parking lot islands & buffers", "Entry & storefront landscape", "Screening & drainage"],
  },
  {
    slug: "office",
    title: "Office & Corporate Campus Design",
    description: "Entry plazas, campus landscape, parking screening, and professional outdoor environments for corporate facilities.",
    includes: ["Entry plaza design", "Campus landscape planning", "Parking & screening strategy"],
  },
];

export default function DesignCommercial() {
  return (
    <PageShell
      hero
      heroImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80"
      eyebrow="Commercial Landscape Architecture"
      title="Commercial Landscape Architecture in The Woodlands & Houston"
      subtitle="Licensed landscape architects serving developers, property owners, and general contractors throughout Texas. Site planning, grading design, and construction documentation for multifamily, office, retail, and mixed-use developments."
    >
      {/* Authority Statement */}
      <section className="py-32 md:py-40 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <div className="max-w-4xl">
          <AnimatedSection>
            <h2 className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light leading-[1.05] mb-8">
              Site Planning That Permits, Builds, and Performs
            </h2>
            <div className="w-16 h-px bg-[#1F2E23] mb-10"></div>
            <div className="space-y-6 text-[#1F2E23]/70 font-sans-clean text-base md:text-lg leading-[1.8]">
              <p>
                E.L.I. Land Design provides commercial landscape architecture for developers, architects, general contractors, and property owners throughout The Woodlands, Houston, and surrounding Texas markets. We specialize in projects that require technical site planning—grading and drainage design, circulation layouts, material specifications, and planting systems that survive commercial maintenance schedules and contractor budgets.
              </p>
              <p>
                <strong className="text-[#1F2E23] font-medium">Client types:</strong> Multifamily developers, office park owners, retail center developers, HOA management companies, municipal agencies, architects, and civil engineering firms requiring coordinated landscape architecture services.
              </p>
              <p>
                <strong className="text-[#1F2E23] font-medium">Service area:</strong> The Woodlands, Spring, Conroe, Houston, Tomball, Magnolia, and surrounding communities in Montgomery and Harris counties.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Large Project Image */}
      <section className="px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto mb-32">
        <AnimatedSection>
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80" 
            alt="Commercial landscape architecture project in The Woodlands"
            className="w-full h-[60vh] object-cover"
          />
        </AnimatedSection>
      </section>

      {/* Case Study Example */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 max-w-5xl">
          <AnimatedSection>
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#1F2E23]/40 font-sans-clean font-semibold mb-4">
                Challenge
              </div>
              <p className="text-[#1F2E23]/70 font-sans-clean text-sm leading-[1.8]">
                Multifamily site with significant grade change, poor drainage, and limited space for required parking and amenities within municipal setback requirements.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#1F2E23]/40 font-sans-clean font-semibold mb-4">
                Strategy
              </div>
              <p className="text-[#1F2E23]/70 font-sans-clean text-sm leading-[1.8]">
                Coordinated grading plan with civil engineer to minimize earthwork costs. Integrated retaining walls, terraced courtyard, and clustered parking to maximize usable amenity space while meeting code.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#1F2E23]/40 font-sans-clean font-semibold mb-4">
                Outcome
              </div>
              <p className="text-[#1F2E23]/70 font-sans-clean text-sm leading-[1.8]">
                Permitted on first submission. Built within budget. No change orders. Drainage system performed as designed through first wet season. Client returned for second phase.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Coordination Section */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <div className="max-w-4xl">
          <AnimatedSection>
            <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light mb-6">
              Coordination & Implementation
            </h2>
            <div className="w-16 h-px bg-[#1F2E23] mb-10"></div>
            <div className="space-y-6 text-[#1F2E23]/70 font-sans-clean text-base leading-[1.75]">
              <p>
                Commercial projects require coordination with civil engineers, architects, general contractors, municipal agencies, and HOA review boards. We develop construction documents that integrate with civil plans, architectural drawings, and engineering specifications—resolving conflicts during the design phase rather than in the field.
              </p>
              <p>
                Our process includes pre-design site analysis, schematic design coordination meetings, construction document preparation, permit submittal support, contractor bid coordination, and construction administration services. We attend project meetings, respond to RFIs, and provide site observation during installation to ensure design intent is maintained.
              </p>
              <p>
                Services are structured for multi-phase projects, design-build teams, and value engineering scenarios. We work within contractor budgets, municipal timelines, and developer schedules—delivering permittable plans that build as designed without change orders or delays.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <AnimatedSection>
          <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light mb-16">
            Commercial Design Services
          </h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {CATEGORIES.map((cat, idx) => (
            <AnimatedSection key={cat.slug} delay={idx * 0.08}>
              <Link to={`${ROUTES.designCommercial}/${cat.slug}`}>
                <div className="group">
                  <h3 className="font-serif-display text-[#1F2E23] group-hover:text-[#6B7F5E] text-xl font-light mb-3 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-[#1F2E23]/50 font-sans-clean text-sm leading-[1.7] mb-4">
                    {cat.description}
                  </p>
                  <div className="pt-3 border-t border-[#1F2E23]/10">
                    <ul className="space-y-1.5">
                      {cat.includes.map((item) => (
                        <li
                          key={item}
                          className="text-[#1F2E23]/40 font-sans-clean text-xs flex items-center gap-2"
                        >
                          <span className="w-1 h-1 bg-[#1F2E23]/20 flex-shrink-0"></span>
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
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <GallerySection
          tag="commercial"
          limit={6}
          title="Commercial Project Portfolio"
          ctaLabel="View All Commercial Projects"
          ctaHref="/gallery/commercial"
          columns={3}
          className="!py-0"
        />
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <div className="max-w-2xl">
          <AnimatedSection>
            <p className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light mb-6">
              Discuss Your Site Development Project
            </p>
            <p className="text-[#1F2E23]/50 font-sans-clean text-base mb-10">
              Send your site plan, survey, or preliminary drawings. We'll review scope, timeline, and deliverables for your commercial landscape architecture project. Typical response time: one business day.
            </p>
            <Link
              to={ROUTES.contact}
              className="inline-flex items-center gap-3 bg-[#1F2E23] text-[#F5F0EA] px-10 py-4 text-[11px] tracking-[0.25em] uppercase font-sans-clean font-semibold hover:bg-[#2A3F2F] transition-colors"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </PageShell>
  );
}