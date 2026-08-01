"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/site.config";
import { Icon } from "./Icons";

/** Sticky mobile-only action bar. Appears after the hero, hides near the booking section. */
export default function BottomBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const booking = document.getElementById("booking");
    let pastHero = false;
    let atBooking = false;
    const update = () => setShow(pastHero && !atBooking);

    const observers: IntersectionObserver[] = [];
    if (hero) {
      const o = new IntersectionObserver(
        ([e]) => {
          pastHero = !e.isIntersecting;
          update();
        },
        { threshold: 0, rootMargin: "-30% 0px 0px 0px" }
      );
      o.observe(hero);
      observers.push(o);
    }
    if (booking) {
      const o = new IntersectionObserver(
        ([e]) => {
          atBooking = e.isIntersecting;
          update();
        },
        { threshold: 0, rootMargin: "0px 0px -10% 0px" }
      );
      o.observe(booking);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 lg:hidden"
        >
          <div className="glass-strong flex items-center gap-2 rounded-full p-2 shadow-lift">
            <a
              href={site.whatsappHref}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist-400 text-cream"
              aria-label="Chat on WhatsApp"
            >
              <Icon name="whatsapp" className="h-6 w-6" />
            </a>
            <a
              href="#booking"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-base font-semibold text-cream"
            >
              Book a time
              <Icon name="arrow" className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
