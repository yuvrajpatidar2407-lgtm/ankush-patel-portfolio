import React from "react";
import { GraduationCap, Atom, BookOpen } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const stageIcons = [GraduationCap, Atom, BookOpen];

export function EducationSection() {
  const { education } = portfolioConfig;

  return (
    <section id="education" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
            {education.sectionSubtitle}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            {education.sectionTitle}
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-gold-500" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-14 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-6 before:w-0.5 before:bg-slate-200 md:before:left-1/2 md:before:-translate-x-px">
          {education.items.map((item, index) => {
            const Icon = stageIcons[index] ?? GraduationCap;
            const isLeft = index % 2 === 0;

            return (
              <div
                key={item.degree}
                className="relative flex items-start md:justify-between"
              >
                {/* Timeline node */}
                <div className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-500 bg-navy-900 text-gold-400 shadow-md md:left-1/2 md:-translate-x-1/2">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                {/* Card */}
                <div
                  className={`ml-16 w-full md:ml-0 md:w-[calc(50%-2.5rem)] ${
                    isLeft ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-gold-600 uppercase">
                        {item.stage}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                          item.status === "Currently Pursuing"
                            ? "bg-navy-900 text-gold-400"
                            : "bg-slate-100 text-navy-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-bold text-navy-900">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-navy-700">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
