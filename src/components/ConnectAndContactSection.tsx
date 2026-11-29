"use client";

import React, { useState } from "react";
import {
  MapPin,
  Mail,
  ExternalLink,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SocialBrandIcon } from "./SocialIcons";

export function ConnectAndContactSection() {
  const activeChannels = portfolioConfig.socialLinks.filter(
    (link) => link.url.trim().length > 0
  );

  const linkedin = activeChannels.find((c) => c.id === "linkedin");
  const instagram = activeChannels.find((c) => c.id === "instagram");
  const whatsapp = activeChannels.find((c) => c.id === "whatsapp");
  const email = activeChannels.find((c) => c.id === "email");

  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [composed, setComposed] = useState(false);

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Enquiry from ${senderName.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Hello Ankush,\n\n${message.trim()}\n\nRegards,\n${senderName.trim() || "Visitor"}`
    );
    setComposed(true);
    window.location.href = `mailto:${portfolioConfig.contact.emailAddress}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <>
      {/* CONNECT WITH ME */}
      <section id="connect" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              Official Digital Channels
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-wide text-navy-900 uppercase sm:text-4xl">
              CONNECT WITH ME
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-gold-500" />
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Follow my academic legal journey, public discourse, and community updates across verified profiles, or reach out directly.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:-translate-y-0.5 hover:border-gold-500 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                  <SocialBrandIcon id={channel.id} className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-navy-900">
                      {channel.label}
                    </h3>
                    {channel.external ? (
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-gold-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-gold-600"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {channel.subtitle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Direct Contact Card */}
            <div className="flex flex-col justify-between rounded-2xl bg-navy-900 p-8 text-white shadow-xl sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-gold-400 uppercase">
                  Direct Contact
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold tracking-wide uppercase">
                  {portfolioConfig.personal.displayName}
                </h2>
                <p className="mt-2 text-sm font-medium text-gold-200">
                  {portfolioConfig.personal.identityLine}
                </p>

                <div className="my-6 h-px w-16 bg-gold-500" />

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Location
                      </p>
                      <p className="mt-0.5 font-medium text-white">
                        {portfolioConfig.contact.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${portfolioConfig.contact.emailAddress}`}
                        className="mt-0.5 inline-block font-medium text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-200"
                      >
                        {portfolioConfig.contact.emailAddress}
                      </a>
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-xs leading-relaxed text-slate-300">
                  {portfolioConfig.contact.availabilityNote}
                </p>
              </div>

              {/* Action Buttons: WhatsApp, Email, LinkedIn, Instagram */}
              <div className="mt-8 grid grid-cols-2 gap-3">
                {whatsapp && (
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-3 text-xs font-bold text-navy-950 transition-colors hover:bg-gold-400"
                  >
                    <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                )}

                {email && (
                  <a
                    href={email.url}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gold-500/50 bg-navy-800 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-navy-700"
                  >
                    <SocialBrandIcon id="email" className="h-4 w-4 text-gold-400" />
                    <span>Email</span>
                  </a>
                )}

                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-700 bg-navy-800/70 px-4 py-3 text-xs font-semibold text-slate-100 transition-colors hover:border-gold-500/60 hover:bg-navy-800"
                  >
                    <SocialBrandIcon id="linkedin" className="h-4 w-4 text-gold-400" />
                    <span>LinkedIn</span>
                  </a>
                )}

                {instagram && (
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-700 bg-navy-800/70 px-4 py-3 text-xs font-semibold text-slate-100 transition-colors hover:border-gold-500/60 hover:bg-navy-800"
                  >
                    <SocialBrandIcon id="instagram" className="h-4 w-4 text-gold-400" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>

            {/* Professional Enquiry Composer */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-gold-600 uppercase">
                Professional Enquiries
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-navy-900 sm:text-3xl">
                Send a Direct Message
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Compose a message below to open your email application addressed directly to{" "}
                <span className="font-medium text-navy-900">
                  {portfolioConfig.contact.emailAddress}
                </span>
                .
              </p>

              <form onSubmit={handleComposeSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider text-navy-800 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Full Name"
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold tracking-wider text-navy-800 uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Legal Internship / Youth Forum / Enquiry"
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wider text-navy-800 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus:ring-2 focus:ring-gold-500 focus:outline-none"
                  >
                    <Send className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </button>

                  {composed && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Email draft prepared for {portfolioConfig.contact.emailAddress}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
