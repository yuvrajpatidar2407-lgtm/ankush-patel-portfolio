import React from "react";
import {
  Landmark,
  Scale,
  BookOpenCheck,
  FileText,
  Gavel,
  Briefcase,
  Building2,
  ScrollText,
  ShieldAlert,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const areaIcons = [
  Gavel,
  Scale,
  Building2,
  Landmark,
  BookOpenCheck,
  FileText,
  Briefcase,
  ScrollText,
];

export function LegalJourneySection() {
  const { legalJourney } = portfolioConfig;

  return (
    <section id="legal-journey" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
            {legalJourney.sectionSubtitle}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-wide text-navy-900 uppercase sm:text-4xl">
            {legalJourney.sectionTitle}
          </h2>
          <div className="mt-4 h-0.5 w-16 bg-gold-500" />
          <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
            {legalJourney.intro}
          </p>
        </div>

        {/* Transparent Professional Status Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-navy-900/15 bg-ivory-100 px-5 py-4 text-sm text-navy-900">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
            aria-hidden="true"
          />
          <p className="font-medium">{legalJourney.roleDisclosure}</p>
        </div>

        {/* Courts Exposure + Editorial Photography */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h3 className="font-serif text-2xl font-bold text-navy-900">
              Courtroom Exposure Under Senior Legal Professionals
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Observing real courtroom advocacy, procedural compliance, and chamber preparation across three key tiers of the judiciary in Delhi:
            </p>
            <div className="space-y-4 pt-2">
              {legalJourney.courts.map((court) => (
                <div
                  key={court.name}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-gold-500/60 hover:bg-white"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                    <Landmark className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-navy-900">
                      {court.name}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {court.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            {legalJourney.featuredVisuals.map((visual) => (
              <figure
                key={visual.src}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-navy-900 shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={visual.src}
                    alt={visual.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t border-gold-500/30 bg-navy-900 px-4 py-3 text-xs font-semibold tracking-wider text-gold-400 uppercase">
                  {visual.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Areas of Legal Interest */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">
                Core Focus Domains
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Areas of Legal Interest
              </h3>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {legalJourney.areasOfInterest.map((area, index) => {
              const Icon = areaIcons[index] ?? Scale;
              return (
                <div
                  key={area.name}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold-500/70 hover:shadow-md"
                >
                  <Icon className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  <h4 className="mt-3 font-serif text-xl font-bold text-navy-900">
                    {area.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {area.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Learning Experience Pillars */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">
            Hands-On Formation
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
            Practical Learning Experience
          </h3>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {legalJourney.learningPillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <span className="font-serif text-lg font-bold text-gold-600">
                  0{index + 1}
                </span>
                <h4 className="mt-1.5 text-base font-bold text-navy-900">
                  {pillar.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
