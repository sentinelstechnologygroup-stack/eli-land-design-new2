import React from "react";
import HeroSection from "../components/home/HeroSection";
import PhilosophySection from "../components/home/PhilosophySection";
import ServicesSection from "../components/home/ServicesSection";
import FeaturedProjects from "../components/home/FeaturedProjects";
import AboutTeaser from "../components/home/AboutTeaser";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PhilosophySection />
      <ServicesSection />
      <section className="py-40 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <h2 className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light mb-16">Selected Project Portfolio</h2>
      </section>
      <FeaturedProjects />
      <AboutTeaser />
      <CTASection />
    </main>
  );
}