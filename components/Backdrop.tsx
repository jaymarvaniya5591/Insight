/**
 * Static, GPU-cheap gradient washes behind sections (no animation = no jank).
 * The body already carries a base gradient; these add subtle per-section depth.
 */
export default function Backdrop({
  variant = "soft",
}: {
  variant?: "soft" | "mist" | "walnut";
}) {
  const gradients: Record<string, string> = {
    soft: "radial-gradient(40rem 30rem at 10% 0%, rgba(255,255,255,0.6), transparent 60%), radial-gradient(38rem 30rem at 100% 100%, rgba(220,215,205,0.35), transparent 60%)",
    mist: "radial-gradient(42rem 32rem at 85% 0%, rgba(205,218,228,0.4), transparent 60%), radial-gradient(36rem 28rem at 0% 100%, rgba(255,255,255,0.5), transparent 60%)",
    walnut:
      "radial-gradient(40rem 30rem at 15% 10%, rgba(176,139,111,0.16), transparent 60%), radial-gradient(38rem 30rem at 100% 90%, rgba(205,218,228,0.3), transparent 60%)",
  };
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{ backgroundImage: gradients[variant] }}
    />
  );
}
