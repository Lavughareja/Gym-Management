export interface Segment {
  label: string;
  value: number;
  color: string;
  /** Text color inside the block (white or near-black by fill luminance). */
  ink?: "light" | "dark";
}

interface SegmentedBarProps {
  segments: Segment[];
  /** Accessible name, e.g. "Recommended macro split". */
  label: string;
}

/**
 * Tall segmented bar (28px) — one whole split into parts, share printed inside.
 * Plain HTML so it also renders cleanly in html2pdf exports.
 */
const SegmentedBar = ({ segments, label }: SegmentedBarProps) => {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const summary = segments.map((s) => `${s.label} ${Math.round((s.value / total) * 100)}%`).join(", ");

  return (
    <div className="flex h-7 w-full gap-[2px]" role="img" aria-label={`${label}: ${summary}`}>
      {segments
        .filter((s) => s.value > 0)
        .map((s) => {
          const pct = (s.value / total) * 100;
          return (
            <div
              key={s.label}
              className="flex h-full items-center rounded-[4px] px-2 text-[12px] font-semibold tabular-nums"
              style={{ width: `${pct}%`, background: s.color, color: s.ink === "dark" ? "#0f172a" : "#ffffff" }}
              title={`${s.label}: ${Math.round(pct)}%`}
            >
              {pct >= 12 ? `${Math.round(pct)}%` : ""}
            </div>
          );
        })}
    </div>
  );
};

export default SegmentedBar;
