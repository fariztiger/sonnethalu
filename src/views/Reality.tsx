import { useState } from "react";
import { FEATURES, REALITY_META } from "../data/features";
import type { Feature, Reality, ViewId } from "../types";
import { Button, PageHeader, Panel, Pill, RealityBadge, hsl } from "../ui";

const score = (f: Feature) => f.value * 2 - f.difficulty + (f.reality === "now" ? 3 : f.reality === "effort" ? 1 : -6);

const ROADMAP = [
  { when: "Weekend 1", ids: ["vex", "council"], why: "Prompt + data. You'll know within a day if the pushback is useful." },
  { when: "Weeks 1–2", ids: ["graveyard", "ledger", "legacy"], why: "Boring plumbing with real payoff: reuse old work, record decisions, protect the empire." },
  { when: "Month 1", ids: ["radar", "codebase"], why: "Public signals and static analysis dressed as a personality." },
  { when: "Months 2–3", ids: ["forge", "nightshift"], why: "The big value. Start with ONE agent (support triage or QA) behind an approval queue." },
  { when: "Later", ids: ["exorcist", "burnout", "multiverse"], why: "Valuable but demand trust, telemetry and calibration." },
];

const COUSINS: Record<string, string> = {
  dream: "Voice-note capture at bedtime + morning 'turn this into a spec'.",
  exit: "Acquirer research + negotiation playbook generator.",
  mitosis: "Parallel agents with your style guide and a review queue.",
  chrono: "Feature flags, instant rollbacks, and a very good status page.",
  telepathy: "Session replay + rage-click detection summarized daily.",
};

export default function Reality({ go }: { go: (v: ViewId) => void }) {
  const [copied, setCopied] = useState(false);
  const groups = (["now", "effort", "fantasy"] as Reality[]).map((r) => ({
    r,
    items: FEATURES.filter((f) => f.reality === r).sort((a, b) => score(b) - score(a)),
  }));
  const top = [...FEATURES].filter((f) => f.reality !== "fantasy").sort((a, b) => score(b) - score(a)).slice(0, 5);

  const md = () =>
    `# Solopolis — what's worth building\n\n` +
    groups
      .map((g) => `## ${REALITY_META[g.r].emoji} ${REALITY_META[g.r].label}\n` + g.items.map((f) => `- **${f.name}** (value ${f.value}/5, difficulty ${f.difficulty}/5): ${f.realityNote}`).join("\n"))
      .join("\n\n");

  return (
    <div>
      <PageHeader emoji="🧾" title="Reality Check" subtitle="The one-page summary. What from the moonshot is actually worth building, in order, green ones first." />

      <div className="mb-5 grid grid-cols-3 gap-3">
        {groups.map((g) => (
          <div key={g.r} className="glass animate-rise rounded-2xl p-4 text-center" style={{ borderColor: hsl(REALITY_META[g.r].hue, 80, 55, 0.35) }}>
            <div className="text-3xl">{REALITY_META[g.r].emoji}</div>
            <div className="text-3xl font-black tabular-nums">{g.items.length}</div>
            <div className="text-xs text-white/55">{REALITY_META[g.r].label}</div>
          </div>
        ))}
      </div>

      <Panel className="mb-5" title="If I had 90 days and one laptop, I'd build…" icon="🏆" hue={150}>
        <ol className="grid gap-2 md:grid-cols-5">
          {top.map((f, i) => (
            <li key={f.id} className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm">
              <div className="text-xs text-white/40">#{i + 1}</div>
              <div className="text-2xl">{f.emoji}</div>
              <div className="mt-1 text-xs font-semibold leading-snug">{f.name.split("—")[0].trim()}</div>
              <div className="mt-1.5"><RealityBadge reality={f.reality} compact /></div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-white/50">Ranked by value × 2 − difficulty, with a bonus for being buildable now. A strong, boring core beats a beautiful fantasy.</p>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-3">
        {groups.map((g) => (
          <Panel key={g.r} title={`${REALITY_META[g.r].emoji} ${REALITY_META[g.r].label}`} hue={REALITY_META[g.r].hue} className="lg:col-span-1">
            <ul className="space-y-3">
              {g.items.map((f) => (
                <li key={f.id} className="text-sm">
                  <div className="flex items-center gap-2">
                    <span>{f.emoji}</span>
                    <span className="font-medium leading-tight">{f.name.split("—")[0].trim()}</span>
                    {f.view && <button onClick={() => go(f.view!)} className="ml-auto cursor-pointer text-[11px] text-cyan-300 hover:underline">demo ▶</button>}
                  </div>
                  <div className="mt-0.5 text-xs text-white/50">{g.r === "fantasy" ? `Nearest real cousin: ${COUSINS[f.id]}` : f.realityNote}</div>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>

      <Panel className="mt-5" title="Suggested build order" icon="🛣️">
        <ol className="space-y-3">
          {ROADMAP.map((r) => (
            <li key={r.when} className="flex flex-wrap items-start gap-3 text-sm">
              <Pill hue={260} className="w-24 justify-center">{r.when}</Pill>
              <div className="flex gap-1 text-lg">{r.ids.map((id) => <span key={id} title={FEATURES.find((f) => f.id === id)?.name}>{FEATURES.find((f) => f.id === id)?.emoji}</span>)}</div>
              <div className="min-w-0 flex-1 text-white/65">{r.why}</div>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex gap-2">
          <Button hue={150} onClick={() => { navigator.clipboard?.writeText(md()).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? "Copied ✓" : "📋 Copy summary as Markdown"}</Button>
          <Button variant="ghost" onClick={() => go("atlas")}>Open the full Atlas</Button>
        </div>
      </Panel>
    </div>
  );
}
