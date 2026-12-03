import type { ReactNode } from "react";

interface TooltipEntry {
  name?: string | number;
  value?: number | string | (number | string)[];
  color?: string;
  dataKey?: string | number;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: readonly TooltipEntry[];
  label?: ReactNode;
  /** Format the header (the x value). */
  labelFormatter?: (label: ReactNode) => ReactNode;
  /** Format each value. */
  valueFormatter?: (value: number) => string;
}

/**
 * Themed tooltip for Recharts: `<Tooltip content={<ChartTooltip />} />`.
 * Surface/text use theme tokens; identity comes from the swatch, never text color.
 */
const ChartTooltip = ({ active, payload, label, labelFormatter, valueFormatter }: ChartTooltipProps) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="min-w-[140px] rounded-[var(--radius-md)] border border-[color:var(--border-color)] bg-[color:var(--bg-card)] px-3 py-2 shadow-[var(--shadow-md)]">
      {label !== undefined && label !== "" && (
        <p className="mb-1.5 text-xs font-medium text-[color:var(--text-secondary)]">
          {labelFormatter ? labelFormatter(label) : label}
        </p>
      )}
      <ul className="flex list-none flex-col gap-1">
        {payload.map((entry) => {
          const raw = Array.isArray(entry.value) ? entry.value[0] : entry.value;
          const num = Number(raw ?? 0);
          return (
            <li key={String(entry.dataKey ?? entry.name)} className="flex items-center justify-between gap-4 text-[13px]">
              <span className="flex items-center gap-2 text-[color:var(--text-secondary)]">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: entry.color }} />
                {entry.name}
              </span>
              <span className="font-semibold tabular-nums text-[color:var(--text-primary)]">
                {valueFormatter ? valueFormatter(num) : num.toLocaleString("en-IN")}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ChartTooltip;
