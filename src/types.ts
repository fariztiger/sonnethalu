// ───────────────────────────────────────────────────────────────
// SHARED CONTRACT — every module imports from here.
// ───────────────────────────────────────────────────────────────

export type Reality = "now" | "effort" | "fantasy";

export type ViewId =
  | "dashboard"
  | "cofounder"
  | "nightshift"
  | "multiverse"
  | "graveyard"
  | "forge"
  | "council"
  | "codebase"
  | "radar"
  | "atlas"
  | "reality";

export interface Feature {
  id: string;
  name: string;
  emoji: string;
  pitch: string;
  lore: string;
  reality: Reality;
  realityNote: string;
  /** build difficulty 1 (weekend) → 5 (Nobel Prize) */
  difficulty: 1 | 2 | 3 | 4 | 5;
  /** how much a real solo dev would value it 1–5 */
  value: 1 | 2 | 3 | 4 | 5;
  /** which demo view (if any) lets you play with it */
  view?: ViewId;
}

export interface Project {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  status: "live" | "beta" | "stealth";
  mrr: number;
  users: number;
  /** 0–100 */
  health: number;
  /** -100..100 */
  momentum: number;
  hue: number;
  trend: number[];
  stack: string[];
}

export type AgentRole =
  | "Designer"
  | "QA"
  | "Marketer"
  | "Support"
  | "Lawyer"
  | "Data Witch";

export interface AIAgent {
  id: string;
  name: string;
  role: AgentRole;
  emoji: string;
  hue: number;
  quirk: string;
  status: "working" | "sleeping" | "blocked" | "celebrating";
  task: string;
  progress: number;
  shipped: number;
  salary: string;
}

export interface ActivityEvent {
  id: string;
  ts: number;
  agentId: string;
  text: string;
  kind: "ship" | "bug" | "growth" | "support" | "legal" | "weird";
}

export type Stance = "agree" | "argue" | "roast" | "hype" | "worry";

export interface ChatMessage {
  id: string;
  from: "me" | "vex";
  text: string;
  ts: number;
  stance?: Stance;
}

export interface Strategy {
  id: "rocket" | "monk" | "gremlin";
  name: string;
  emoji: string;
  blurb: string;
  hue: number;
}

export interface UniversePoint {
  month: number;
  mrr: number;
  users: number;
  /** 0–100 */
  sanity: number;
}

export interface Universe {
  strategy: Strategy;
  timeline: UniversePoint[];
  finalMrr: number;
  finalSanity: number;
  survival: number;
  regret: number;
  headline: string;
  events: { month: number; text: string }[];
}

export interface Trend {
  id: string;
  name: string;
  emoji: string;
  heat: number;
  delta: number;
  keywords: string[];
  blurb: string;
}

export interface DeadProject {
  id: string;
  name: string;
  emoji: string;
  born: string;
  died: string;
  cause: string;
  epitaph: string;
  loc: number;
  stars: number;
  keywords: string[];
  pitch: string;
  revivalPlan: string;
}

export interface CouncilMember {
  id: string;
  name: string;
  emoji: string;
  era: string;
  hue: number;
  stance: string;
  takes: string[];
}

export interface CodeComplaint {
  id: string;
  file: string;
  mood: string;
  text: string;
  severity: number;
}
