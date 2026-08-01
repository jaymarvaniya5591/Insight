"use client";

import { useEffect, useRef } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { site } from "@/site.config";
import { Icon } from "./Icons";

export default function BookingEmbed({
  namespace = "booking",
}: {
  // Unique per instance so multiple embeds on one page don't collide.
  namespace?: string;
}) {
  const { provider, url } = site.booking;
  const calendlyRef = useRef<HTMLDivElement>(null);

  // Cal.com theming
  useEffect(() => {
    if (provider !== "calcom" || !url) return;
    (async () => {
      const cal = await getCalApi({ namespace });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#6489a3" },
          dark: { "cal-brand": "#6489a3" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [provider, url, namespace]);

  // Calendly script injection
  useEffect(() => {
    if (provider !== "calendly" || !url) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);
    return () => {
      script.remove();
      link.remove();
    };
  }, [provider, url]);

  // ---- Not configured yet: friendly fallback ----
  if (!url) {
    return (
      <div className="glass-card flex h-full min-h-[26rem] flex-col items-center justify-center rounded-[1.75rem] p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist-200 text-mist-500">
          <Icon name="clock" className="h-7 w-7" />
        </span>
        <p className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
          Online booking is being set up
        </p>
        <p className="mt-2 max-w-sm text-sm text-ink-soft">
          The live calendar will appear here once the Cal.com link is added (see
          README). In the meantime, reach out and we&apos;ll find a time.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.whatsappHref}
            className="flex items-center justify-center gap-2 rounded-full bg-mist-400 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mist-500"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            WhatsApp us
          </a>
          <a
            href={site.phoneHref}
            className="glass-btn flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-ink"
          >
            <Icon name="phone" className="h-5 w-5" />
            {site.phone}
          </a>
        </div>
      </div>
    );
  }

  if (provider === "calendly") {
    return (
      <div
        ref={calendlyRef}
        className="calendly-inline-widget overflow-hidden rounded-[1.75rem] border border-taupe-200 bg-white"
        data-url={url}
        style={{ minWidth: "320px", height: "680px" }}
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-taupe-200 bg-white">
      <Cal
        namespace={namespace}
        calLink={url}
        style={{ width: "100%", height: "680px", overflow: "scroll" }}
        config={{ layout: "month_view" }}
      />
    </div>
  );
}
