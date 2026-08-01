"use client";

import Image from "next/image";
import { site } from "@/site.config";
import { expertise, highlights } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "../Reveal";
import { Icon } from "../Icons";
import Backdrop from "../Backdrop";

export default function About() {
  return (
    <section id="about" className="cv-auto relative py-24 lg:py-32">
      <Backdrop variant="soft" />
      <div className="mx-auto max-w-6xl px-5 lg:px-6">
        <Reveal>
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-walnut-400">
            <span className="h-px w-8 bg-walnut-300" />
            {site.doctor.role}
          </p>
        </Reveal>

        {/* ============ DESKTOP ============ */}
        <div className="hidden gap-14 lg:grid lg:grid-cols-[minmax(0,320px)_1fr]">
          <Reveal className="relative">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-[1.75rem] shadow-lift">
                <Image
                  src={site.doctor.photo}
                  alt={site.doctor.name}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
                <div className="glass-dark absolute inset-x-3 bottom-3 rounded-2xl p-4 text-cream">
                  <p className="font-display text-xl font-semibold tracking-tight">
                    {site.doctor.name}
                  </p>
                  <p className="text-sm text-cream/80">{site.doctor.title}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink">
                Evidence-based care, built around you.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {site.doctor.name} pairs clinical neuroscience with genuine
                warmth. Every session is a private, secure video consultation -
                premium care, wherever you are.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass-card mt-8 rounded-3xl p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-walnut-400">
                  Qualifications
                </p>
                <p className="mt-2 text-lg font-medium text-ink">
                  {site.doctor.credentials}
                </p>
              </div>
            </Reveal>

            <Stagger className="mt-6 grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <StaggerItem
                  key={h}
                  className="glass-card flex items-center gap-3 rounded-2xl p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist-200 text-mist-500">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-ink-soft">{h}</span>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1}>
              <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-walnut-400">
                Areas of expertise
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {expertise.map((e) => (
                  <span
                    key={e}
                    className="glass rounded-full px-4 py-2 text-sm text-ink-soft"
                  >
                    {e}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* ============ MOBILE ============ */}
        <div className="lg:hidden">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink">
              Evidence-based care, built around you.
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="relative mt-7 overflow-hidden rounded-[1.75rem] shadow-lift">
              <Image
                src={site.doctor.photo}
                alt={site.doctor.name}
                width={640}
                height={800}
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="glass-dark absolute inset-x-4 bottom-4 rounded-2xl p-4 text-cream">
                <p className="font-display text-xl font-semibold tracking-tight">
                  {site.doctor.name}
                </p>
                <p className="text-sm text-cream/80">{site.doctor.title}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              {site.doctor.name} pairs clinical neuroscience with genuine warmth -
              every session a private, secure video call.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-card mt-6 rounded-3xl p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-walnut-400">
                Qualifications
              </p>
              <p className="mt-1.5 text-base font-medium text-ink">
                {site.doctor.credentials}
              </p>
            </div>
          </Reveal>

          <div className="mt-4 grid grid-cols-1 gap-2.5">
            {highlights.map((h) => (
              <div
                key={h}
                className="glass-card flex items-center gap-3 rounded-2xl p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist-200 text-mist-500">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-ink-soft">{h}</span>
              </div>
            ))}
          </div>

          <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5">
            {expertise.map((e) => (
              <span
                key={e}
                className="glass shrink-0 rounded-full px-4 py-2 text-sm text-ink-soft"
              >
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
