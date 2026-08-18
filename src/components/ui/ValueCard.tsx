import type { ReactNode } from "react";

export type ValueRow = {
  label: string;
  value: ReactNode;
  unit?: string;
  emphasis?: boolean;
};

type ValueCardProps = {
  title: string;
  subtitle?: ReactNode;
  rows: ValueRow[];
  footnote?: string;
  className?: string;
};

export function ValueCard({ title, subtitle, rows, footnote, className = "" }: ValueCardProps) {
  return (
    <div className={`min-w-0 w-full border-2 border-ink bg-bone text-ink ${className}`}>
      <div className="border-b-4 border-ink px-4 pt-3 pb-2">
        <h3 className="label-heading text-xl leading-none">{title}</h3>
        {subtitle ? (
          <p className="data-mono text-xs text-steel-dim mt-1">{subtitle}</p>
        ) : null}
      </div>

      <div>
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex items-baseline justify-between px-4 py-2 ${
              i !== rows.length - 1 ? "border-b border-steel/40" : ""
            }`}
          >
            <span className={`label-heading text-sm ${row.emphasis ? "font-semibold" : "text-steel-dim"}`}>
              {row.label}
            </span>
            <span className={`data-mono ${row.emphasis ? "text-lg font-semibold" : "text-base"}`}>
              {row.value}
              {row.unit ? <span className="text-steel-dim text-sm ml-1">{row.unit}</span> : null}
            </span>
          </div>
        ))}
      </div>

      {footnote ? (
        <div className="border-t-4 border-ink px-4 py-2">
          <p className="text-xs text-steel-dim">{footnote}</p>
        </div>
      ) : null}
    </div>
  );
}
