import { useMemo, useState } from "react";
import type { HeatmapDay } from "../types/github";

interface HeatmapPanelProps {
  weeks: HeatmapDay[][];
  totalContributions: number;
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--hm-0)",
  1: "var(--hm-1)",
  2: "var(--hm-2)",
  3: "var(--hm-3)",
  4: "var(--hm-4)",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function HeatmapPanel({ weeks, totalContributions }: HeatmapPanelProps) {
  const [activeCell, setActiveCell] = useState<{
    w: number;
    d: number;
    day: HeatmapDay;
  } | null>(null);
  const [focusCoords, setFocusCoords] = useState<{ w: number; d: number }>({
    w: Math.max(0, weeks.length - 1),
    d: 0,
  });

  const monthLabels = useMemo(() => {
    const labels: Array<{ col: number; label: string }> = [];
    let lastMonth = -1;
    let lastCol = -4;
    weeks.forEach((week, col) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        if (col - lastCol >= 3) {
          labels.push({ col, label: MONTH_NAMES[month] ?? "" });
          lastCol = col;
        }
        lastMonth = month;
      }
    });
    return labels;
  }, [weeks]);

  const monthlyTotals = useMemo(() => {
    const totals = new Map<string, number>();
    for (const week of weeks) {
      for (const day of week) {
        const key = day.date.slice(0, 7);
        totals.set(key, (totals.get(key) ?? 0) + day.count);
      }
    }
    return Array.from(totals.entries());
  }, [weeks]);

  const summaryLabel = `GitHub contribution heatmap: ${totalContributions.toLocaleString()} contributions across ${weeks.length} weeks.`;

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>, w: number, d: number) {
    let nextW = w;
    let nextD = d;
    if (e.key === "ArrowRight") nextW = Math.min(weeks.length - 1, w + 1);
    else if (e.key === "ArrowLeft") nextW = Math.max(0, w - 1);
    else if (e.key === "ArrowDown") nextD = Math.min((weeks[w]?.length ?? 1) - 1, d + 1);
    else if (e.key === "ArrowUp") nextD = Math.max(0, d - 1);
    else if (e.key === "Escape") {
      setActiveCell(null);
      return;
    } else {
      return;
    }

    e.preventDefault();
    const targetDay = weeks[nextW]?.[nextD];
    if (!targetDay) return;
    setFocusCoords({ w: nextW, d: nextD });
    setActiveCell({ w: nextW, d: nextD, day: targetDay });
    const el = e.currentTarget
      .closest("[data-heatmap-grid]")
      ?.querySelector<HTMLElement>(`[data-cell="${nextW}-${nextD}"]`);
    el?.focus();
  }

  return (
    <div
      className="relative rounded-[var(--r-card)] border border-[var(--rim)] bg-[var(--surface-2)] p-5"
      style={{ boxShadow: "var(--highlight)" }}
    >
      {/* Accessible image summary + visually hidden data table fallback */}
      <div role="img" aria-label={summaryLabel} className="sr-only" />
      <table className="sr-only">
        <caption>Monthly GitHub contributions</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Contributions</th>
          </tr>
        </thead>
        <tbody>
          {monthlyTotals.map(([month, count]) => (
            <tr key={month}>
              <td>{month}</td>
              <td>{count}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="overflow-x-auto pb-1">
        <div className="inline-block min-w-max">
          {/* Month labels */}
          <div
            aria-hidden="true"
            className="font-mono-tabular relative mb-2 h-4 text-[11px] text-[var(--ink-muted)]"
            style={{ width: `${weeks.length * 15 - 3}px` }}
          >
            {monthLabels.map(({ col, label }) => (
              <span
                key={`${col}-${label}`}
                className="absolute top-0"
                style={{ left: `${col * 15}px` }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* 52 x 7 heatmap grid */}
          <div
            data-heatmap-grid
            role="grid"
            aria-label="Contribution calendar"
            className="flex gap-[3px]"
            onMouseLeave={() => setActiveCell(null)}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} role="row" className="flex flex-col gap-[3px]">
                {week.map((day, dIdx) => {
                  const isFocusedCell = focusCoords.w === wIdx && focusCoords.d === dIdx;
                  const level = (day.level >= 0 && day.level <= 4 ? day.level : 0) as
                    | 0
                    | 1
                    | 2
                    | 3
                    | 4;
                  return (
                    <div
                      key={day.date}
                      role="gridcell"
                      data-cell={`${wIdx}-${dIdx}`}
                      tabIndex={isFocusedCell ? 0 : -1}
                      aria-label={`${day.count} contributions on ${day.date}`}
                      onMouseEnter={() => setActiveCell({ w: wIdx, d: dIdx, day })}
                      onFocus={() => {
                        setFocusCoords({ w: wIdx, d: dIdx });
                        setActiveCell({ w: wIdx, d: dIdx, day });
                      }}
                      onBlur={() => setActiveCell(null)}
                      onKeyDown={(e) => handleKeyDown(e, wIdx, dIdx)}
                      className="h-3 w-3 cursor-default rounded-[var(--r-cell)] transition-opacity duration-[var(--duration-ui)] ease-[var(--ease-ui)] focus-visible:outline-[var(--focus-ring-width)] focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
                      style={{ backgroundColor: LEVEL_COLORS[level] }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer row: Tooltip readout + Less -> More legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="min-h-[24px]">
          {activeCell ? (
            <div
              role="tooltip"
              className="font-mono-tabular inline-flex items-center rounded-[var(--r-inner)] border border-[var(--rim-strong)] bg-[var(--surface-3)] px-2.5 py-1 text-xs text-[var(--ink)]"
            >
              {activeCell.day.count} contribution
              {activeCell.day.count === 1 ? "" : "s"} on {activeCell.day.date}
            </div>
          ) : (
            <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">
              Hover or focus a cell for daily count
            </span>
          )}
        </div>

        <div className="font-mono-tabular flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              aria-hidden="true"
              className="h-3 w-3 rounded-[var(--r-cell)]"
              style={{ backgroundColor: LEVEL_COLORS[lvl] }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
