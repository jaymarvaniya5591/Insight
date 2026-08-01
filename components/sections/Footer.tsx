"use client";

import { site } from "@/site.config";
import { nav } from "@/lib/content";
import { Reveal } from "../Reveal";
import { Icon } from "../Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(30rem 20rem at 0% 0%, rgba(100,137,163,0.5), transparent 60%), radial-gradient(28rem 20rem at 100% 100%, rgba(176,139,111,0.45), transparent 60%)",
        }}
      />

      {/* Big CTA band */}
      <div className="relative mx-auto max-w-6xl px-5 pt-20 lg:px-6 lg:pt-28">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight lg:text-6xl">
              You don&apos;t have to carry it alone.
            </h2>
            <a
              href="#booking"
              className="group flex items-center gap-2 rounded-full bg-cream px-7 py-4 text-base font-semibold text-ink transition-all hover:bg-mist-200"
            >
              Book a time
              <Icon
                name="arrow"
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </Reveal>

        {/* Wordmark */}
        <div className="relative py-14">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-mist-400" />
                <span className="font-display text-2xl font-semibold tracking-tight">
                  {site.clinicName}
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
                {site.tagline}. Confidential online consultations with{" "}
                {site.doctor.name} - {site.doctor.title}.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-cream/50">
                Explore
              </p>
              <ul className="mt-4 space-y-3">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      className="text-cream/80 transition-colors hover:text-cream"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-cream/50">
                Get in touch
              </p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-2 text-cream/80 transition-colors hover:text-cream"
                  >
                    <Icon name="phone" className="h-4 w-4" />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={site.whatsappHref}
                    className="flex items-center gap-2 text-cream/80 transition-colors hover:text-cream"
                  >
                    <Icon name="whatsapp" className="h-4 w-4" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="text-cream/80 transition-colors hover:text-cream"
                  >
                    {site.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Wordmark - tasteful, spaced, never clipped */}
        <div className="pointer-events-none select-none pb-6 pt-4 text-center">
          <span className="font-display text-6xl font-semibold leading-none tracking-tight text-white/10 sm:text-7xl lg:text-8xl">
            {site.clinicName}
          </span>
        </div>

        <div className="relative flex flex-col items-center justify-between gap-3 border-t border-white/10 py-8 text-xs text-cream/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.clinicName}. All rights
            reserved.
          </p>
          <p className="max-w-md text-center sm:text-right">
            This website is for information only and is not a substitute for
            emergency care. In a crisis, contact local emergency services.
          </p>
        </div>
      </div>
    </footer>
  );
}
