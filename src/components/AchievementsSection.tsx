import React from "react";
import { CheckCircle2, Compass } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function AchievementsSection() {
  const { achievements } = portfolioConfig;

  return (
    <section id="achievements" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              {achievements.sectionSubtitle}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
              {achievements.sectionTitle}
            </h2>
            <div className="mt-4 h-0.5 w-16 bg-gold-500" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-600">
            <Compass className="h-4 w-4 text-gold-600" aria-hidden="true" />
            <span>Verified Journey Highlights</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-ivory-50 p-6 shadow-xs transition-colors hover:border-gold-500/60"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-600 uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.category}
                  </span>
                  <span className="rounded-full bg-navy-900 px-3 py-0.5 text-[11px] font-semibold text-gold-300">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
