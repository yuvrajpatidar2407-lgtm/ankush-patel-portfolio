"use client";

import React, { useState } from "react";
import { Camera, Calendar, X, Maximize2 } from "lucide-react";
import {
  portfolioConfig,
  type GalleryCategory,
  type GalleryItem,
} from "@/config/portfolio";

export function GallerySection() {
  const { gallery } = portfolioConfig;
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    selectedCategory === "All"
      ? gallery.items
      : gallery.items.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
            Visual Documentation
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            {gallery.sectionTitle}
          </h2>
          <div className="mt-4 h-0.5 w-16 bg-gold-500" />
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {gallery.sectionSubtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Gallery categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === "All"
                ? "bg-navy-900 text-gold-400 shadow-xs"
                : "border border-slate-200 bg-white text-navy-800 hover:border-gold-500"
            }`}
          >
            All Categories ({gallery.items.length})
          </button>

          {gallery.categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-navy-900 text-gold-400 shadow-xs"
                  : "border border-slate-200 bg-white text-navy-800 hover:border-gold-500"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold-500/70 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-navy-900 text-left focus:outline-none"
                aria-label={`View ${item.title}`}
              >
                {item.imageSrc ? (
                  <>
                    <img
                      src={item.imageSrc}
                      alt={item.alt}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        item.isPlaceholder ? "opacity-80" : "opacity-100"
                      }`}
                    />
                    {item.isPlaceholder && (
                      <span className="absolute top-3 left-3 rounded-full border border-gold-500/50 bg-navy-950/85 px-3 py-1 text-[10px] font-semibold tracking-wider text-gold-300 uppercase">
                        Editable Placeholder
                      </span>
                    )}
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-6 text-center text-white">
                    <Camera className="h-9 w-9 text-gold-400" aria-hidden="true" />
                    <span className="mt-3 rounded-full border border-gold-500/40 bg-navy-900/90 px-3 py-1 text-[10px] font-semibold tracking-widest text-gold-300 uppercase">
                      {item.category} Placeholder
                    </span>
                    <span className="mt-2 text-xs text-slate-300">
                      Add photo path in src/config/portfolio.ts
                    </span>
                  </div>
                )}

                <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="tracking-wider text-gold-600 uppercase">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gold-500/40 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-navy-900/90 text-white hover:bg-navy-800"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-navy-900">
              {activeItem.imageSrc ? (
                <img
                  src={activeItem.imageSrc}
                  alt={activeItem.alt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
                  <Camera className="h-12 w-12 text-gold-400" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-gold-300">
                    {activeItem.category} — Editable Photo Slot
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Place your photo inside public/images/ and update imageSrc in src/config/portfolio.ts
                  </p>
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-gold-600 uppercase">{activeItem.category}</span>
                <span className="text-slate-500">{activeItem.date}</span>
              </div>
              <h3
                id="lightbox-title"
                className="mt-2 font-serif text-2xl font-bold text-navy-900"
              >
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
