export const MAX_PATTERN_LENGTH = 24;
export const MAX_INPUT_LENGTH = 32;
export const EPSILON = "ε" as const;

export interface NfaState {
  id: number;
  isStart: boolean;
  isAccept: boolean;
}

export interface NfaTransition {
  id: string;
  from: number;
  to: number;
  symbol: string;
}

export interface NfaGraph {
  pattern: string;
  startState: number;
  acceptState: number;
  states: NfaState[];
  transitions: NfaTransition[];
}

export interface TraceStep {
  stepIndex: number;
  char: string | null;
  consumedPrefix: string;
  activeStates: number[];
  traversedEdges: string[];
}

export interface SimulationResult {
  accepted: boolean;
  visitedStates: number[];
  activeEdges: string[];
  finalStates: number[];
  traceSteps: TraceStep[];
}

export type CompileResult = { ok: true; graph: NfaGraph } | { ok: false; error: string };

export interface RegexPreset {
  id: string;
  label: string;
  pattern: string;
  sampleInput: string;
  note: string;
}

export const REGEX_PRESETS: readonly RegexPreset[] = [
  { id: "kleene-star", label: "Kleene Star", pattern: "ab*c", sampleInput: "abbbc", note: "Zero or more repetitions of b between a and c." },
  { id: "branch-loop", label: "Branch + Loop", pattern: "(a|b)+c", sampleInput: "ababc", note: "One or more branches of a or b followed by c." },
  { id: "optional-group", label: "Optional Group", pattern: "a(b|c)?d", sampleInput: "acd", note: "Optional alternation group inside fixed boundaries." },
];

const UNSUPPORTED = new Set(["[", "]", "\\", "^", "$", "{", "}", "."]);
const QUANTIFIERS = new Set(["*", "+", "?"]);

interface RawEdge { from: number; to: number; symbol: string; }
interface Fragment { start: number; accept: number; }
class ValidationError extends Error {}

export function compileRegex(pattern: string): CompileResult {
  if (!pattern.length) return { ok: false, error: "Enter a pattern to compile." };
  if (pattern.length > MAX_PATTERN_LENGTH) {
    return { ok: false, error: `Pattern exceeds ${MAX_PATTERN_LENGTH} character limit.` };
  }
  for (const ch of pattern) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code > 126) return { ok: false, error: "Pattern must use printable ASCII characters." };
    if (UNSUPPORTED.has(ch)) {
      return { ok: false, error: `Unsupported syntax "${ch}". Use literals, (), |, *, +, and ?.` };
    }
  }

  let nextId = 0;
  let pos = 0;
  const rawEdges: RawEdge[] = [];
  const newState = () => nextId++;
  const addEdge = (from: number, to: number, symbol: string) => rawEdges.push({ from, to, symbol });
  const peek = () => (pos < pattern.length ? pattern[pos] : "");

  // Merge a.accept into b.start (Thompson start has 0 incoming and accept has 0 outgoing)
  const concat = (a: Fragment, b: Fragment): Fragment => {
    for (const e of rawEdges) {
      if (e.from === b.start) e.from = a.accept;
      if (e.to === b.start) e.to = a.accept;
    }
    return { start: a.start, accept: b.accept };
  };

  const quantify = (inner: Fragment, op: string): Fragment => {
    const start = newState();
    const accept = newState();
    addEdge(start, inner.start, EPSILON);
    addEdge(inner.accept, accept, EPSILON);
    if (op === "*" || op === "+") addEdge(inner.accept, inner.start, EPSILON);
    if (op === "*" || op === "?") addEdge(start, accept, EPSILON);
    return { start, accept };
  };

  const parseExpr = (): Fragment => {
    let left = parseBranch();
    while (peek() === "|") {
      pos++;
      const right = parseBranch();
      const start = newState();
      const accept = newState();
      addEdge(start, left.start, EPSILON);
      addEdge(start, right.start, EPSILON);
      addEdge(left.accept, accept, EPSILON);
      addEdge(right.accept, accept, EPSILON);
      left = { start, accept };
    }
    return left;
  };

  const parseBranch = (): Fragment => {
    const pieces: Fragment[] = [];
    while (pos < pattern.length && peek() !== ")" && peek() !== "|") pieces.push(parsePiece());
    if (!pieces.length) {
      if (peek() === ")" && pos > 0 && pattern[pos - 1] === "(") {
        throw new ValidationError("Empty group \"()\" is not allowed.");
      }
      throw new ValidationError("Empty branch around \"|\".");
    }
    return pieces.reduce(concat);
  };

  const parsePiece = (): Fragment => {
    if (QUANTIFIERS.has(peek())) {
      throw new ValidationError(`Quantifier "${peek()}" has nothing to repeat.`);
    }
    let frag = parseAtom();
    if (QUANTIFIERS.has(peek())) {
      frag = quantify(frag, pattern[pos++]);
      if (QUANTIFIERS.has(peek())) {
        throw new ValidationError(`Stacked quantifier "${peek()}" is not allowed.`);
      }
    }
    return frag;
  };

  const parseAtom = (): Fragment => {
    const ch = peek();
    if (ch === "(") {
      pos++;
      const inner = parseExpr();
      if (peek() !== ")") throw new ValidationError("Unclosed \"(\" in pattern.");
      pos++;
      return inner;
    }
    if (ch === ")") throw new ValidationError("Unexpected \")\" in pattern.");
    pos++;
    const start = newState();
    const accept = newState();
    addEdge(start, accept, ch);
    return { start, accept };
  };

  let root: Fragment;
  try {
    root = parseExpr();
    if (pos < pattern.length) {
      throw new ValidationError(peek() === ")" ? "Unexpected \")\" in pattern." : `Unexpected token "${peek()}".`);
    }
  } catch (err) {
    return { ok: false, error: err instanceof ValidationError ? err.message : "Invalid regular expression." };
  }

  // Renumber reachable states in BFS order so q0 is always startState
  const adj = new Map<number, RawEdge[]>();
  for (const e of rawEdges) {
    const list = adj.get(e.from);
    if (list) list.push(e);
    else adj.set(e.from, [e]);
  }
  const idMap = new Map<number, number>([[root.start, 0]]);
  const queue = [root.start];
  for (let i = 0; i < queue.length; i++) {
    for (const e of adj.get(queue[i]) ?? []) {
      if (!idMap.has(e.to)) {
        idMap.set(e.to, queue.length);
        queue.push(e.to);
      }
    }
  }

  const acceptState = idMap.get(root.accept) ?? 0;
  const states: NfaState[] = queue.map((_, id) => ({
    id,
    isStart: id === 0,
    isAccept: id === acceptState,
  }));

  const seen = new Set<string>();
  const transitions: NfaTransition[] = [];
  for (const e of rawEdges) {
    const from = idMap.get(e.from);
    const to = idMap.get(e.to);
    if (from === undefined || to === undefined) continue;
    const id = `${from}-${to}-${e.symbol}`;
    if (!seen.has(id)) {
      seen.add(id);
      transitions.push({ id, from, to, symbol: e.symbol });
    }
  }

  return { ok: true, graph: { pattern, startState: 0, acceptState, states, transitions } };
}

