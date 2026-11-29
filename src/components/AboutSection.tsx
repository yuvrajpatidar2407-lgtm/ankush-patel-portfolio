import React from "react";
import { MapPin, Compass, GraduationCap, HeartHandshake } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { ProfilePhotoCard } from "./ProfilePhotoCard";

export function AboutSection() {
  const { about } = portfolioConfig;

  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <ProfilePhotoCard variant="about" />
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5"
                >
                  <p className="text-[11px] font-semibold tracking-wider text-gold-600 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy-900">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Biography Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              {about.sectionSubtitle}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
              {about.sectionTitle}
            </h2>
            <div className="mt-4 h-0.5 w-16 bg-gold-500" />

            <p className="mt-6 font-serif text-xl font-semibold leading-relaxed text-navy-800 sm:text-2xl">
              {about.lead}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Rural Roots</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Grounded in Banjari village, Khandwa district, Madhya Pradesh.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GraduationCap
                  className="mt-1 h-5 w-5 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Legal Studies</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Pursuing LL.B. at Sage University with practical Delhi exposure.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HeartHandshake
                  className="mt-1 h-5 w-5 shrink-0 text-gold-600"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Public Purpose</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Dedicated to justice, youth leadership, and farmers&apos; welfare.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-lg border border-gold-500/30 bg-gold-100/50 px-5 py-4">
              <Compass className="h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
              <p className="text-sm font-medium text-navy-900">
                {portfolioConfig.personal.familyBackground}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
