// location: pages/Gallery.jsx

import React from "react";
import PageShell from "../components/PageShell";
import GalleryIndex from "../components/gallery/GalleryIndex";
import AnimatedSection from "../components/shared/AnimatedSection";

export default function Gallery() {
  return (
    <PageShell
      hero
      heroImage="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80"
      eyebrow="Visual Archive"
      title={
        <>
          Project
          <br />
          <span className="text-[#D4C5A9]">Gallery.</span>
        </>
      }
      subtitle="Explore our portfolio organized by project type and design discipline."
    >
      <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <AnimatedSection>
          <GalleryIndex />
        </AnimatedSection>
      </section>
    </PageShell>
  );
}