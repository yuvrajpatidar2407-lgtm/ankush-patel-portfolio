import React from "react";
import { Mic2, Landmark, Camera, Newspaper, Users, MessageSquareQuote } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function YuvaSansadSection() {
  const { yuvaSansad } = portfolioConfig;

  return (
    <section id="yuva-sansad" className="bg-navy-900 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-800 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-400 uppercase">
            <Mic2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{yuvaSansad.eyebrow}</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
            {yuvaSansad.sectionTitle}
          </h2>
          <div className="mt-4 h-0.5 w-20 bg-gold-500" />
        </div>

        {/* Highlight Split Card */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-gold-500/35 bg-navy-800/70 p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-gold-500 px-3 py-1 text-xs font-bold tracking-wide text-navy-950 uppercase">
                  {yuvaSansad.event}
                </span>
                <span className="rounded-md border border-gold-500/40 px-3 py-1 text-xs font-semibold text-gold-300">
                  {yuvaSansad.role}
                </span>
              </div>

              <div className="mt-6 rounded-xl border-l-4 border-gold-500 bg-navy-950/70 p-5">
                <p className="text-xs font-semibold tracking-widest text-gold-400 uppercase">
                  Parliamentary Debate Topic
                </p>
                <p className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                  &ldquo;{yuvaSansad.debateTopic}&rdquo;
                </p>
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-200">
                {yuvaSansad.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {yuvaSansad.editorialNote}
              </p>
            </div>

            {/* Key Themes Discussed */}
            <div className="mt-8 border-t border-navy-700 pt-6">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
                Key Policy & Social Issues Addressed
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {yuvaSansad.topicsDiscussed.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-gold-500/30 bg-navy-900/90 px-3.5 py-2 text-xs font-medium text-slate-100"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Parliamentary Chamber Visual */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-gold-500/35 bg-navy-950 lg:col-span-5">
            <div className="relative flex-1 overflow-hidden">
              <img
                src={yuvaSansad.chamberVisual.src}
                alt={yuvaSansad.chamberVisual.alt}
                className="h-full min-h-[280px] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-transparent p-6">
                <p className="text-xs font-semibold tracking-widest text-gold-400 uppercase">
                  Democratic Participation
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-white">
                  {yuvaSansad.chamberVisual.caption}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-navy-800 border-t border-navy-800 bg-navy-900/90 text-center">
              <div className="p-4">
                <Landmark className="mx-auto h-4 w-4 text-gold-400" aria-hidden="true" />
                <p className="mt-1.5 text-xs font-semibold text-white">Debate</p>
                <p className="text-[11px] text-slate-400">Opposition Bench</p>
              </div>
              <div className="p-4">
                <MessageSquareQuote
                  className="mx-auto h-4 w-4 text-gold-400"
                  aria-hidden="true"
                />
                <p className="mt-1.5 text-xs font-semibold text-white">8 Themes</p>
                <p className="text-[11px] text-slate-400">Public Policy</p>
              </div>
              <div className="p-4">
                <Users className="mx-auto h-4 w-4 text-gold-400" aria-hidden="true" />
                <p className="mt-1.5 text-xs font-semibold text-white">Youth Voice</p>
                <p className="text-[11px] text-slate-400">Madhya Pradesh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Yuva Sansad Editable Photo Gallery */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
                Editable Photo Collection
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
                Yuva Sansad 2026 — Moments & Media Coverage
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Replace any placeholder in <code className="text-gold-300">src/config/portfolio.ts</code>
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {yuvaSansad.galleryPlaceholders.map((slot, idx) => (
              <div
                key={slot.id}
                className="flex flex-col overflow-hidden rounded-xl border border-navy-700 bg-navy-800/60"
              >
                {slot.imageSrc && !slot.isPlaceholder ? (
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={slot.imageSrc}
                      alt={slot.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative flex aspect-[4/3] flex-col items-center justify-center bg-navy-950/70 p-4 text-center">
                    {slot.imageSrc && (
                      <img
                        src={slot.imageSrc}
                        alt={slot.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-25"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center">
                      {idx === 2 ? (
                        <Newspaper
                          className="h-7 w-7 text-gold-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Camera
                          className="h-7 w-7 text-gold-400"
                          aria-hidden="true"
                        />
                      )}
                      <span className="mt-2 rounded-full border border-gold-500/40 bg-navy-900/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-gold-300 uppercase">
                        Photo Placeholder
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] font-semibold text-gold-400">
                      {slot.date}
                    </p>
                    <h4 className="mt-1 text-sm font-bold text-white">
                      {slot.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {slot.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
