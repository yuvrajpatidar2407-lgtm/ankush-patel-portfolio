import React from "react";
import { Scale } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SocialBrandIcon } from "./SocialIcons";

export function Footer() {
  const activeChannels = portfolioConfig.socialLinks.filter(
    (link) => link.url.trim().length > 0
  );

  return (
    <footer className="border-t border-gold-500/30 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-gold-500/60 bg-navy-900 text-gold-400">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-xl font-bold tracking-wider text-white uppercase">
                  {portfolioConfig.personal.displayName}
                </p>
                <p className="text-xs font-medium text-gold-400">
                  {portfolioConfig.personal.motto}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400">
              {portfolioConfig.personal.roleClarification}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {portfolioConfig.personal.originSummary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
              Portfolio Sections
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-xs">
              {portfolioConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-gold-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
              Official Profiles
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {activeChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  aria-label={channel.label}
                  title={channel.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-800 bg-navy-900 text-slate-200 transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950"
                >
                  <SocialBrandIcon id={channel.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Email:{" "}
              <a
                href={`mailto:${portfolioConfig.contact.emailAddress}`}
                className="text-gold-300 hover:underline"
              >
                {portfolioConfig.contact.emailAddress}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-navy-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {portfolioConfig.personal.fullName}. Official Personal Portfolio.
          </p>
          <p className="text-gold-500/80">
            &ldquo;{portfolioConfig.personal.tagline}&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
