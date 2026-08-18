"use client";

import { useEffect, useRef, useState } from "react";

export type ScanRow = {
  label: string;
  target: number;
  decimals?: number;
  unit?: string;
  emphasis?: boolean;
};

type ScanValueCardProps = {
  title: string;
  subtitle?: string;
  rows: ScanRow[];
  footnote?: string;
  className?: string;
};

const DURATION = 900;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function ScanValueCard({ title, subtitle, rows, footnote, className = "" }: ScanValueCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "scanning" | "done">("idle");
  const [values, setValues] = useState<number[]>(() => rows.map(() => 0));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) return;
        observer.disconnect();

        if (reduceMotion) {
          setValues(rows.map((r) => r.target));
          setPhase("done");
          return;
        }

        setPhase("scanning");
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = easeOutCubic(progress);
          setValues(rows.map((r) => r.target * eased));

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setValues(rows.map((r) => r.target));
            setPhase("done");
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden min-w-0 w-full border-2 border-ink bg-bone text-ink ${className}`}
    >
      {phase === "scanning" ? <div className="scan-sweep" aria-hidden="true" /> : null}

      <div className="border-b-4 border-ink px-4 pt-3 pb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div className="min-w-0">
          <h3 className="label-heading text-xl leading-none">{title}</h3>
          {subtitle ? <p className="data-mono text-xs text-steel-dim mt-1">{subtitle}</p> : null}
        </div>
        <div className="data-mono text-[11px] text-steel-dim flex items-center gap-2 shrink-0">
          <span
            className={`scan-dot inline-block w-1.5 h-1.5 rounded-full ${
              phase === "done" ? "bg-ink" : "bg-steel-dim"
            }`}
            aria-hidden="true"
          />
          <span>{phase === "done" ? "MESURE COMPLÉTÉE" : "MESURE EN COURS"}</span>
        </div>
      </div>

      <div>
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`flex items-baseline justify-between px-4 py-2 ${
              i !== rows.length - 1 ? "border-b border-steel/40" : ""
            }`}
          >
            <span className={`label-heading text-sm ${row.emphasis ? "font-semibold" : "text-steel-dim"}`}>
              {row.label}
            </span>
            <span className={`data-mono ${row.emphasis ? "text-lg font-semibold" : "text-base"}`}>
              {values[i].toFixed(row.decimals ?? 1)}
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
