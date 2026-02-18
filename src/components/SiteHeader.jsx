// location: components/SiteHeader.jsx

import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, ArrowUpRight, ChevronDown } from "lucide-react";
import { NAV, ROUTES } from "./utils/routes";

export default function SiteHeader({ currentPageName }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const headerRef = useRef(null);
  const location = useLocation();
  const isHome = currentPageName === "Home";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  const toggleDropdown = (label) => {
    setOpenMenu(openMenu === label ? null : label);
  };

  const headerBg = scrolled || !isHome
    ? "bg-[#F5F0EA]/95 backdrop-blur-md shadow-sm"
    : "bg-transparent";
  const textColor = scrolled || !isHome ? "text-[#1F2E23]" : "text-white";

  return (
    <>
      <header 
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link to={ROUTES.home} className="relative z-10">
              <div className={`transition-colors duration-500 ${textColor}`}>
                <span className="font-serif-display text-2xl md:text-3xl font-light tracking-tight">
                  ELI
                </span>
                <span className="block text-[9px] tracking-[0.35em] uppercase font-sans-clean font-medium -mt-1">
                  Land Design
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((item) => (
                <div key={item.label} className="relative">
                  {item.children ? (
                    <>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        aria-expanded={openMenu === item.label}
                        aria-haspopup="menu"
                        className={`flex items-center gap-1 px-5 py-2 text-[12px] tracking-[0.18em] uppercase font-sans-clean font-medium transition-all duration-300 ${textColor} hover:opacity-60`}
                      >
                        {item.label}
                        <ChevronDown className={`w-3 h-3 transition-transform ${openMenu === item.label ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {openMenu === item.label && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            role="menu"
                            className="absolute top-full left-0 mt-2 min-w-[200px] bg-[#F5F0EA] shadow-lg border border-[#1F2E23]/10 py-2"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.href}
                                role="menuitem"
                                onClick={() => setOpenMenu(null)}
                                className="block px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase font-sans-clean font-medium text-[#1F2E23] hover:bg-[#1F2E23]/5 transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      className={`relative px-5 py-2 text-[12px] tracking-[0.18em] uppercase font-sans-clean font-medium transition-all duration-300 ${textColor} hover:opacity-60 group`}
                    >
                      {item.label}
                      {location.pathname === item.href && (
                        <motion.div 
                          layoutId="nav-indicator"
                          className={`absolute bottom-0 left-5 right-5 h-px ${scrolled || !isHome ? 'bg-[#1F2E23]' : 'bg-white'}`}
                          transition={{ duration: 0.4 }}
                        />
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4">
              <Link
                to={ROUTES.contact}
                className={`hidden md:flex items-center gap-2 px-6 py-2.5 border text-[11px] tracking-[0.2em] uppercase font-sans-clean font-medium transition-all duration-300 hover:bg-[#1F2E23] hover:text-[#F5F0EA] hover:border-[#1F2E23] ${
                  scrolled || !isHome
                    ? "border-[#1F2E23]/30 text-[#1F2E23]"
                    : "border-white/40 text-white"
                }`}
              >
                Consultation
                <ArrowUpRight className="w-3 h-3" />
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden p-2 transition-colors ${textColor}`}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#1F2E23] flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="text-center"
                >
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="text-[#F5F0EA] font-serif-display text-3xl md:text-4xl font-light tracking-tight hover:opacity-60 transition-opacity flex items-center gap-2"
                      >
                        {item.label}
                        <ChevronDown className={`w-5 h-5 transition-transform ${openMenu === item.label ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {openMenu === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 flex flex-col gap-2"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.href}
                                onClick={() => setMobileOpen(false)}
                                className="text-[#F5F0EA]/70 text-lg font-sans-clean hover:text-[#F5F0EA] transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-[#F5F0EA] font-serif-display text-3xl md:text-4xl font-light tracking-tight hover:opacity-60 transition-opacity"
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 flex flex-col items-center gap-3 text-[#F5F0EA]/50"
            >
              <div className="flex items-center gap-2 text-xs font-sans-clean">
                <Phone className="w-3 h-3" />
                281.259.2610
              </div>
              <div className="flex items-center gap-2 text-xs font-sans-clean">
                <MapPin className="w-3 h-3" />
                The Woodlands, TX
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}