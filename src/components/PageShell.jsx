// location: components/PageShell.jsx

import React from "react";

export default function PageShell({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  hero = false,
  heroImage,
  heroOverlay = true,
}) {
  if (hero && heroImage) {
    return (
      <div>
        <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
          <img
            src={heroImage}
            alt={title || "Hero"}
            className="w-full h-full object-cover"
          />
          {heroOverlay && (
            <div className="absolute inset-0 bg-gradient-to-b from-[#1F2E23]/50 to-[#1F2E23]/80" />
          )}
          <div className="absolute inset-0 flex items-end pb-16 md:pb-24 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
            <div>
              {eyebrow && (
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-px bg-[#F5F0EA]/30" />
                  <span className="text-[10px] tracking-[0.35em] uppercase text-[#F5F0EA]/50 font-sans-clean font-semibold">
                    {eyebrow}
                  </span>
                </div>
              )}
              {title && (
                <h1 className="font-serif-display text-[#F5F0EA] text-5xl md:text-7xl font-light leading-[0.95] max-w-2xl">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-[#F5F0EA]/70 font-sans-clean text-base md:text-lg mt-6 max-w-xl">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </section>
        <div className={className}>{children}</div>
      </div>
    );
  }

  return (
    <div className={`py-24 md:py-36 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto ${className}`}>
      {(eyebrow || title || subtitle) && (
        <div className="mb-16 md:mb-20">
          {eyebrow && (
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-[#1F2E23]/30" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#1F2E23]/50 font-sans-clean font-semibold">
                {eyebrow}
              </span>
            </div>
          )}
          {title && (
            <h1 className="font-serif-display text-[#1F2E23] text-4xl md:text-6xl font-light leading-[1.05]">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-[#1F2E23]/60 font-sans-clean text-base md:text-lg mt-6 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}