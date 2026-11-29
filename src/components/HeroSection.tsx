import React from "react";
import { ArrowRight, MapPin, ShieldCheck, MessageSquare } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { ProfilePhotoCard } from "./ProfilePhotoCard";

export function HeroSection() {
  const { personal } = portfolioConfig;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-900 text-white"
    >
      {/* Subtle architectural line accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(197, 160, 89, 0.28), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Column — Editorial Identity */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-800/80 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-400 uppercase">
            <span>{personal.motto}</span>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold tracking-[0.26em] text-gold-400 uppercase sm:text-sm">
              Official Digital Identity
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold tracking-wide text-white uppercase sm:text-5xl lg:text-6xl">
              {personal.displayName}
            </h1>
            <p className="mt-3 text-base font-medium text-slate-200 sm:text-lg">
              {personal.identityLine}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-300">
              <MapPin className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <span>{personal.originSummary}</span>
            </p>
          </div>

          <div className="my-8 h-px w-24 bg-gold-500" />

          <blockquote className="font-serif text-2xl font-semibold leading-snug text-gold-100 sm:text-3xl">
            &ldquo;{personal.headline}&rdquo;
          </blockquote>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {personal.supportingDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#legal-journey"
              className="inline-flex items-center gap-2.5 rounded-md bg-gold-500 px-6 py-3.5 text-sm font-semibold tracking-wide text-navy-950 shadow-md transition-all hover:bg-gold-400 focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 focus:ring-offset-navy-900 focus:outline-none"
            >
              <span>Explore My Journey</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#connect"
              className="inline-flex items-center gap-2.5 rounded-md border border-gold-500/60 bg-navy-800/60 px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-all hover:border-gold-400 hover:bg-navy-800 focus:ring-2 focus:ring-gold-400 focus:ring-offset-2 focus:ring-offset-navy-900 focus:outline-none"
            >
              <MessageSquare className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>Connect With Me</span>
            </a>
          </div>

          <div className="mt-8 flex items-start gap-2.5 rounded-lg border border-navy-700/80 bg-navy-950/50 p-3.5 text-xs leading-relaxed text-slate-300">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
              aria-hidden="true"
            />
            <span>{personal.roleClarification}</span>
          </div>
        </div>

        {/* Right Column — Profile Photograph Placeholder */}
        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md">
          <ProfilePhotoCard variant="hero" />
        </div>
      </div>
    </section>
  );
}
