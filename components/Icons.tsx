import { SVGProps } from "react";

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Icon({ name, ...props }: { name: string } & SVGProps<SVGSVGElement>) {
  switch (name) {
    case "pulse":
      return (
        <svg {...base} {...props}>
          <path d="M3 12h4l2 6 4-14 2 8h6" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...base} {...props}>
          <path d="M11 20A7 7 0 0 1 4 13c0-4 3-8 9-9 1 8-2 13-2 16Z" />
          <path d="M11 20c0-4 2-7 5-9" />
        </svg>
      );
    case "sprout":
      return (
        <svg {...base} {...props}>
          <path d="M12 21v-8" />
          <path d="M12 13c-3 0-5-2-5-6 4 0 5 2 5 6Z" />
          <path d="M12 11c0-3 2-5 6-5 0 4-2 5-6 5Z" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...base} {...props}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
        </svg>
      );
    case "hearts":
      return (
        <svg {...base} {...props}>
          <path d="M12 20s-6-4.3-8-8a4 4 0 0 1 8-1 4 4 0 0 1 8 1c-2 3.7-8 8-8 8Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...base} {...props}>
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6Z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "spark":
      return (
        <svg {...base} {...props}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          <path d="M12 8a4 4 0 0 0 0 8 4 4 0 0 0 0-8Z" />
        </svg>
      );
    case "wave":
      return (
        <svg {...base} {...props}>
          <path d="M2 9c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
          <path d="M2 15c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
        </svg>
      );
    case "brain":
      return (
        <svg {...base} {...props}>
          <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 4 3 3 0 0 0 5 1V4.5A2.5 2.5 0 0 0 9 4Z" />
          <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-2 4 3 3 0 0 1-5 1" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...base} {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "arrow-down":
      return (
        <svg {...base} {...props}>
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...base} {...props}>
          <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" {...props}>
          <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.6 4.7-1.2A10 10 0 1 0 12 2Zm5.6 14.2c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3-.9-2.5-1.2-4-3.8-4.2-4-.1-.2-1-1.3-1-2.5s.6-1.8.8-2c.2-.3.5-.3.6-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2 .9.8 1.6 1 1.9 1.2.3.1.5.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.8-.1 1.4Z" />
        </svg>
      );
    case "clock":
      return (
        <svg {...base} {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "video":
      return (
        <svg {...base} {...props}>
          <rect x="3" y="6" width="12" height="12" rx="2" />
          <path d="M15 10l6-3v10l-6-3" />
        </svg>
      );
    case "lock":
      return (
        <svg {...base} {...props}>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      );
    case "check":
      return (
        <svg {...base} {...props}>
          <path d="M5 12l4 4L19 6" />
        </svg>
      );
    case "star":
      return (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" {...props}>
          <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.1l1-5.8L3.5 9.2l5.9-.9Z" />
        </svg>
      );
    case "menu":
      return (
        <svg {...base} {...props}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...base} {...props}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
    case "quote":
      return (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" {...props}>
          <path d="M9 7c-2.8 0-5 2.2-5 5v5h6v-6H6c0-1.7 1.3-3 3-3V7Zm11 0c-2.8 0-5 2.2-5 5v5h6v-6h-4c0-1.7 1.3-3 3-3V7Z" />
        </svg>
      );
    default:
      return null;
  }
}
