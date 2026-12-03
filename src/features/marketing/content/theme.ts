import type { FeatureCategoryId } from "./features";

/**
 * Colour per product area — used across the marketing site so each area is
 * recognisable (menu, cards, spotlights, feature pages). Class strings are
 * written out in full so Tailwind can see them.
 */
export interface Tone {
  /** Solid colour for icons/text accents. */
  text: string;
  /** Soft tinted background for icon tiles. */
  soft: string;
  /** Gradient fill (bars, number badges, glows). */
  gradient: string;
  /** Raw colour for inline styles (blobs, dots). */
  hex: string;
}

export const TONES: Record<FeatureCategoryId, Tone> = {
  members: { text: "text-indigo-600", soft: "bg-indigo-50", gradient: "bg-gradient-to-br from-indigo-500 to-violet-500", hex: "#6366f1" },
  operations: { text: "text-teal-600", soft: "bg-teal-50", gradient: "bg-gradient-to-br from-teal-500 to-cyan-500", hex: "#14b8a6" },
  billing: { text: "text-amber-600", soft: "bg-amber-50", gradient: "bg-gradient-to-br from-amber-500 to-orange-500", hex: "#f59e0b" },
  fitness: { text: "text-pink-600", soft: "bg-pink-50", gradient: "bg-gradient-to-br from-pink-500 to-rose-500", hex: "#ec4899" },
};

export const tone = (id: FeatureCategoryId) => TONES[id];
