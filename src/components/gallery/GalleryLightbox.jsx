// location: components/gallery/GalleryLightbox.jsx

import React, { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import ClientImg from "../ClientImg";

export default function GalleryLightbox({ open, items = [], startIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  useEffect(() => {
    setCurrentIndex(startIndex);
  }, [startIndex]);

  useEffect(() => {
    if (!open) return;
    
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || items.length === 0) return null;

  const currentItem = items[currentIndex];
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < items.length - 1;

  const handlePrev = () => {
    if (hasPrev) setCurrentIndex(currentIndex - 1);
  };

  const handleNext = () => {
    if (hasNext) setCurrentIndex(currentIndex + 1);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1F2E23]/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 w-12 h-12 border border-[#F5F0EA]/20 flex items-center justify-center text-[#F5F0EA] hover:bg-[#F5F0EA]/10 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Content */}
      <div
        className="relative max-w-7xl w-full px-4 md:px-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          {currentItem.type === "video" ? (
            <video
              src={currentItem.src}
              className="w-full max-h-[80vh] object-contain"
              controls
              autoPlay
            />
          ) : (
            <ClientImg
              src={currentItem.src}
              alt={currentItem.alt}
              className="w-full max-h-[80vh] object-contain"
            />
          )}
        </div>

        {currentItem.caption && (
          <p className="mt-6 text-center text-sm font-sans-clean text-[#F5F0EA]/70">
            {currentItem.caption}
          </p>
        )}

        <div className="mt-4 text-center text-xs font-sans-clean text-[#F5F0EA]/40">
          {currentIndex + 1} / {items.length}
        </div>
      </div>

      {/* Navigation arrows */}
      {hasPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 w-14 h-14 border border-[#F5F0EA]/20 flex items-center justify-center text-[#F5F0EA] hover:bg-[#F5F0EA]/10 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}
      {hasNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 w-14 h-14 border border-[#F5F0EA]/20 flex items-center justify-center text-[#F5F0EA] hover:bg-[#F5F0EA]/10 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}