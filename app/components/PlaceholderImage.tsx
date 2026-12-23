"use client";

import type { ReactNode } from "react";

interface PlaceholderImageProps {
  /** Short label, e.g. the product name. */
  label: string;
  /** Category hint shown beneath the label. */
  hint?: string;
  /** Visual treatment; pick one that suits the section to avoid repetition. */
  variant?: PlaceholderVariant;
  /** Renders as an absolutely positioned layer (for `fill` containers). */
  fill?: boolean;
  /** Aspect ratio used when not filling, e.g. "4 / 5". */
  aspect?: string;
  className?: string;
  /** Decorative overlay content (badges, gradients) rendered on top. */
  children?: ReactNode;
}

/**
 * Neutral, on-brand placeholder shown wherever a product photograph has not
 * been supplied yet. It is deliberately abstract: no stock photography, no
 * invented product imagery, and it states clearly that a photograph is pending.
 */
export type PlaceholderVariant = "default" | "fabric" | "shoes" | "bags" | "portrait" | "wide";

const patterns: Record<PlaceholderVariant, string> = {
  default: "",
  fabric:
    "bg-[repeating-linear-gradient(45deg,rgba(185,154,101,0.10)_0_10px,transparent_10px_24px)]",
  shoes:
    "bg-[repeating-linear-gradient(0deg,rgba(33,27,24,0.05)_0_1px,transparent_1px_18px)]",
  bags:
    "bg-[radial-gradient(circle_at_50%_120%,rgba(185,154,101,0.16),transparent_62%)]",
  portrait:
    "bg-[radial-gradient(circle_at_50%_35%,rgba(185,154,101,0.14),transparent_60%)]",
  wide: "",
};

export default function PlaceholderImage({
  label,
  hint = "Photograph pending",
  variant = "default",
  fill = false,
  aspect,
  className = "",
  children,
}: PlaceholderImageProps) {
  const position = fill ? "absolute inset-0" : "relative w-full";

  return (
    <div
      className={`${position} img-fallback flex flex-col items-center justify-center text-center px-4 overflow-hidden ${className}`}
      style={!fill && aspect ? { aspectRatio: aspect } : undefined}
      role="img"
      aria-label={`${label} — photograph pending`}
    >
      <span aria-hidden="true" className={`absolute inset-0 ${patterns[variant]}`} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-gold/25"
      />
      <span className="relative font-serif text-2xl text-espresso/35 leading-none mb-2">MS</span>
      <span className="relative text-[9px] uppercase tracking-[0.22em] text-espresso/45 font-medium">
        {hint}
      </span>
      <span className="relative mt-1 text-[10px] text-espresso/35 max-w-[85%] leading-snug line-clamp-2">
        {label}
      </span>
      {children}
    </div>
  );
}

/** Variant used inside the hero where a full product placeholder would dominate. */
export function HeroPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="absolute inset-0 bg-gradient-to-br from-[#ECE3D3] via-[#E2D6C2] to-[#D8C8AE] flex items-center justify-center overflow-hidden"
      role="img"
      aria-label={`${label} — photograph pending`}
    >
      <span aria-hidden="true" className="absolute inset-6 border border-gold/30" />
      <span
        aria-hidden="true"
        className="absolute -right-16 top-1/2 -translate-y-1/2 w-[46%] aspect-square rounded-full border border-gold/25"
      />
      <span
        aria-hidden="true"
        className="absolute -right-6 top-1/2 -translate-y-1/2 w-[32%] aspect-square rounded-full bg-white/25"
      />
      <p className="relative hidden lg:flex flex-col items-center gap-2 text-espresso/45">
        <span className="font-serif text-5xl leading-none">MS</span>
        <span className="text-[9px] uppercase tracking-[0.3em]">Photograph pending</span>
      </p>
    </div>
  );
}
