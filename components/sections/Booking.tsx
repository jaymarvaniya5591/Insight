"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/site.config";
import { faqs } from "@/lib/content";
import { Reveal } from "../Reveal";
import { Icon } from "../Icons";
import Backdrop from "../Backdrop";
import BookingEmbed from "../BookingEmbed";

function AvailabilityCard() {
  return (
    <div className="glass-card rounded-[1.75rem] p-6">
      <div className="flex items-center gap-2 text-mist-500">
        <Icon name="video" className="h-5 w-5" />
        <span className="text-sm font-semibold uppercase tracking-wide">
          {site.availability.mode}
        </span>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {site.availability.daysShort.map((d) => (
          <span
            key={d}
            className="rounded-xl bg-mist-200 px-3.5 py-2 text-sm font-semibold text-mist-500"
          >
            {d}
          </span>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-ink-soft">
        <Icon name="clock" className="h-5 w-5 text-mist-500" />
        {site.availability.hours}
      </p>
      <p className="mt-2 flex items-center gap-2 text-ink-soft">
        <Icon name="video" className="h-5 w-5 text-mist-500" />
        Choose a 30 or 60-minute session
      </p>
      <p className="mt-4 text-sm text-ink-muted">
        Book below and you&apos;ll both get a Google Meet link by email - your
        slot is reserved automatically.
      </p>
    </div>
  );
}

function ContactButtons() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <a
        href={site.phoneHref}
        className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-taupe-800"
      >
        <Icon name="phone" className="h-5 w-5" />
        {site.phone}
      </a>
      <a
        href={site.whatsappHref}
        className="flex items-center justify-center gap-2 rounded-full bg-mist-400 px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mist-500"
      >
        <Icon name="whatsapp" className="h-5 w-5" />
        WhatsApp
      </a>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="glass-card overflow-hidden rounded-[1.75rem]">
      {faqs.map((f, i) => (
        <div key={f.q} className={i > 0 ? "border-t border-white/40" : ""}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
          >
            <span className="font-medium text-ink">{f.q}</span>
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-taupe-300 text-lg leading-none text-ink-soft transition-transform ${
                open === i ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft">
                  {f.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function Booking() {
  return (
    <section id="booking" className="cv-auto relative py-24 lg:py-32">
      <Backdrop variant="walnut" />
      <div className="mx-auto max-w-6xl px-5 lg:px-6">
        <Reveal className="text-center lg:text-left">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-walnut-400 lg:flex">
            <span className="hidden h-px w-8 bg-walnut-300 lg:inline-block" />
            Book Your Session
          </p>
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink lg:text-5xl">
            Take the first step, today.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft lg:mx-0">
            Pick a time that suits you. Every session is private and online with{" "}
            {site.doctor.name}.
          </p>
        </Reveal>

        {/* DESKTOP */}
        <div className="mt-12 hidden gap-8 lg:grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-5">
            <Reveal><AvailabilityCard /></Reveal>
            <Reveal delay={0.05}><ContactButtons /></Reveal>
            <Reveal delay={0.1}><Faq /></Reveal>
          </div>
          <Reveal delay={0.1}>
            <BookingEmbed namespace="booking-desktop" />
          </Reveal>
        </div>

        {/* MOBILE */}
        <div className="mt-10 flex flex-col gap-5 lg:hidden">
          <Reveal><AvailabilityCard /></Reveal>
          <Reveal delay={0.05}><BookingEmbed namespace="booking-mobile" /></Reveal>
          <Reveal delay={0.05}><ContactButtons /></Reveal>
          <Reveal delay={0.1}><Faq /></Reveal>
        </div>
      </div>
    </section>
  );
}
