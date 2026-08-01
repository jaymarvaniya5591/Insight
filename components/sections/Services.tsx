"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/content";
import { Reveal } from "../Reveal";
import { Icon } from "../Icons";
import Backdrop from "../Backdrop";

function Card({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card group flex h-full flex-col rounded-[1.75rem] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist-200 text-mist-500 transition-colors duration-500 group-hover:bg-mist-400 group-hover:text-cream">
        <Icon name={service.icon} className="h-7 w-7" />
      </span>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-walnut-400">
        {service.tag}
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        {service.description}
      </p>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="services" className="cv-auto relative py-24 lg:py-32">
      <Backdrop variant="mist" />
      <div className="mx-auto max-w-6xl px-5 lg:px-6">
        <div className="lg:max-w-2xl">
          <Reveal>
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-walnut-400">
              <span className="h-px w-8 bg-walnut-300" />
              Areas of Practice
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink lg:text-5xl">
              Support, mapped to how you feel.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg text-ink-soft">
              Targeted, evidence-based care across the concerns that matter most.
            </p>
          </Reveal>
        </div>

        {/* DESKTOP grid */}
        <div className="mt-14 hidden grid-cols-3 gap-5 lg:grid">
          {services.map((s, i) => (
            <Card key={s.title} service={s} index={i} />
          ))}
        </div>

        {/* MOBILE swipeable rail */}
        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:hidden">
          {services.map((s, i) => (
            <div key={s.title} className="w-[80%] shrink-0 snap-start">
              <Card service={s} index={i} />
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-ink-muted lg:hidden">
          Swipe to explore &rarr;
        </p>
      </div>
    </section>
  );
}
