"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/content";
import { Reveal } from "../Reveal";
import { Icon } from "../Icons";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const count = testimonials.length;

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === count - 1 && next === 0) ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count]
  );

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % count);
    }, 7000);
    return () => clearInterval(t);
  }, [count]);

  const active = testimonials[index];

  return (
    <section className="cv-auto relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 lg:px-6">
        <Reveal className="text-center">
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-walnut-400">
            Patient Stories
          </p>
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink lg:text-5xl">
            Stories of healing and hope.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-soft">
            Shared with consent. Identities protected for confidentiality.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-14 min-h-[20rem] sm:min-h-[16rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card rounded-[2rem] p-8 shadow-soft lg:p-12"
              >
                <Icon name="quote" className="h-10 w-10 text-mist-300" />
                <blockquote className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight text-ink lg:text-3xl">
                  {active.quote}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mist-200 font-display text-lg font-semibold text-mist-500">
                    {active.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{active.name}</p>
                    <p className="text-sm text-ink-muted">{active.detail}</p>
                  </div>
                  <span className="ml-auto flex items-center gap-1.5 rounded-full bg-mist-100 px-3 py-1.5 text-xs font-medium text-mist-500">
                    <Icon name="check" className="h-3.5 w-3.5" />
                    {active.recovery}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            aria-label="Previous"
            onClick={() => go(index - 1)}
            className="glass-btn flex h-11 w-11 items-center justify-center rounded-full text-ink"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-7 bg-mist-400" : "w-2 bg-taupe-300"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next"
            onClick={() => go(index + 1)}
            className="glass-btn flex h-11 w-11 items-center justify-center rounded-full text-ink"
          >
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
