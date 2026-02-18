import React from "react";
import { Link } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import { ROUTES } from "@/components/utils/routes";

function SiteFooter() {
  return (
    <footer className="bg-[#1F2E23] text-[#F5F0EA] relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#F5F0EA]/20 to-transparent" />
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="mb-8">
              <span className="font-serif-display text-4xl font-light tracking-tight">ELI</span>
              <span className="block text-[10px] tracking-[0.35em] uppercase font-sans-clean font-medium mt-1 text-[#F5F0EA]/60">
                Land Design
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#F5F0EA]/50 font-sans-clean max-w-xs">
              Creating inspired outdoor environments grounded in informed design and executed with meticulous attention to detail since 1997.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-sans-clean font-semibold text-[#F5F0EA]/40 mb-6">
              Navigate
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", href: ROUTES.home },
                { label: "About", href: ROUTES.about },
                { label: "Design", href: ROUTES.design },
                { label: "Construction", href: ROUTES.construction },
                { label: "Projects", href: ROUTES.projects },
                { label: "Contact", href: ROUTES.contact },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-sans-clean text-[#F5F0EA]/70 hover:text-[#F5F0EA] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-sans-clean font-semibold text-[#F5F0EA]/40 mb-6">
              Services
            </h4>
            <div className="flex flex-col gap-3 text-sm font-sans-clean text-[#F5F0EA]/70">
              <span>Landscape Architecture</span>
              <span>Landscape Construction</span>
              <span>Land Planning</span>
              <span>Site Analysis</span>
              <span>Hardscape Design</span>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-sans-clean font-semibold text-[#F5F0EA]/40 mb-6">
              Contact
            </h4>
            <div className="flex flex-col gap-4 text-sm font-sans-clean text-[#F5F0EA]/70">
              <div>
                <div className="text-[#F5F0EA]/40 text-xs mb-1">Phone</div>
                281.259.2610
              </div>
              <div>
                <div className="text-[#F5F0EA]/40 text-xs mb-1">Address</div>
                P.O. Box 131264<br />
                The Woodlands, TX 77393
              </div>
              <div>
                <div className="text-[#F5F0EA]/40 text-xs mb-1">Email</div>
                chris@elilanddesign.com
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-20 pt-8 border-t border-[#F5F0EA]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-sans-clean text-[#F5F0EA]/30">
            © {new Date().getFullYear()} E.L.I. Land Design LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="https://www.houzz.com/pro/elilanddesign/eli-land-design-llc" target="_blank" rel="noopener noreferrer" className="text-xs font-sans-clean text-[#F5F0EA]/30 hover:text-[#F5F0EA]/60 transition-colors">
              Houzz
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-xs font-sans-clean text-[#F5F0EA]/30 hover:text-[#F5F0EA]/60 transition-colors">
              Instagram
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-xs font-sans-clean text-[#F5F0EA]/30 hover:text-[#F5F0EA]/60 transition-colors">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <div className="min-h-screen bg-[#F5F0EA]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
      `}</style>
      <SiteHeader currentPageName={currentPageName} />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}