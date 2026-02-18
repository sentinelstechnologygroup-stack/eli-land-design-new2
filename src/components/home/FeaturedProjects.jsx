import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "../shared/AnimatedSection";
import { ROUTES } from "@/components/utils/routes";

const PROJECTS = [
  {
    title: "Carlton Woods Estate",
    category: "Residential Master Plan",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    title: "Harper's Landing",
    category: "Commercial Site Planning",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
  {
    title: "Spring Creek Residence",
    category: "Pool & Outdoor Living",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    title: "Woodlands Commons",
    category: "Multifamily Landscape",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="pb-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {PROJECTS.map((project, idx) => (
            <AnimatedSection key={project.title} delay={idx * 0.1}>
              <Link to={ROUTES.projects}>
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
                    <h3 className="font-serif-display text-[#F5F0EA] text-xl md:text-2xl font-light">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to={ROUTES.projects}
            className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase font-sans-clean font-semibold text-[#1F2E23] hover:text-[#6B7F5E] transition-colors"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}