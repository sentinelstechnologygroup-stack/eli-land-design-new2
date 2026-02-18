import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PageShell from "../components/PageShell";
import AnimatedSection from "../components/shared/AnimatedSection";
import { ROUTES, createProjectUrl } from "@/components/utils/routes";

const CATEGORIES = ["All Projects", "Residential", "Commercial", "Construction"];

const PROJECTS = [
  {
    title: "Carlton Woods Estate",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    slug: "carlton-woods-estate",
  },
  {
    title: "Harper's Landing",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    slug: "harpers-landing",
  },
  {
    title: "Spring Creek Residence",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    slug: "spring-creek-residence",
  },
  {
    title: "Woodlands Commons",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    slug: "woodlands-commons",
  },
  {
    title: "Pinehurst Master Plan",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
    slug: "pinehurst-master-plan",
  },
  {
    title: "Gateway Office Park",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    slug: "gateway-office-park",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <PageShell
      hero
      heroImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
      eyebrow="Project Portfolio"
      title="Landscape Architecture Projects in The Woodlands & Houston"
      subtitle="Residential estates, commercial developments, and landscape construction projects across Texas. Licensed landscape architects providing comprehensive site planning and design-build services."
    >
      {/* Flagship Project */}
      <section className="py-0">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection>
            <div className="relative h-[70vh] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
                alt="Carlton Woods Estate - Featured Project"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F2E23]/90 via-[#1F2E23]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 lg:px-20 pb-16">
                <div className="max-w-3xl">
                  <div className="text-[9px] tracking-[0.3em] uppercase text-[#F5F0EA]/40 font-sans-clean font-semibold mb-4">
                    Featured Project
                  </div>
                  <h2 className="font-serif-display text-[#F5F0EA] text-4xl md:text-5xl font-light mb-6 leading-[1.05]">
                    Carlton Woods Estate Master Plan
                  </h2>
                  <p className="text-[#F5F0EA]/70 font-sans-clean text-base leading-[1.75] mb-6">
                    Comprehensive 3.2-acre residential master plan addressing severe drainage issues, pool and outdoor living integration, and phased implementation strategy. Coordinated grading plan resolved standing water problems while creating terraced outdoor spaces connected by natural stone pathways and integrated lighting systems.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#F5F0EA]/40 font-sans-clean px-4 py-2 border border-[#F5F0EA]/20">
                      Master Planning
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#F5F0EA]/40 font-sans-clean px-4 py-2 border border-[#F5F0EA]/20">
                      Grading & Drainage
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#F5F0EA]/40 font-sans-clean px-4 py-2 border border-[#F5F0EA]/20">
                      Pool Design
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#F5F0EA]/40 font-sans-clean px-4 py-2 border border-[#F5F0EA]/20">
                      Planting Systems
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <div className="flex gap-4 mb-16 border-b border-[#1F2E23]/10 pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] tracking-[0.2em] uppercase font-sans-clean font-semibold pb-2 transition-colors ${
                activeCategory === cat
                  ? "text-[#1F2E23] border-b-2 border-[#1F2E23]"
                  : "text-[#1F2E23]/30 hover:text-[#1F2E23]/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1"
          >
            {filteredProjects.map((project) => (
              <Link key={project.slug} to={createProjectUrl(project.slug)}>
                <div className="group relative overflow-hidden aspect-[4/3]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F2E23]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="text-[9px] tracking-[0.3em] uppercase text-[#F5F0EA]/40 font-sans-clean font-semibold mb-2">
                      {project.category}
                    </div>
                    <h3 className="font-serif-display text-[#F5F0EA] text-xl font-light">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto border-t border-[#1F2E23]/10">
        <div className="max-w-2xl">
          <AnimatedSection>
            <p className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light mb-6 leading-[1.05]">
              Discuss Your Project
            </p>
            <p className="text-[#1F2E23]/60 font-sans-clean text-base mb-10">
              Schedule a consultation to review your site, project scope, and timeline. We provide landscape architecture services for residential and commercial clients throughout Texas.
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