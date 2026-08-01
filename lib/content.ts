/**
 * Static site content (mirrored from the reference practice, with Marvin's tweaks).
 * Testimonials are PLACEHOLDERS - replace with real, consented reviews later.
 */

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Assessment", href: "#assessment" },
  { label: "Contact", href: "#booking" },
];

export const trustChips = [
  "100% Confidential",
  "Secure Video Sessions",
  "Evidence-Based Care",
];

export const highlights = [
  "Confidential online sessions",
  "Secure video calls",
  "Tailored psychotherapy",
  "Strict data privacy",
];

export type Service = {
  tag: string;
  title: string;
  description: string;
  icon: string;
};

export const services: Service[] = [
  {
    tag: "Clinical Care",
    title: "Anxiety & Depression",
    description:
      "Modern, compassionate therapy for panic, chronic worry and low mood.",
    icon: "pulse",
  },
  {
    tag: "Wellness",
    title: "Stress Management",
    description:
      "Sleep, mindfulness and self-regulation strategies for real life.",
    icon: "leaf",
  },
  {
    tag: "Young Minds",
    title: "Child & Adolescent",
    description:
      "Gentle support for ADHD, academic stress and behavioural wellness.",
    icon: "sprout",
  },
  {
    tag: "Professionals",
    title: "Corporate Wellness",
    description: "Resilience, burnout recovery and insomnia care for busy lives.",
    icon: "briefcase",
  },
  {
    tag: "Relationships",
    title: "Marriage & Couples",
    description:
      "Rebuild intimacy, communication and trust in a private space.",
    icon: "hearts",
  },
  {
    tag: "Recovery",
    title: "Addiction Treatment",
    description:
      "Evidence-based care and relapse prevention for every kind of dependence.",
    icon: "shield",
  },
  {
    tag: "Intimacy",
    title: "Sexual Health",
    description:
      "Private, scientific care for sexual health and relationship concerns.",
    icon: "spark",
  },
  {
    tag: "Digital",
    title: "Social Media Addiction",
    description:
      "Regain balance from compulsive screen and social platform use.",
    icon: "wave",
  },
  {
    tag: "Neuro",
    title: "Headaches & Migraines",
    description: "Care for tension headaches and disruptive migraine attacks.",
    icon: "brain",
  },
];

export const expertise = [
  "Clinical Neuropsychiatry",
  "Sleep Disorders",
  "Corporate Stress",
  "Child & Adolescent",
  "Addiction Treatment",
  "Bipolar Disorder",
  "OCD & ADHD",
  "Depression & Anxiety",
  "Stress Management",
];

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  recovery: string;
};

// PLACEHOLDER testimonials - replace with real, consented reviews.
export const testimonials: Testimonial[] = [
  {
    quote:
      "The support felt personal and full of empathy. For the first time, someone truly understood what I was dealing with.",
    name: "Chirag B.",
    detail: "Corporate Professional",
    recovery: "Depression & burnout",
  },
  {
    quote:
      "A calm, judgment-free space that made it easy to open up. I finally have a clear plan and someone in my corner.",
    name: "Priya S.",
    detail: "Postgraduate Student",
    recovery: "Anxiety & sleep",
  },
  {
    quote:
      "Warm, practical and science-backed. The online sessions were seamless, private, and kept me on track all year.",
    name: "Ankit M.",
    detail: "Software Engineer",
    recovery: "Stress & relationships",
  },
];

// ---- PHQ-4 Self Assessment --------------------------------------------------
// Standard PHQ-4: 2 anxiety items (GAD-2) + 2 depression items (PHQ-2).
// Nothing is stored - the score is computed live in the browser.
export const phq4Options = [
  { label: "Not at all", value: 0 },
  { label: "Several days", value: 1 },
  { label: "More than half the days", value: 2 },
  { label: "Nearly every day", value: 3 },
];

export type PhqQuestion = { id: string; text: string; scale: "anxiety" | "depression" };

export const phq4Questions: PhqQuestion[] = [
  {
    id: "a1",
    text: "Feeling nervous, anxious or on edge",
    scale: "anxiety",
  },
  {
    id: "a2",
    text: "Not being able to stop or control worrying",
    scale: "anxiety",
  },
  {
    id: "d1",
    text: "Feeling down, depressed or hopeless",
    scale: "depression",
  },
  {
    id: "d2",
    text: "Little interest or pleasure in doing things",
    scale: "depression",
  },
];

export function interpretPhq4(total: number) {
  if (total <= 2)
    return {
      level: "Minimal",
      tone: "calm",
      message:
        "Your responses suggest minimal distress right now. Keep nurturing your well-being - and remember support is here whenever you need it.",
    };
  if (total <= 5)
    return {
      level: "Mild",
      tone: "mild",
      message:
        "Your responses suggest mild distress. A conversation can help you build simple, effective coping strategies before things escalate.",
    };
  if (total <= 8)
    return {
      level: "Moderate",
      tone: "moderate",
      message:
        "Your responses suggest moderate distress. Speaking with a professional is a caring, proactive step - a consultation can make a real difference.",
    };
  return {
    level: "Severe",
    tone: "severe",
    message:
      "Your responses suggest significant distress. Please consider booking a consultation soon. You deserve support, and reaching out is a sign of strength.",
  };
}

export const faqs = [
  {
    q: "Is it completely online?",
    a: "Yes - you meet Marvin over a secure, private video call from wherever you're comfortable.",
  },
  {
    q: "Is my information confidential?",
    a: "Always. Every session is strictly private, and this site's self-assessment stores nothing.",
  },
  {
    q: "When can I book?",
    a: "Tuesday, Thursday, Friday and Sunday, 9:00 AM to 8:00 PM.",
  },
  {
    q: "How does the call work?",
    a: "After booking, you both get a Google Meet link by email. Just click it at your time.",
  },
];
