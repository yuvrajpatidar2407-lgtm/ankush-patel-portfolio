import React from "react";
import {
  Users,
  Sprout,
  Home,
  GraduationCap,
  FileSpreadsheet,
  Landmark,
  Megaphone,
  Handshake,
  Sparkles,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const pillarIcons = [
  Users,
  Sprout,
  Home,
  GraduationCap,
  FileSpreadsheet,
  Landmark,
  Megaphone,
  Handshake,
];

export function LeadershipAndVisionSection() {
  const { leadership, vision } = portfolioConfig;

  return (
    <>
      {/* Leadership & Social Engagement */}
      <section id="leadership" className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              {leadership.sectionSubtitle}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-wide text-navy-900 uppercase sm:text-4xl">
              {leadership.sectionTitle}
            </h2>
            <div className="mt-4 h-0.5 w-16 bg-gold-500" />
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              {leadership.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index] ?? Users;
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold-500/70 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Width Vision Banner */}
      <section
        id="vision"
        className="relative overflow-hidden border-y border-gold-500/35 bg-navy-950 py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, rgba(197, 160, 89, 0.25), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-900 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-gold-400 uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Guiding National Commitment</span>
          </div>

          <h2 className="mt-6 font-serif text-3xl font-bold tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
            {vision.mainStatement}
          </h2>

          <div className="mx-auto my-7 h-px w-28 bg-gold-500" />

          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            {vision.supportingStatement}
          </p>
        </div>
      </section>
    </>
  );
}
