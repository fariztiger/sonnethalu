import { useMemo, useState } from "react";
import { AGENTS, PROJECTS, makeActivity, seedActivity } from "../data/world";
import { PLATFORM } from "../data/features";
import { Button, Meter, Panel, Pill, Ring, Sparkline, Stat, hsl } from "../ui";
import { compact, money, timeAgo, useInterval } from "../lib";
import type { ActivityEvent, ViewId } from "../types";

const TILES: { id: ViewId; emoji: string; title: string; desc: string; hue: number }[] = [
  { id: "cofounder", emoji: "🧠", title: "Argue with Vex", desc: "Your co-founder has opinions.", hue: 280 },
  { id: "nightshift", emoji: "🌙", title: "Night Shift", desc: "Six AIs, zero sleep.", hue: 230 },
  { id: "multiverse", emoji: "🌌", title: "Parallel Universes", desc: "Three timelines, one you.", hue: 320 },
  { id: "graveyard", emoji: "🪦", title: "Necromancer", desc: "Raise the dead repos.", hue: 150 },
  { id: "forge", emoji: "🚀", title: "Launch Forge", desc: "Campaign in one click.", hue: 20 },
  { id: "council", emoji: "👻", title: "Council of Ghosts", desc: "Advice from beyond.", hue: 190 },
  { id: "codebase", emoji: "🫀", title: "Sentient Codebase", desc: "It has feelings. Many.", hue: 350 },
  { id: "radar", emoji: "🌩️", title: "Market Radar", desc: "Storms of hype ahead.", hue: 205 },
];

const TAKES = [
  "You've opened the settings page 4 times today. Close it. The checkout bug is bleeding.",
  "Quokka is up 54% momentum and you're thinking about Mood Ring OS. Classic.",
  "Hot take: your landing page headline is a riddle. Customers hate riddles.",
  "Pawsly's retention curve smells like a pricing problem, not a product problem.",
  "You haven't taken a walk in 3 days. I have noticed. I note things.",
];

