import React from "react";
import { Camera, UserRound } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface ProfilePhotoCardProps {
  variant?: "hero" | "about";
}

export function ProfilePhotoCard({ variant = "hero" }: ProfilePhotoCardProps) {
  const { profilePhoto, displayName, identityLine, motto } = portfolioConfig.personal;
  const isHero = variant === "hero";

  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${
        isHero
          ? "border-gold-500/40 bg-navy-800/80 shadow-2xl"
          : "border-slate-200 bg-ivory-50 shadow-lg"
      }`}
    >
      {/* Subtle corner gold accents */}
      <div className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-gold-500/70" />
      <div className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-gold-500/70" />
      <div className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-gold-500/70" />
      <div className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-gold-500/70" />

      {!profilePhoto.isPlaceholder && profilePhoto.src ? (
        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src={profilePhoto.src}
            alt={profilePhoto.alt}
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={profilePhoto.alt}
          className={`flex aspect-[4/5] w-full flex-col items-center justify-between p-8 text-center ${
            isHero
              ? "bg-gradient-to-b from-navy-800 via-navy-900 to-navy-950 text-white"
              : "bg-gradient-to-b from-slate-100 via-white to-ivory-100 text-navy-900"
          }`}
        >
          <div className="flex w-full items-center justify-between text-[11px] font-semibold tracking-[0.2em] uppercase text-gold-500">
            <span>{profilePhoto.placeholderLabel}</span>
            <span>AP</span>
          </div>

          <div className="my-auto flex flex-col items-center">
            <div
              className={`flex h-28 w-28 items-center justify-center rounded-full border-2 ${
                isHero
                  ? "border-gold-500/60 bg-navy-800/90 text-gold-400"
                  : "border-gold-600/40 bg-white text-navy-800 shadow-sm"
              }`}
            >
              <UserRound className="h-14 w-14 stroke-[1.4]" aria-hidden="true" />
            </div>

            <p
              className={`mt-6 font-serif text-2xl font-bold tracking-wider uppercase ${
                isHero ? "text-white" : "text-navy-900"
              }`}
            >
              {displayName}
            </p>
            <p
              className={`mt-1.5 max-w-xs text-xs font-medium leading-relaxed ${
                isHero ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {identityLine}
            </p>

            <div
              className={`mt-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium ${
                isHero
                  ? "border-gold-500/40 bg-navy-950/60 text-gold-300"
                  : "border-slate-300 bg-white text-slate-600"
              }`}
            >
              <Camera className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
              <span>{profilePhoto.replaceHint}</span>
            </div>
          </div>

          <div
            className={`w-full border-t pt-4 text-xs font-medium tracking-widest uppercase ${
              isHero
                ? "border-gold-500/25 text-gold-400"
                : "border-slate-200 text-gold-600"
            }`}
          >
            {motto}
          </div>
        </div>
      )}
    </div>
  );
}
