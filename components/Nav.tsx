"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/lib/content";
import { site } from "@/site.config";
import { Icon } from "./Icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* ---------- DESKTOP: floating glass pill ---------- */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 hidden lg:block"
      >
        <div className="mx-auto max-w-6xl px-6 pt-5">
          <div
            className={`flex items-center justify-between rounded-full px-3 py-2.5 transition-all duration-500 ${
              scrolled ? "glass shadow-glass" : "border border-transparent"
            }`}
          >
            <a href="#top" className="flex items-center gap-2 pl-4">
              <span className="h-2.5 w-2.5 rounded-full bg-mist-400" />
              <span className="font-display text-xl font-semibold tracking-tight text-ink">
                {site.clinicName}
              </span>
            </a>
            <nav className="flex items-center gap-1">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-white/50 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#booking"
              className="group flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-taupe-800"
            >
              Book a time
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </motion.header>

      {/* ---------- MOBILE: top bar ---------- */}
      <header className="fixed inset-x-0 top-0 z-50 lg:hidden">
        <div
          className={`flex items-center justify-between px-4 py-3 transition-all duration-500 ${
            scrolled || open ? "glass shadow-glass" : ""
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-mist-400" />
            <span className="font-display text-lg font-semibold tracking-tight text-ink">
              {site.clinicName}
            </span>
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="glass-btn flex h-11 w-11 items-center justify-center rounded-full text-ink"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* ---------- MOBILE: full sheet ---------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-cream" onClick={() => setOpen(false)} />
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-0 flex min-h-[100svh] flex-col px-6 pb-10 pt-24"
            >
              <div className="flex flex-col gap-2">
                {nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.07 }}
                    className="border-b border-taupe-200 py-4 font-display text-3xl font-semibold tracking-tight text-ink"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a
                  href="#booking"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-base font-semibold text-cream"
                >
                  Book a time
                  <Icon name="arrow" className="h-5 w-5" />
                </a>
                <a
                  href={site.phoneHref}
                  className="glass-btn flex items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-semibold text-ink"
                >
                  <Icon name="phone" className="h-5 w-5" />
                  Call {site.phone}
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
