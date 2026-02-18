import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, MapPin } from "lucide-react";
import PageShell from "../components/PageShell";
import AnimatedSection from "../components/shared/AnimatedSection";
import { ROUTES } from "@/components/utils/routes";

const APPROACH = [
  {
    title: "Planning",
    description: "Site analysis, grading strategy, drainage design, and construction documentation that accounts for existing conditions, municipal requirements, and buildability constraints.",
  },
  {
    title: "Execution",
    description: "In-house construction crews managing hardscape installation, grading, irrigation, and planting—ensuring design intent translates to built reality without coordination gaps.",
  },
  {
    title: "Stewardship",
    description: "Long-term project support, warranty service, and consultation for landscape maintenance strategies that preserve design quality and system performance.",
  },
];

export default function About() {
  return (
    <PageShell
      hero
      heroImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80"
      eyebrow="About E.L.I. Land Design"
      title="Landscape Architecture & Construction Services in Texas"
      subtitle="Licensed landscape architects and construction specialists serving residential and commercial clients throughout The Woodlands, Houston, and surrounding markets since 1997."
    >
      {/* Authority Statement */}
      <section className="py-40 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <AnimatedSection>
              <h2 className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light mb-8 leading-[1.05]">
                Technical site planning. Quality construction.
              </h2>
              <div className="w-16 h-px bg-[#1F2E23] mb-8"></div>
            </AnimatedSection>
          </div>

          <div className="space-y-6">
            <AnimatedSection delay={0.2}>
              <p className="text-[#1F2E23]/70 font-sans-clean text-base leading-[1.75]">
                E.L.I. Land Design was established in 1997 by Chris K. Eiseman, a licensed Texas landscape architect with expertise in residential estate design, commercial site planning, and landscape construction. The firm provides comprehensive services from initial site analysis through final installation, with in-house design and construction capabilities.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <p className="text-[#1F2E23]/70 font-sans-clean text-base leading-[1.75]">
                Project types include private estates, custom residential properties, multifamily communities, office parks, retail centers, and municipal landscapes. Services include master planning, grading and drainage design, construction documentation, irrigation design, planting plans, and design-build installation.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <p className="text-[#1F2E23]/70 font-sans-clean text-base leading-[1.75]">
                The firm specializes in technically challenging sites—poor drainage, steep slopes, tight budgets, and coordination with civil engineers, architects, and general contractors. Licensed in Texas and serving The Woodlands, Houston, Spring, Conroe, Tomball, Magnolia, and surrounding communities.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Experience Stats */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <AnimatedSection>
            <div className="flex items-start gap-4">
              <Award className="w-6 h-6 text-[#6B7F5E] flex-shrink-0 mt-1" />
              <div>
                <div className="font-serif-display text-3xl text-[#1F2E23] font-light mb-2">27+ Years</div>
                <p className="text-[#1F2E23]/60 font-sans-clean text-sm leading-[1.7]">
                  Licensed landscape architecture practice serving Texas clients since 1997
                </p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-[#6B7F5E] flex-shrink-0 mt-1" />
              <div>
                <div className="font-serif-display text-3xl text-[#1F2E23] font-light mb-2">500+ Projects</div>
                <p className="text-[#1F2E23]/60 font-sans-clean text-sm leading-[1.7]">
                  Residential estates, commercial developments, and community landscapes completed
                </p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-[#6B7F5E] flex-shrink-0 mt-1" />
              <div>
                <div className="font-serif-display text-3xl text-[#1F2E23] font-light mb-2">Regional Focus</div>
                <p className="text-[#1F2E23]/60 font-sans-clean text-sm leading-[1.7]">
                  The Woodlands, Houston, and surrounding Montgomery and Harris county communities
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Approach */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <AnimatedSection>
          <h2 className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light mb-20">
            Professional Approach
          </h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {APPROACH.map((item, idx) => (
            <AnimatedSection key={item.title} delay={idx * 0.1}>
              <div>
                <h3 className="font-serif-display text-[#1F2E23] text-2xl font-light mb-4">
                  {item.title}
                </h3>
                <p className="text-[#1F2E23]/60 font-sans-clean text-sm leading-[1.7]">
                  {item.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Principal */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <AnimatedSection>
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
              alt="Chris K. Eiseman, Principal Landscape Architect"
              className="w-full aspect-[3/4] object-cover"
            />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="flex flex-col justify-center h-full">
              <div className="text-[9px] tracking-[0.3em] uppercase text-[#1F2E23]/40 font-sans-clean font-semibold mb-6">
                Principal
              </div>
              <h3 className="font-serif-display text-[#1F2E23] text-4xl font-light mb-8">
                Chris K. Eiseman
              </h3>
              <div className="w-16 h-px bg-[#1F2E23] mb-8"></div>
              <div className="space-y-4 text-[#1F2E23]/70 font-sans-clean text-base leading-[1.75]">
                <p>
                  Licensed Texas landscape architect with 27+ years of professional experience in residential estate design, commercial site planning, and landscape construction management.
                </p>
                <p>
                  Specializes in technically challenging projects requiring grading and drainage solutions, coordination with civil engineers and architects, and phased implementation strategies.
                </p>
                <p>
                  Established E.L.I. Land Design in 1997 to provide integrated design and construction services for clients requiring accountability, quality control, and technical expertise throughout the entire project lifecycle.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <div className="max-w-2xl">
          <AnimatedSection>
            <p className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light mb-6 leading-[1.05]">
              Start a Conversation
            </p>
            <p className="text-[#1F2E23]/60 font-sans-clean text-base mb-10">
              Discuss your project scope, site conditions, and timeline with a licensed landscape architect.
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