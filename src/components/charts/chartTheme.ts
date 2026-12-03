// ─────────────────────────────────────────────────────────────────────────────
// Shared chart theme — every Recharts chart in the app uses these props so the
// charts read as one system. Colors are CSS variables (see --chart-* in
// global.css), so they follow light/dark mode and each gym's brand color.
// ─────────────────────────────────────────────────────────────────────────────

/** Categorical series colors, fixed order: brand first, teal second. */
export const SERIES = ["var(--chart-1)", "var(--chart-2)"] as const;

/** Hairline, solid, horizontal-only gridlines. */
export const gridProps = {
  vertical: false,
  stroke: "var(--chart-grid)",
  strokeWidth: 1,
} as const;

const tick = { fontSize: 12, fill: "var(--chart-tick)" };

export const xAxisProps = {
  axisLine: false,
  tickLine: false,
  tick,
  tickMargin: 10,
  minTickGap: 8,
} as const;

export const yAxisProps = {
  axisLine: false,
  tickLine: false,
  tick,
  width: 44,
  allowDecimals: false,
  tickFormatter: (v: number) => formatCompact(v),
} as const;

/** Bars: capped at 24px, 4px rounded data-end, square at the baseline. */
export const barProps = {
  maxBarSize: 24,
  radius: [4, 4, 0, 0] as [number, number, number, number],
} as const;

/** Lines/areas: 2px stroke, ~10% wash, 8px active dot with a 2px surface ring. */
export const areaProps = (color: string) => ({
  type: "monotone" as const,
  stroke: color,
  strokeWidth: 2,
  fill: color,
  fillOpacity: 0.1,
  dot: false,
  activeDot: { r: 4, fill: color, stroke: "var(--bg-card)", strokeWidth: 2 },
});

export const cursorBand = { fill: "var(--chart-cursor)" };
export const cursorLine = { stroke: "var(--border-strong)", strokeWidth: 1 };

/** 1,284 → "1,284" · 12,900 → "12.9K" · 4,200,000 → "4.2M" */
export function formatCompact(value: number): string {
  if (!Number.isFinite(value)) return "";
  const abs = Math.abs(value);
  if (abs < 10_000) return value.toLocaleString("en-IN");
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export const formatINR = (value: number) => `₹${Math.round(value).toLocaleString("en-IN")}`;
