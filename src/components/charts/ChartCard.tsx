import { useId, useState } from "react";
import type { ReactNode } from "react";
import { BarChart3, Table2 } from "lucide-react";

export interface LegendItem {
  label: string;
  color: string;
}

export interface ChartTable {
  columns: string[];
  rows: (string | number)[][];
}

interface ChartCardProps {
  title: string;
  /** One line under the title (what / which period). */
  description?: string;
  /** Hero figure shown in the header, e.g. "142". */
  value?: ReactNode;
  /** Caption beside the hero figure, e.g. "joined this year". */
  valueCaption?: ReactNode;
  /** Legend — shown only for 2+ series. */
  legend?: LegendItem[];
  /** Data for the accessible table view (toggle in the header). */
  table?: ChartTable;
  /** True when there is nothing to plot. */
  empty?: boolean;
  emptyMessage?: string;
  /** Plot height in px. */
  height?: number;
  /** Let the content set its own height (e.g. a BarList). */
  fluid?: boolean;
  className?: string;
  /** Extra content under the chart (e.g. breakdown tiles). */
  footer?: ReactNode;
  children: ReactNode;
}

/** Card frame shared by every chart: header, hero number, legend, chart/table toggle. */
const ChartCard = ({
  title,
  description,
  value,
  valueCaption,
  legend,
  table,
  empty,
  emptyMessage = "No data for this period yet.",
  height = 260,
  fluid = false,
  className = "",
  footer,
  children,
}: ChartCardProps) => {
  const [view, setView] = useState<"chart" | "table">("chart");
  const titleId = useId();
  const showLegend = legend && legend.length > 1;

  return (
    <section className={`gym-card flex flex-col gap-4 ${className}`} aria-labelledby={titleId}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 id={titleId} className="text-[15px] font-semibold tracking-[-0.01em] text-[color:var(--text-primary)]">
            {title}
          </h3>
          {description && <p className="mt-0.5 text-[13px] text-[color:var(--text-secondary)]">{description}</p>}
          {value !== undefined && (
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-[26px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[color:var(--text-primary)]">
                {value}
              </span>
              {valueCaption && <span className="text-[13px] text-[color:var(--text-secondary)]">{valueCaption}</span>}
            </p>
          )}
        </div>

        {table && !empty && (
          <div className="inline-flex rounded-[var(--radius)] border border-[color:var(--border-color)] bg-[color:var(--bg-soft)] p-0.5" role="group" aria-label="Chart view">
            {(["chart", "table"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                aria-label={v === "chart" ? "Show chart" : "Show table"}
                title={v === "chart" ? "Chart" : "Table"}
                className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border-none transition-colors ${
                  view === v
                    ? "bg-[color:var(--bg-card)] text-[color:var(--text-primary)] shadow-[var(--shadow-xs)]"
                    : "bg-transparent text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)]"
                }`}
              >
                {v === "chart" ? <BarChart3 size={15} /> : <Table2 size={15} />}
              </button>
            ))}
          </div>
        )}
      </header>

      {showLegend && !empty && view === "chart" && (
        <ul className="-mt-1 flex list-none flex-wrap gap-x-4 gap-y-1">
          {legend.map((l) => (
            <li key={l.label} className="flex items-center gap-2 text-[13px] text-[color:var(--text-secondary)]">
              <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: l.color }} />
              {l.label}
            </li>
          ))}
        </ul>
      )}

      {empty ? (
        <div
          className="flex flex-col items-center justify-center gap-2 rounded-[var(--radius-md)] border border-dashed border-[color:var(--border-color)] text-[13px] text-[color:var(--text-muted)]"
          style={{ height }}
        >
          <BarChart3 size={20} />
          {emptyMessage}
        </div>
      ) : view === "table" && table ? (
        <div className="overflow-auto rounded-[var(--radius-md)] border border-[color:var(--border-color)]" style={{ maxHeight: height }}>
          <table className="gym-table">
            <thead>
              <tr>{table.columns.map((c) => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((cell, j) => (
                    <td key={j} className={typeof cell === "number" ? "tabular-nums" : undefined}>
                      {typeof cell === "number" ? cell.toLocaleString("en-IN") : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="w-full" style={fluid ? undefined : { height }}>{children}</div>
      )}
      {footer}
    </section>
  );
};

export default ChartCard;
