// location: components/gallery/GalleryGrid.jsx

import React from "react";
import ClientImg from "../ClientImg";

export default function GalleryGrid({ items = [], columns = 3, onItemClick }) {
  const gridClass = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  }[columns] || "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid ${gridClass} gap-4 md:gap-6`}>
      {items.map((item, idx) => (
        <div
          key={item.id || idx}
          className="group relative overflow-hidden cursor-pointer"
          onClick={() => onItemClick?.(idx)}
        >
          <div className="aspect-[4/3] overflow-hidden bg-[#E5DED4]">
            {item.type === "video" ? (
              <video
                src={item.src}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                muted
                loop
                playsInline
                poster={item.poster}
              />
            ) : (
              <ClientImg
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            )}
            <div className="absolute inset-0 bg-[#1F2E23]/0 group-hover:bg-[#1F2E23]/40 transition-all duration-500" />
          </div>
          {item.caption && (
            <p className="mt-3 text-xs font-sans-clean text-[#1F2E23]/50">
              {item.caption}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}