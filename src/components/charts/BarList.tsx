export interface BarListItem {
  label: string;
  value: number;
}

interface BarListProps {
  items: BarListItem[];
  /** Bar color (CSS color / variable). */
  color?: string;
  /** Sort largest first (default true). */
  sort?: boolean;
  valueFormatter?: (v: number) => string;
  /** Show each item's share of the total beside the value. */
  showShare?: boolean;
}

/**
 * Horizontal bar list — magnitude per category, one hue, label + value as text.
 * Clearer than a pie for comparing categories, and works without hover.
 */
const BarList = ({ items, color = "var(--chart-1)", sort = true, valueFormatter, showShare }: BarListProps) => {
  const rows = sort ? [...items].sort((a, b) => b.value - a.value) : items;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;

  return (
    <ul className="flex list-none flex-col gap-3">
      {rows.map((r) => {
        const pct = Math.round((r.value / total) * 100);
        const text = valueFormatter ? valueFormatter(r.value) : r.value.toLocaleString("en-IN");
        return (
          <li key={r.label} title={`${r.label}: ${text}${showShare ? ` (${pct}%)` : ""}`}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[13px]">
              <span className="truncate text-[color:var(--text-primary)]">{r.label}</span>
              <span className="shrink-0 tabular-nums text-[color:var(--text-secondary)]">
                <span className="font-semibold text-[color:var(--text-primary)]">{text}</span>
                {showShare && <span className="ml-1.5">{pct}%</span>}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[color:var(--bg-subtle)]">
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{ width: `${Math.max((r.value / max) * 100, r.value > 0 ? 2 : 0)}%`, background: color }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default BarList;
