/**
 * ============================================================================
 *  INSIGHT - central site configuration
 * ============================================================================
 *  Change anything here and it updates across the whole website.
 *
 *  MOST COMMON EDITS:
 *  - contactEmail  -> switch from Jay's email to Marvin's later
 *  - booking.url   -> paste the Cal.com (or Calendly) event link
 *  - phone         -> practice phone number
 *  See README.md for the full setup guide (Cal.com + Google Meet).
 * ============================================================================
 */

export const site = {
  clinicName: "Insight",
  tagline: "Online Psychology & Mental Wellness",
  url: "https://insight-psychology.vercel.app",
  description:
    "Insight offers premium, evidence-based online psychology consultations with Marvin Tholiya. Confidential teleconsultation for anxiety, depression, stress, relationships and more.",

  // ---- Contact -------------------------------------------------------------
  // Currently Jay's email. Later, change this single line to Marvin's email.
  contactEmail: "jaypatel.iitkgp@gmail.com",
  phone: "+91 94274 30366",
  phoneHref: "tel:+919427430366",
  whatsappHref: "https://wa.me/919427430366",

  // ---- The psychologist ----------------------------------------------------
  doctor: {
    name: "Marvin Tholiya",
    title: "Consultant Psychiatrist & Sexologist",
    // Education kept as per the reference (Gold Medalist removed per instruction).
    credentials: "MBBS, MD Psychiatry (B J Medical College, Civil Hospital, Ahmedabad)",
    // TODO: replace with Marvin's real photo. Drop a file at /public/marvin.jpg
    photo: "/marvin-placeholder.svg",
    role: "Founder & Director",
  },

  // ---- Booking (Cal.com recommended - free, native Google Meet) ------------
  booking: {
    // Paste your Cal.com link here, e.g. "insight/teleconsultation".
    // Leave as-is to show the "booking not configured yet" fallback.
    provider: "calcom" as "calcom" | "calendly",
    // For Cal.com use "username/event-slug". For Calendly use the full https URL.
    // This event lets the client pick a 30-min or 60-min slot.
    url: "jay-marvaniya-5e7bf5/teleconsultation",
    consultationLengthMins: 60,
  },

  // ---- Availability (Tue, Thu, Fri, Sun - 9:00am to 8:00pm) ----------------
  availability: {
    days: ["Tuesday", "Thursday", "Friday", "Sunday"],
    daysShort: ["Tue", "Thu", "Fri", "Sun"],
    hours: "9:00 AM - 8:00 PM",
    mode: "Teleconsultation only",
  },

  // ---- Social / misc -------------------------------------------------------
  social: {
    instagram: "",
    linkedin: "",
  },
} as const;

export type Site = typeof site;
