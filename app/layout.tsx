import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { site } from "@/site.config";
import SmoothScroll from "@/components/SmoothScroll";

// Single premium neo-grotesque family, matching the hero wordmark.

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.clinicName} - Online Psychology & Teleconsultation with ${site.doctor.name}`,
    template: `%s | ${site.clinicName}`,
  },
  description: site.description,
  keywords: [
    "online psychologist",
    "teleconsultation",
    "therapy",
    "anxiety",
    "depression",
    "counselling",
    "mental health",
    site.doctor.name,
    site.clinicName,
  ],
  openGraph: {
    title: `${site.clinicName} - Online Psychology with ${site.doctor.name}`,
    description: site.description,
    url: site.url,
    siteName: site.clinicName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.clinicName} - Online Psychology with ${site.doctor.name}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fbf9f4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
