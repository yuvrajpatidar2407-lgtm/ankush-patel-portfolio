"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Scale } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionIds = portfolioConfig.navigation.map((n) => n.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-navy-800/40 bg-navy-900 text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Ankush Patel Home"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
              scrolled
                ? "border-gold-500/60 bg-navy-900 text-gold-400"
                : "border-gold-500/70 bg-navy-800 text-gold-400"
            }`}
          >
            <Scale className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span
              className={`font-serif text-lg font-bold tracking-wider uppercase leading-none ${
                scrolled ? "text-navy-900" : "text-white"
              }`}
            >
              {portfolioConfig.personal.displayName}
            </span>
            <span
              className={`mt-1 text-[11px] font-medium tracking-widest uppercase ${
                scrolled ? "text-gold-600" : "text-gold-400"
              }`}
            >
              Official Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {portfolioConfig.navigation.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? scrolled
                      ? "bg-navy-900 text-gold-400"
                      : "bg-navy-800 text-gold-400"
                    : scrolled
                      ? "text-navy-800 hover:bg-slate-100 hover:text-navy-900"
                      : "text-slate-200 hover:bg-navy-800/70 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`inline-flex items-center justify-center rounded-md p-2 transition-colors lg:hidden ${
            scrolled
              ? "text-navy-900 hover:bg-slate-100"
              : "text-white hover:bg-navy-800"
          }`}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className={`border-t px-4 py-3 lg:hidden ${
            scrolled
              ? "border-slate-200 bg-white text-navy-900"
              : "border-navy-800 bg-navy-900 text-white"
          }`}
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {portfolioConfig.navigation.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-gold-500 text-navy-950 font-semibold"
                      : scrolled
                        ? "text-navy-800 hover:bg-slate-100"
                        : "text-slate-200 hover:bg-navy-800"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
