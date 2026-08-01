"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { interpretPhq4, phq4Options, phq4Questions } from "@/lib/content";
import { Reveal } from "../Reveal";
import { Icon } from "../Icons";
import Backdrop from "../Backdrop";

const toneRing: Record<string, string> = {
  calm: "text-mist-500",
  mild: "text-mist-400",
  moderate: "text-walnut-400",
  severe: "text-rose-400",
};

function OptionButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all lg:py-2.5 ${
        active
          ? "bg-ink text-cream shadow-soft"
          : "glass-btn text-ink-soft hover:text-ink"
      }`}
    >
      {label}
      <span
        className={`ml-3 flex h-5 w-5 items-center justify-center rounded-full border ${
          active ? "border-cream bg-cream/20" : "border-taupe-300"
        }`}
      >
        {active && <Icon name="check" className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}

function ResultCard({ total, onReset }: { total: number; onReset: () => void }) {
  const result = interpretPhq4(total);
  const pct = Math.round((total / 12) * 100);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card flex flex-col items-center rounded-[1.75rem] p-8 text-center"
    >
      <div className="relative flex h-32 w-32 items-center justify-center">
        <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="none" stroke="#dcd7cd" strokeWidth="10" />
          <motion.circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            className={toneRing[result.tone]}
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 52}
            initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - pct / 100) }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute flex flex-col">
          <span className="font-display text-3xl font-semibold text-ink">
            {total}
            <span className="text-lg text-ink-muted">/12</span>
          </span>
        </div>
      </div>
      <p className={`mt-5 text-sm font-semibold uppercase tracking-wide ${toneRing[result.tone]}`}>
        {result.level} distress
      </p>
      <p className="mt-3 max-w-md text-ink-soft">{result.message}</p>
      <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <a
          href="#booking"
          className="flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-taupe-800"
        >
          Book a consultation
          <Icon name="arrow" className="h-4 w-4" />
        </a>
        <button
          onClick={onReset}
          className="glass-btn rounded-full px-6 py-3.5 text-sm font-semibold text-ink-soft"
        >
          Retake
        </button>
      </div>
      <p className="mt-5 text-xs text-ink-muted">
        Based on the validated PHQ-4 scale. Not a diagnosis. Nothing is stored.
      </p>
    </motion.div>
  );
}

export default function Assessment() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const total = useMemo(
    () => Object.values(answers).reduce((a, b) => a + b, 0),
    [answers]
  );
  const allAnswered = phq4Questions.every((q) => answers[q.id] !== undefined);
  const setAnswer = (id: string, value: number) =>
    setAnswers((prev) => ({ ...prev, [id]: value }));
  const reset = () => {
    setAnswers({});
    setStep(0);
    setSubmitted(false);
  };

  return (
    <section
      id="assessment"
      className="cv-auto relative py-24 lg:flex lg:min-h-[100svh] lg:items-center lg:py-20"
    >
      <Backdrop variant="soft" />
      <div className="mx-auto w-full max-w-6xl px-5 lg:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10">
          <div>
            <Reveal>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-walnut-400">
                <span className="h-px w-8 bg-walnut-300" />
                Mind Check
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink lg:text-5xl">
                Not sure where to start? Start gently.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg text-ink-soft">
                A private, 2-minute self-check based on the clinical PHQ-4 scale.
                Nothing is stored - your score is just for you.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-ink-muted">
                <span className="flex items-center gap-2">
                  <Icon name="lock" className="h-4 w-4 text-mist-500" /> Private
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="clock" className="h-4 w-4 text-mist-500" /> 2 minutes
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-mist-500" /> No sign-up
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="glass-strong rounded-[2rem] p-2 shadow-soft">
              <div className="rounded-[1.6rem] bg-cream/50 p-6 lg:p-7">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <ResultCard key="result" total={total} onReset={reset} />
                  ) : (
                    <motion.div
                      key="quiz"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <p className="mb-1 text-sm text-ink-muted">
                        Over the last 2 weeks, how often have you been bothered
                        by...
                      </p>

                      {/* DESKTOP: all questions */}
                      <div className="hidden lg:block">
                        <div className="mt-4 space-y-4">
                          {phq4Questions.map((q, i) => (
                            <div key={q.id}>
                              <p className="text-sm font-medium text-ink">
                                <span className="mr-2 text-walnut-400">{i + 1}.</span>
                                {q.text}
                              </p>
                              <div className="mt-2 grid grid-cols-2 gap-2">
                                {phq4Options.map((opt) => (
                                  <OptionButton
                                    key={opt.value}
                                    label={opt.label}
                                    active={answers[q.id] === opt.value}
                                    onClick={() => setAnswer(q.id, opt.value)}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        <button
                          disabled={!allAnswered}
                          onClick={() => setSubmitted(true)}
                          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-base font-semibold text-cream transition-all enabled:hover:bg-taupe-800 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          See my result
                          <Icon name="arrow" className="h-5 w-5" />
                        </button>
                      </div>

                      {/* MOBILE: stepper */}
                      <div className="lg:hidden">
                        <div className="mt-4 flex gap-1.5">
                          {phq4Questions.map((_, i) => (
                            <span
                              key={i}
                              className={`h-1.5 flex-1 rounded-full transition-colors ${
                                i <= step ? "bg-mist-400" : "bg-taupe-200"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-walnut-400">
                          Question {step + 1} of {phq4Questions.length}
                        </p>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={phq4Questions[step].id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                          >
                            <p className="mt-2 min-h-[3.5rem] font-display text-xl font-semibold tracking-tight text-ink">
                              {phq4Questions[step].text}
                            </p>
                            <div className="mt-4 flex flex-col gap-2.5">
                              {phq4Options.map((opt) => (
                                <OptionButton
                                  key={opt.value}
                                  label={opt.label}
                                  active={answers[phq4Questions[step].id] === opt.value}
                                  onClick={() => {
                                    setAnswer(phq4Questions[step].id, opt.value);
                                    if (step < phq4Questions.length - 1) {
                                      setTimeout(() => setStep((s) => s + 1), 220);
                                    }
                                  }}
                                />
                              ))}
                            </div>
                          </motion.div>
                        </AnimatePresence>

                        <div className="mt-6 flex items-center justify-between gap-3">
                          <button
                            onClick={() => setStep((s) => Math.max(0, s - 1))}
                            disabled={step === 0}
                            className="glass-btn rounded-full px-5 py-3 text-sm font-semibold text-ink-soft disabled:opacity-30"
                          >
                            Back
                          </button>
                          {step < phq4Questions.length - 1 ? (
                            <button
                              onClick={() => setStep((s) => s + 1)}
                              disabled={answers[phq4Questions[step].id] === undefined}
                              className="flex-1 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-cream disabled:opacity-40"
                            >
                              Next
                            </button>
                          ) : (
                            <button
                              onClick={() => setSubmitted(true)}
                              disabled={!allAnswered}
                              className="flex-1 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-cream disabled:opacity-40"
                            >
                              See my result
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
