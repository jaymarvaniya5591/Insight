"use client";

import Image from "next/image";
import { Icon } from "../Icons";

export default function Hero() {
  return (
    <section id="top" className="relative w-full">
      {/* ============ DESKTOP: whole image within one screen, no crop ============ */}
      <div
        className="relative hidden h-[100svh] w-full lg:block"
        style={{ backgroundColor: "#a1a0a0" }}
      >
        <Image
          src="/hero-desktop.png"
          alt="Insight - a calm, judgment-free space for online therapy"
          fill
          priority
          sizes="100vw"
          quality={95}
          className="object-contain object-center"
        />
        <a
          href="#about"
          aria-label="Scroll to learn more"
          className="glass-btn absolute bottom-8 left-8 z-20 flex h-11 w-11 items-center justify-center rounded-full text-ink"
        >
          <Icon name="arrow-down" className="h-5 w-5 animate-cue-bob" />
        </a>
      </div>

      {/* ============ MOBILE: whole portrait image within one screen, no crop ============ */}
      <div
        className="relative h-[100svh] w-full lg:hidden"
        style={{ backgroundColor: "#838383" }}
      >
        <Image
          src="/hero-mobile.png"
          alt="Insight - a calm, judgment-free space for online therapy"
          fill
          priority
          sizes="100vw"
          quality={95}
          className="object-contain object-center"
        />
        <a
          href="#about"
          aria-label="Scroll to learn more"
          className="glass-btn absolute bottom-6 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full text-ink"
        >
          <Icon name="arrow-down" className="h-5 w-5 animate-cue-bob" />
        </a>
      </div>
    </section>
  );
}
