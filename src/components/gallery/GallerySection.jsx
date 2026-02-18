// location: components/gallery/GallerySection.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GalleryGrid from "./GalleryGrid";
import GalleryLightbox from "./GalleryLightbox";
import { getCollectionById, getItemsByTag, getItemsByTags, getFeaturedItems } from "./types";
import { createGalleryUrl } from "../utils/routes";

export default function GallerySection({
  collectionId,
  tag,
  tags,
  itemIds,
  featuredOnly = false,
  limit,
  title,
  subtitle,
  ctaLabel = "View Full Gallery",
  ctaHref,
  columns = 3,
  className = "",
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  let items = [];
  let collection = null;

  if (collectionId) {
    collection = getCollectionById(collectionId);
    items = collection?.items || [];
  } else if (tags && Array.isArray(tags)) {
    items = getItemsByTags(tags, limit);
  } else if (tag) {
    items = getItemsByTag(tag, limit);
  } else if (featuredOnly) {
    items = getFeaturedItems(limit);
  } else if (itemIds) {
    // Custom item selection (implement if needed)
    items = [];
  }

  if (limit && items.length > limit) {
    items = items.slice(0, limit);
  }

  const handleItemClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const finalCtaHref = ctaHref || (collectionId ? createGalleryUrl(collectionId) : null);

  return (
    <section className={`py-16 md:py-24 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-12">
          {title && (
            <h2 className="font-serif-display text-[#1F2E23] text-3xl md:text-4xl font-light mb-3">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-[#1F2E23]/60 font-sans-clean text-sm md:text-base">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <GalleryGrid items={items} columns={columns} onItemClick={handleItemClick} />

      {finalCtaHref && (
        <div className="mt-12 text-center">
          <Link
            to={finalCtaHref}
            className="group inline-flex items-center gap-3 text-[12px] tracking-[0.2em] uppercase font-sans-clean font-medium text-[#1F2E23] hover:text-[#6B7F5E] transition-colors"
          >
            {ctaLabel}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}

      <GalleryLightbox
        open={lightboxOpen}
        items={items}
        startIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}