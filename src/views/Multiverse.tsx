import { useEffect, useMemo, useState } from "react";
import { PROJECTS, STRATEGIES, simulateUniverse } from "../data/world";
import type { Universe } from "../types";
import { Button, Meter, PageHeader, Panel, Pill, Ring, Typing, hsl } from "../ui";
import { compact, money, useLocalStorage } from "../lib";

type Metric = "mrr" | "users" | "sanity";

const W = 640;
const H = 250;
const PAD = { l: 8, r: 8, t: 14, b: 22 };

function Chart({ universes, metric, month, simKey }: { universes: Universe[]; metric: Metric; month: number; simKey: number }) {
  const val = (u: Universe, m: number) => u.timeline[m][metric];
  const scale = (v: number) => (metric === "sanity" ? v : Math.sqrt(v));
  const max = Math.max(...universes.flatMap((u) => u.timeline.map((p) => scale(p[metric])))) || 1;
  const x = (m: number) => PAD.l + (m / 24) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - scale(v) / max) * (H - PAD.t - PAD.b);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1={PAD.l} x2={W - PAD.r} y1={PAD.t + f * (H - PAD.t - PAD.b)} y2={PAD.t + f * (H - PAD.t - PAD.b)} stroke="rgba(255,255,255,0.06)" />
      ))}
      {[0, 6, 12, 18, 24].map((m) => (
        <text key={m} x={x(m)} y={H - 6} fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="middle">{m === 0 ? "now" : `+${m}mo`}</text>
      ))}
      {universes.map((u) => {
        const d = u.timeline.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p[metric]).toFixed(1)}`).join(" ");
        return (
          <g key={`${u.strategy.id}-${simKey}`}>
            <path d={d} fill="none" stroke={hsl(u.strategy.hue, 95, 62, 0.28)} strokeWidth={8} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: 1, ["--len" as string]: 1, animation: "draw 1.6s ease forwards" }} />
            <path d={d} fill="none" stroke={hsl(u.strategy.hue, 95, 66)} strokeWidth={2.5} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: 1, ["--len" as string]: 1, animation: "draw 1.6s ease forwards" }} />
            <circle cx={x(month)} cy={y(val(u, month))} r={5} fill={hsl(u.strategy.hue, 95, 70)} stroke="#05050d" strokeWidth={2} />
          </g>
        );
      })}
      <line x1={x(month)} x2={x(month)} y1={PAD.t} y2={H - PAD.b} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 4" />
    </svg>
  );
}

export default function Multiverse() {
  const [projectId, setProjectId] = useState(PROJECTS[0].id);
  const [seed, setSeed] = useState(7);
  const [chaos, setChaos] = useState(50);
  const [metric, setMetric] = useState<Metric>("mrr");
  const [month, setMonth] = useState(24);
  const [simulating, setSimulating] = useState(true);
  const [chosen, setChosen] = useLocalStorage<{ projectId: string; strategyId: string; at: number } | null>("solopolis.timeline.v1", null);

  const project = PROJECTS.find((p) => p.id === projectId)!;
  const universes = useMemo(() => STRATEGIES.map((s) => simulateUniverse(project, s, seed, chaos)), [project, seed, chaos]);

  useEffect(() => {
    setSimulating(true);
    const t = setTimeout(() => setSimulating(false), 1100);
    return () => clearTimeout(t);
  }, [projectId, seed]);

  const best = [...universes].sort((a, b) => b.survival - a.survival)[0];
  const chosenStrategy = chosen ? STRATEGIES.find((s) => s.id === chosen.strategyId) : null;
  const chosenProject = chosen ? PROJECTS.find((p) => p.id === chosen.projectId) : null;

  const fmt = (v: number) => (metric === "mrr" ? money(v) : metric === "users" ? compact(v) : `${v}%`);

  return (
    <div>
      <PageHeader emoji="🌌" title="Parallel Universe Simulator" subtitle="Pick a project and watch three alternate 24-month timelines run side by side: revenue, users and your sanity. Then collapse the wave function into the one you'd rather live in." reality="effort" />

      {chosen && chosenStrategy && chosenProject && (
        <div className="glass animate-rise mb-5 flex items-center gap-3 rounded-2xl p-3 text-sm" style={{ borderColor: hsl(chosenStrategy.hue, 80, 60, 0.4) }}>
          <span className="text-2xl">{chosenStrategy.emoji}</span>
          <div className="flex-1">
            <b>Wave function collapsed.</b> <span className="text-white/65">{chosenProject.name} is now locked into <b style={{ color: hsl(chosenStrategy.hue, 90, 75) }}>{chosenStrategy.name}</b>. The other two timelines are in a drawer somewhere, sulking.</span>
          </div>
          <Button variant="ghost" className="!px-3 !py-1 text-xs" onClick={() => setChosen(null)}>Undo reality</Button>
        </div>
      )}

      <Panel className="mb-5" title="Experiment controls" icon="🧪">
        <div className="flex flex-wrap items-end gap-5">
          <div>
            <div className="mb-1.5 text-[11px] uppercase tracking-widest text-white/45">Project</div>
            <div className="flex flex-wrap gap-2">
              {PROJECTS.map((p) => (
                <button key={p.id} onClick={() => setProjectId(p.id)} className={`cursor-pointer rounded-xl border px-3 py-1.5 text-sm transition ${p.id === projectId ? "border-white/40 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>{p.emoji} {p.name}</button>
              ))}
            </div>
          </div>
          <label className="min-w-44">
            <div className="mb-1.5 flex justify-between text-[11px] uppercase tracking-widest text-white/45"><span>Chaos</span><span>{chaos}%</span></div>
            <input type="range" min={0} max={100} value={chaos} onChange={(e) => setChaos(Number(e.target.value))} className="w-full" />
          </label>
          <Button hue={290} onClick={() => setSeed((s) => s + 1)}>🎲 Re-roll the cosmos</Button>
        </div>
      </Panel>

      <Panel title="Timelines" icon="📈" hue={290} className="mb-5" right={
        <div className="flex gap-1.5">
          {(["mrr", "users", "sanity"] as Metric[]).map((m) => (
            <button key={m} onClick={() => setMetric(m)} className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs transition ${metric === m ? "bg-white/20 text-white" : "bg-white/5 text-white/55 hover:bg-white/10"}`}>{m === "mrr" ? "Revenue" : m === "users" ? "Users" : "Sanity"}</button>
          ))}
        </div>
      }>
        {simulating ? (
          <div className="flex h-[250px] flex-col items-center justify-center gap-3 text-sm text-white/55">
            <div className="animate-spin-slow text-5xl">🌀</div>
            Simulating 3 × 24 months of {project.name} <Typing />
          </div>
        ) : (
          <>
            <Chart universes={universes} metric={metric} month={month} simKey={seed * 1000 + projectId.length + chaos} />
            <div className="mt-2 flex items-center gap-3 text-xs text-white/55">
              <span>Scrub time</span>
              <input type="range" min={0} max={24} value={month} onChange={(e) => setMonth(Number(e.target.value))} className="flex-1" />
              <span className="w-14 text-right tabular-nums">{month === 0 ? "today" : `+${month} mo`}</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              {universes.map((u) => (
                <div key={u.strategy.id} className="rounded-xl border border-white/8 bg-white/[0.03] p-2">
                  <div style={{ color: hsl(u.strategy.hue, 90, 72) }}>{u.strategy.emoji} {u.strategy.name.split(" ")[0]}</div>
                  <div className="text-lg font-bold tabular-nums">{fmt(u.timeline[month][metric])}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </Panel>

      {!simulating && (
        <div className="grid gap-5 lg:grid-cols-3">
          {universes.map((u, i) => (
            <Panel key={u.strategy.id + seed} hue={u.strategy.hue} delay={i * 100} className={best === u ? "ring-1 ring-white/30" : ""}
              title={<span>{u.strategy.emoji} Universe {"ABC"[i]}: {u.strategy.name}</span>}
              right={best === u ? <Pill hue={150}>✨ most survivable</Pill> : undefined}>
              <p className="text-xs text-white/50">{u.strategy.blurb}</p>
              <p className="mt-3 text-sm font-medium italic text-white/85">"{u.headline}"</p>
              <div className="mt-4 flex items-center gap-4">
                <Ring value={u.survival} hue={u.strategy.hue} sub="survival" size={88} label={`${u.survival}%`} />
                <div className="flex-1 space-y-2">
                  <div className="text-xs text-white/50">Month 24 MRR</div>
                  <div className="text-2xl font-bold tabular-nums">{money(u.finalMrr)}</div>
                  <Meter value={u.finalSanity} hue={150} label="Sanity" />
                  <Meter value={u.regret} hue={0} label="Future regret" />
                </div>
              </div>
              <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-3 text-xs text-white/65">
                {u.events.map((e) => (
                  <li key={e.month + e.text} className="flex gap-2"><span className="w-9 shrink-0 text-white/35">+{e.month}mo</span>{e.text}</li>
                ))}
              </ul>
              <Button className="mt-4 w-full" hue={u.strategy.hue} onClick={() => setChosen({ projectId, strategyId: u.strategy.id, at: Date.now() })}>Collapse into this timeline</Button>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}