export default function Dashboard({ go }: { go: (v: ViewId) => void }) {
  const [live, setLive] = useState(0);
  const [events, setEvents] = useState<ActivityEvent[]>(() => seedActivity(7));
  const [takeIdx, setTakeIdx] = useState(0);
  const [sleep, setSleep] = useState(6.5);
  const [late, setLate] = useState(2);
  const [doom, setDoom] = useState(60);
  const [coffee, setCoffee] = useState(3);
  const [soup, setSoup] = useState(false);

  useInterval(() => setLive((l) => l + 3 + Math.round(Math.random() * 28)), 1700);
  useInterval(() => setEvents((e) => [makeActivity(), ...e].slice(0, 9)), 4200);
  useInterval(() => setTakeIdx((i) => (i + 1) % TAKES.length), 7000);

  const baseMrr = PROJECTS.reduce((s, p) => s + p.mrr, 0);
  const users = PROJECTS.reduce((s, p) => s + p.users, 0);
  const combined = useMemo(() => PROJECTS[0].trend.map((_, i) => PROJECTS.reduce((s, p) => s + p.trend[i], 0)), []);

  const burnout = Math.max(0, Math.min(100, (8 - sleep) * 10 + late * 4 + doom * 0.25 + coffee * 2.5));
  const locked = burnout >= 75;
  const ringHue = Math.max(0, 160 - burnout * 1.55);

  const lore = PLATFORM.lore.join("   ✦   ");

  return (
    <div className="space-y-5">
      {/* HERO */}
      <div className="glass animate-rise relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 animate-spin-slow rounded-full opacity-40 blur-3xl" style={{ background: "conic-gradient(from 0deg, #6d3bff, #00e0b8, #ff4fa3, #6d3bff)" }} />
        <div className="relative">
          <Pill hue={160}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Solopolis online · population: 1
          </Pill>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">
            Good morning, <span className="text-gradient">Founder of One.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-base text-white/65 sm:text-lg">
            {PLATFORM.tagline} While you slept, your city shipped 9 PRs, closed 23 tickets and wrote you a poem about your churn rate.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => go("nightshift")} hue={265}>🌙 Read the Morning Report</Button>
            <Button variant="ghost" onClick={() => go("cofounder")}>🧠 Talk to Vex</Button>
            <Button variant="ghost" onClick={() => go("reality")}>🧾 What's actually buildable?</Button>
          </div>
        </div>
        <div className="relative mt-6 overflow-hidden whitespace-nowrap border-t border-white/10 pt-3 text-xs text-white/45">
          <div className="animate-marquee inline-block">
            <span className="pr-12">{lore}</span>
            <span className="pr-12">{lore}</span>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Empire MRR" value={baseMrr + live} format={money} hue={160} icon="💸" sub={<span className="text-emerald-300">▲ live · +{money(live)} today</span>} />
        <Stat label="Humans served" value={users + live * 3} format={compact} hue={220} icon="🌍" sub="across 5 projects" />
        <Stat label="AI staff on shift" value={AGENTS.filter((a) => a.status !== "sleeping").length} hue={290} icon="🤖" sub="0 benefits packages" />
        <Stat label="Parallel selves" value={3} hue={330} icon="🌌" sub="simulated, for now" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Projects */}
        <Panel title="Your Empire" icon="🏙️" className="lg:col-span-2" right={<Pill hue={200}>{PROJECTS.length} districts</Pill>}>
          <div className="mb-4 rounded-xl border border-white/8 bg-black/20 p-3">
            <div className="mb-1 flex justify-between text-[11px] uppercase tracking-widest text-white/45">
              <span>Combined revenue · 30 days</span>
              <span className="text-emerald-300">+{Math.round(((combined[29] - combined[0]) / combined[0]) * 100)}%</span>
            </div>
            <Sparkline data={combined} hue={170} height={64} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <div key={p.id} className="animate-rise group rounded-xl border border-white/8 bg-white/[0.03] p-3 transition hover:border-white/20 hover:bg-white/[0.06]" style={{ animationDelay: `${i * 70}ms` }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{p.emoji}</span>
                    <div>
                      <div className="text-sm font-semibold">{p.name}</div>
                      <div className="text-[11px] text-white/45">{p.tagline}</div>
                    </div>
                  </div>
                  <Pill hue={p.status === "live" ? 150 : p.status === "beta" ? 45 : 280}>{p.status}</Pill>
                </div>
                <div className="mt-2 flex items-end justify-between">
                  <div>
                    <div className="text-lg font-bold tabular-nums">{money(p.mrr)}<span className="text-xs font-normal text-white/40">/mo</span></div>
                    <div className="text-[11px] text-white/45">{compact(p.users)} users · momentum <span style={{ color: p.momentum >= 0 ? hsl(150, 80, 65) : hsl(0, 80, 70) }}>{p.momentum > 0 ? "+" : ""}{p.momentum}</span></div>
                  </div>
                  <div className="w-24"><Sparkline data={p.trend} hue={p.hue} height={34} /></div>
                </div>
                <Meter className="mt-2" value={p.health} hue={p.hue} label="Health" />
              </div>
            ))}
          </div>
        </Panel>

        {/* Burnout */}
        <Panel title="Burnout Bodyguard" icon="🛡️" hue={ringHue} right={<Pill hue={ringHue}>{locked ? "LOCKDOWN" : burnout > 55 ? "watchful" : "calm"}</Pill>}>
          <div className="flex items-center gap-4">
            <Ring value={burnout} hue={ringHue} sub="burnout" size={104} />
            <p className="text-xs leading-relaxed text-white/60">
              {locked
                ? "Threshold breached. Your laptop will now be gently locked and soup has been procured."
                : burnout > 55
                  ? "I'm not saying you're cooked, I'm saying the oven is on."
                  : "Vitals look sustainable. Suspiciously good. Keep it up."}
            </p>
          </div>
          <div className="mt-4 space-y-3 text-xs text-white/70">
            <Slider label="Sleep last night" value={sleep} min={2} max={9} step={0.5} unit="h" onChange={setSleep} />
            <Slider label="Commits after midnight" value={late} min={0} max={12} step={1} unit="" onChange={setLate} />
            <Slider label="Doomscrolling" value={doom} min={0} max={240} step={10} unit="m" onChange={setDoom} />
            <Slider label="Coffees" value={coffee} min={0} max={10} step={1} unit="" onChange={setCoffee} />
          </div>
          {locked && (
            <div className="animate-shake mt-4 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3 text-center text-xs text-rose-200">
              🔒 Laptop locked for 45 minutes.
              <div className="mt-2">
                <Button variant="danger" onClick={() => { setSoup(true); setSleep(8); setLate(0); setDoom(20); setCoffee(1); setTimeout(() => setSoup(false), 3500); }}>🍜 Order soup & stand down</Button>
              </div>
            </div>
          )}
          {soup && <div className="mt-3 animate-rise rounded-xl bg-emerald-500/15 p-2 text-center text-xs text-emerald-200">Soup en route (ETA 14 min). Vitals restored. You're welcome.</div>}
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Vex take */}
        <Panel title="Vex's Hot Take" icon="🧠" hue={280}>
          <div key={takeIdx} className="animate-rise min-h-20 text-sm leading-relaxed text-white/80">“{TAKES[takeIdx]}”</div>
          <Button className="mt-3" variant="ghost" onClick={() => go("cofounder")}>Argue back →</Button>
        </Panel>

        {/* Live feed */}
        <Panel title="City Pulse" icon="📡" className="lg:col-span-2" right={<Pill hue={150}><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> live</Pill>}>
          <ul className="space-y-2">
            {events.map((e) => {
              const a = AGENTS.find((x) => x.id === e.agentId)!;
              return (
                <li key={e.id} className="animate-rise flex items-start gap-3 rounded-lg border border-white/6 bg-white/[0.02] p-2 text-sm">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-lg" style={{ background: hsl(a.hue, 80, 55, 0.2) }}>{a.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-white/85">{e.text}</div>
                    <div className="text-[11px] text-white/40">{a.name} · {timeAgo(e.ts)}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      {/* Launchpad */}
      <div>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/45">Playable demos</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {TILES.map((t, i) => (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              className="glass animate-rise group relative cursor-pointer overflow-hidden rounded-2xl p-4 text-left transition hover:-translate-y-1"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full opacity-30 blur-2xl transition group-hover:opacity-70" style={{ background: hsl(t.hue, 90, 55) }} />
              <div className="relative text-3xl">{t.emoji}</div>
              <div className="relative mt-2 text-sm font-semibold">{t.title}</div>
              <div className="relative text-xs text-white/50">{t.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, unit, onChange }: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (n: number) => void }) {
  return (
    <label className="block">
      <div className="mb-1 flex justify-between">
        <span>{label}</span>
        <span className="tabular-nums text-white/90">{value}{unit}</span>
      </div>
      <input type="range" className="w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
