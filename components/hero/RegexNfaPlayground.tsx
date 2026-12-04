"use client";

import { useId, useMemo, useState } from "react";
import {
  compileRegex,
  EPSILON,
  MAX_INPUT_LENGTH,
  MAX_PATTERN_LENGTH,
  REGEX_PRESETS,
  simulateNfa,
  type NfaGraph,
  type NfaTransition,
} from "@/lib/regexNfa";

interface NodePos { id: number; col: number; x: number; y: number; }
interface EdgeGeom { transition: NfaTransition; d: string; lx: number; ly: number; }

const NODE_R = 16;
const COL_GAP = 72;
const ROW_GAP = 54;
const PAD = 48;

function trimPt(ax: number, ay: number, bx: number, by: number, dist: number) {
  const len = Math.hypot(bx - ax, by - ay) || 1;
  return { x: ax + ((bx - ax) / len) * dist, y: ay + ((by - ay) / len) * dist };
}

function layoutNfa(graph: NfaGraph) {
  const { states, transitions, startState, acceptState } = graph;
  const outMap = new Map<number, NfaTransition[]>();
  for (const t of transitions) {
    const list = outMap.get(t.from);
    if (list) list.push(t);
    else outMap.set(t.from, [t]);
  }

  // DFS back-edges keep the remaining forward graph a DAG for left-to-right columns
  const backEdges = new Set<string>();
  const seen = new Set<number>();
  const stack = new Set<number>();
  const dfs = (u: number) => {
    seen.add(u);
    stack.add(u);
    for (const t of outMap.get(u) ?? []) {
      if (stack.has(t.to)) backEdges.add(t.id);
      else if (!seen.has(t.to)) dfs(t.to);
    }
    stack.delete(u);
  };
  dfs(startState);

  const col = new Map<number, number>(states.map((s) => [s.id, 0]));
  for (let pass = 0; pass < states.length; pass++) {
    let changed = false;
    for (const t of transitions) {
      if (backEdges.has(t.id)) continue;
      const next = (col.get(t.from) ?? 0) + 1;
      if (next > (col.get(t.to) ?? 0)) { col.set(t.to, next); changed = true; }
    }
    if (!changed) break;
  }

  const byCol = new Map<number, number[]>();
  let maxCol = 0;
  for (const s of states) {
    const c = col.get(s.id) ?? 0;
    if (c > maxCol) maxCol = c;
    const list = byCol.get(c);
    if (list) list.push(s.id);
    else byCol.set(c, [s.id]);
  }

  let maxRows = 1;
  for (const list of byCol.values()) {
    list.sort((a, b) => a - b);
    if (list.length > maxRows) maxRows = list.length;
  }

  const centerY = PAD + ((maxRows - 1) * ROW_GAP) / 2;
  const posMap = new Map<number, NodePos>();
  for (const [c, list] of byCol.entries()) {
    const startY = centerY - ((list.length - 1) * ROW_GAP) / 2;
    list.forEach((id, idx) => posMap.set(id, { id, col: c, x: PAD + c * COL_GAP, y: startY + idx * ROW_GAP }));
  }

  let minY = centerY - 40;
  let maxY = centerY + 40;
  for (const p of posMap.values()) {
    minY = Math.min(minY, p.y - 30);
    maxY = Math.max(maxY, p.y + 30);
  }

  const edges: EdgeGeom[] = transitions.map((t) => {
    const p1 = posMap.get(t.from)!;
    const p2 = posMap.get(t.to)!;
    const endTrim = NODE_R + (t.to === acceptState ? 7 : 3);
    const startTrim = NODE_R + 1;
    const isBack = backEdges.has(t.id) || p2.col <= p1.col;
    const isSkip = !isBack && p2.col - p1.col > 1;

    if (isBack || isSkip) {
      const span = Math.abs(p2.col - p1.col);
      const ctrlX = (p1.x + p2.x) / 2;
      const ctrlY = isBack ? Math.max(p1.y, p2.y) + 34 + span * 10 : Math.min(p1.y, p2.y) - (32 + span * 9);
      const s = trimPt(p1.x, p1.y, ctrlX, ctrlY, startTrim);
      const e = trimPt(p2.x, p2.y, ctrlX, ctrlY, endTrim);
      const lx = 0.25 * s.x + 0.5 * ctrlX + 0.25 * e.x;
      const ly = 0.25 * s.y + 0.5 * ctrlY + 0.25 * e.y + (isBack ? 12 : -7);
      minY = Math.min(minY, ly - 14);
      maxY = Math.max(maxY, ly + 14);
      return { transition: t, d: `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`, lx, ly };
    }

    const s = trimPt(p1.x, p1.y, p2.x, p2.y, startTrim);
    const e = trimPt(p2.x, p2.y, p1.x, p1.y, endTrim);
    return {
      transition: t,
      d: `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} L ${e.x.toFixed(1)} ${e.y.toFixed(1)}`,
      lx: (s.x + e.x) / 2,
      ly: (s.y + e.y) / 2 + (p2.y - p1.y > 6 ? 12 : -7),
    };
  });

  const width = PAD * 2 + maxCol * COL_GAP;
  const height = Math.max(132, Math.ceil(maxY - minY));
  return { nodes: Array.from(posMap.values()), edges, viewBox: `0 ${Math.floor(minY)} ${width} ${height}`, startPos: posMap.get(startState)! };
}