function epsilonClosure(seeds: number[], transitions: NfaTransition[]): { states: number[]; edges: string[] } {
  const visited = new Set(seeds);
  const edges = new Set<string>();
  const stack = [...seeds];
  while (stack.length) {
    const curr = stack.pop()!;
    for (const t of transitions) {
      if (t.from === curr && t.symbol === EPSILON) {
        edges.add(t.id);
        if (!visited.has(t.to)) {
          visited.add(t.to);
          stack.push(t.to);
        }
      }
    }
  }
  return { states: Array.from(visited).sort((a, b) => a - b), edges: Array.from(edges) };
}

export function simulateNfa(graph: NfaGraph, rawInput: string): SimulationResult {
  const input = rawInput.slice(0, MAX_INPUT_LENGTH);
  const init = epsilonClosure([graph.startState], graph.transitions);
  const traceSteps: TraceStep[] = [
    { stepIndex: 0, char: null, consumedPrefix: "", activeStates: init.states, traversedEdges: init.edges },
  ];
  const visited = new Set(init.states);
  const activeEdges = new Set(init.edges);
  let current = init.states;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const nextSeeds = new Set<number>();
    const stepEdges = new Set<string>();
    for (const t of graph.transitions) {
      if (t.symbol === ch && current.includes(t.from)) {
        nextSeeds.add(t.to);
        stepEdges.add(t.id);
      }
    }
    const closure = epsilonClosure(Array.from(nextSeeds), graph.transitions);
    for (const eid of closure.edges) stepEdges.add(eid);
    current = closure.states;
    for (const s of current) visited.add(s);
    for (const e of stepEdges) activeEdges.add(e);
    traceSteps.push({
      stepIndex: i + 1,
      char: ch,
      consumedPrefix: input.slice(0, i + 1),
      activeStates: current,
      traversedEdges: Array.from(stepEdges),
    });
  }

  return {
    accepted: current.includes(graph.acceptState),
    visitedStates: Array.from(visited).sort((a, b) => a - b),
    activeEdges: Array.from(activeEdges),
    finalStates: current,
    traceSteps,
  };
}