const FOCUS_CLASS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

export function RegexNfaPlayground() {
  const uid = useId();
  const titleId = `${uid}-title`;
  const patternId = `${uid}-pattern`;
  const inputId = `${uid}-input`;
  const errorId = `${uid}-error`;
  const markerIdleId = `${uid}-arrow-idle`;
  const markerActiveId = `${uid}-arrow-active`;

  const [pattern, setPattern] = useState(REGEX_PRESETS[0].pattern);
  const [testInput, setTestInput] = useState(REGEX_PRESETS[0].sampleInput);
  const [stepPos, setStepPos] = useState<number | null>(null);

  const compiled = useMemo(() => compileRegex(pattern), [pattern]);
  const simulation = useMemo(() => (compiled.ok ? simulateNfa(compiled.graph, testInput) : null), [compiled, testInput]);
  const layout = useMemo(() => (compiled.ok ? layoutNfa(compiled.graph) : null), [compiled]);

  const totalSteps = simulation ? simulation.traceSteps.length - 1 : 0;
  const activeStep = simulation ? (stepPos === null ? totalSteps : Math.min(Math.max(stepPos, 0), totalSteps)) : 0;
  const trace = simulation ? simulation.traceSteps[activeStep] : null;
  const activeStates = useMemo(() => new Set(trace?.activeStates ?? []), [trace]);
  const activeEdges = useMemo(() => new Set(trace?.traversedEdges ?? []), [trace]);
  const isAtEnd = simulation !== null && activeStep === totalSteps;

  const statusTone = !compiled.ok ? "var(--error)" : isAtEnd ? (simulation.accepted ? "var(--success)" : "var(--error)") : "var(--accent)";
  const statusLabel = !compiled.ok ? "Invalid pattern" : isAtEnd ? (simulation.accepted ? "Accepted" : "Rejected") : `Stepping (${activeStep}/${totalSteps})`;
  const activePreset = REGEX_PRESETS.find((p) => p.pattern === pattern);

  const stepButtons = [
    { label: "Reset", disabled: activeStep === 0, onClick: () => setStepPos(0), primary: false },
    { label: "Prev", disabled: activeStep === 0, onClick: () => setStepPos(Math.max(0, activeStep - 1)), primary: false },
    { label: "Next", disabled: activeStep >= totalSteps, onClick: () => setStepPos(Math.min(totalSteps, activeStep + 1)), primary: false },
    { label: "End", disabled: isAtEnd, onClick: () => setStepPos(null), primary: true },
  ];

  return (
    <div
      role="region"
      aria-labelledby={titleId}
      className="w-full rounded-lg border p-4 sm:p-5 text-left"
      style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--ink)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <p id={titleId} className="text-sm font-semibold tracking-tight">Regex-to-NFA State Tester</p>
          <p className="text-xs" style={{ color: "var(--ink-muted)" }}>Thompson construction with live epsilon-closure trace</p>
        </div>
        <span
          aria-live="polite"
          className="font-mono text-xs font-medium px-2.5 py-1 rounded border tabular-nums"
          style={{ backgroundColor: "var(--surface-2)", borderColor: statusTone, color: statusTone }}
        >
          {statusLabel}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3" role="group" aria-label="Pattern presets">
        {REGEX_PRESETS.map((preset) => {
          const selected = pattern === preset.pattern;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={selected}
              onClick={() => { setPattern(preset.pattern); setTestInput(preset.sampleInput); setStepPos(null); }}
              className={`font-mono text-xs px-2.5 py-1 rounded border motion-safe:transition-colors motion-safe:duration-150 ${FOCUS_CLASS}`}
              style={{
                backgroundColor: selected ? "var(--accent-soft)" : "var(--surface-2)",
                borderColor: selected ? "var(--accent)" : "var(--border)",
                color: selected ? "var(--ink)" : "var(--ink-muted)",
              }}
            >
              {preset.label}: {preset.pattern}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div>
          <label htmlFor={patternId} className="block text-xs font-medium mb-1" style={{ color: "var(--ink-muted)" }}>
            Pattern (max {MAX_PATTERN_LENGTH} chars)
          </label>
          <input
            id={patternId}
            name="regex-pattern"
            type="text"
            value={pattern}
            maxLength={MAX_PATTERN_LENGTH}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={!compiled.ok}
            aria-describedby={!compiled.ok ? errorId : undefined}
            onChange={(e) => { setPattern(e.target.value); setStepPos(null); }}
            className={`w-full font-mono text-sm px-3 py-1.5 rounded border ${FOCUS_CLASS}`}
            style={{ backgroundColor: "var(--surface-2)", borderColor: compiled.ok ? "var(--border)" : "var(--error)", color: "var(--ink)" }}
          />
        </div>
        <div>
          <label htmlFor={inputId} className="block text-xs font-medium mb-1" style={{ color: "var(--ink-muted)" }}>
            Test string (max {MAX_INPUT_LENGTH} chars)
          </label>
          <input
            id={inputId}
            name="regex-input"
            type="text"
            value={testInput}
            maxLength={MAX_INPUT_LENGTH}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => { setTestInput(e.target.value); setStepPos(null); }}
            className={`w-full font-mono text-sm px-3 py-1.5 rounded border ${FOCUS_CLASS}`}
            style={{ backgroundColor: "var(--surface-2)", borderColor: "var(--border)", color: "var(--ink)" }}
          />
        </div>
      </div>

      {!compiled.ok ? (
        <p id={errorId} role="alert" className="font-mono text-xs px-3 py-2 rounded border mb-3" style={{ backgroundColor: "var(--surface-2)", borderColor: "var(--error)", color: "var(--error)" }}>
          {compiled.error}
        </p>
      ) : null}

      {compiled.ok && layout && simulation && trace ? (
        <>
          <div className="rounded border mb-3 overflow-x-auto" style={{ backgroundColor: "var(--surface-2)", borderColor: "var(--border)" }}>
            <svg aria-hidden="true" viewBox={layout.viewBox} className="w-full h-auto min-h-[140px] max-h-[240px] block">
              <defs>
                {[
                  { id: markerIdleId, fill: "var(--ink-muted)" },
                  { id: markerActiveId, fill: "var(--accent)" },
                ].map((m) => (
                  <marker key={m.id} id={m.id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 1 1 L 9 5 L 1 9 z" fill={m.fill} />
                  </marker>
                ))}
              </defs>
              <line x1={layout.startPos.x - 36} y1={layout.startPos.y} x2={layout.startPos.x - NODE_R - 3} y2={layout.startPos.y} stroke="var(--ink-muted)" strokeWidth={1.5} markerEnd={`url(#${markerIdleId})`} />
              {layout.edges.map(({ transition, d, lx, ly }) => {
                const isActive = activeEdges.has(transition.id);
                return (
                  <g key={transition.id}>
                    <path d={d} fill="none" stroke={isActive ? "var(--accent)" : "var(--ink-muted)"} strokeWidth={isActive ? 2 : 1.25} strokeDasharray={transition.symbol === EPSILON ? "3 3" : undefined} markerEnd={`url(#${isActive ? markerActiveId : markerIdleId})`} className="motion-safe:transition-colors motion-safe:duration-150" />
                    <text x={lx} y={ly} textAnchor="middle" fontSize="11" className="font-mono" fill={isActive ? "var(--accent)" : "var(--ink-muted)"}>{transition.symbol}</text>
                  </g>
                );
              })}
              {layout.nodes.map((node) => {
                const isActive = activeStates.has(node.id);
                const isAccept = node.id === compiled.graph.acceptState;
                const stroke = isAtEnd && isAccept && isActive ? "var(--success)" : isActive ? "var(--accent)" : "var(--border)";
                return (
                  <g key={node.id}>
                    {isAccept ? <circle cx={node.x} cy={node.y} r={NODE_R + 4} fill="none" stroke={stroke} strokeWidth={1.5} /> : null}
                    <circle cx={node.x} cy={node.y} r={NODE_R} fill={isActive ? "var(--accent-soft)" : "var(--surface)"} stroke={stroke} strokeWidth={isActive ? 2 : 1.5} className="motion-safe:transition-colors motion-safe:duration-150" />
                    <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize="11" className="font-mono tabular-nums" fill={isActive ? "var(--ink)" : "var(--ink-muted)"}>q{node.id}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5" role="group" aria-label="Step trace controls">
              {stepButtons.map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  disabled={btn.disabled}
                  onClick={btn.onClick}
                  className={`font-mono px-2 py-1 rounded border disabled:opacity-40 ${FOCUS_CLASS}`}
                  style={{
                    backgroundColor: btn.primary && !btn.disabled ? "var(--accent)" : "var(--surface-2)",
                    borderColor: btn.primary && !btn.disabled ? "var(--accent)" : "var(--border)",
                    color: btn.primary && !btn.disabled ? "var(--accent-ink)" : "var(--ink)",
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="font-mono tabular-nums flex flex-wrap items-center gap-x-3 gap-y-1" style={{ color: "var(--ink-muted)" }}>
              <span>Step {activeStep}/{totalSteps}</span>
              <span>{trace.char === null ? "Epsilon init" : `Read "${trace.char}"`}</span>
              <span>Active: {trace.activeStates.length ? trace.activeStates.map((id) => `q${id}`).join(", ") : "none"}</span>
              <span>States: {compiled.graph.states.length}</span>
            </div>
          </div>

          <p className="mt-2 text-xs" style={{ color: "var(--ink-muted)" }}>
            {activePreset ? activePreset.note : "Syntax: literals, (), |, *, +, ?. Dashed lines show epsilon transitions; double ring marks accept state."}
          </p>
        </>
      ) : null}
    </div>
  );
}
