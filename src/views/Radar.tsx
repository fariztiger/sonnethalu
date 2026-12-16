import { useState } from "react";
import { GRAVEYARD, PROJECTS, TRENDS } from "../data/world";
import { PageHeader, Panel, Pill, hsl } from "../ui";

const POS: Record<string, [number, number]> = {
  t1: [22, 30], t2: [68, 24], t3: [45, 62], t4: [80, 66], t5: [30, 74], t6: [56, 40], t7: [14, 52],
};

const FORECAST = [
  ["Today", "☀️", "Clear skies for solo devs. Scattered 'AI wrapper' showers in the evening."],
  ["Tomorrow", "⛈️", "Hype front arriving from the west. Expect 6 new 'Show HN' posts about local LLMs."],
  ["This week", "🌪️", "Funding drought persists. Bootstrappers advised to carry umbrellas and invoices."],
  ["This quarter", "🌈", "Rare window of calm: retro UI + offline-first overlap. A good time to ship."],
];

export default function Radar() {
  const [sel, setSel] = useState("t2");
  const t = TRENDS.find((x) => x.id === sel)!;
  const hits = GRAVEYARD.filter((d) => d.keywords.some((k) => t.keywords.includes(k)));
  const mine = PROJECTS.filter((p) => t.keywords.some((k) => (p.tagline + p.name).toLowerCase().includes(k)));

  return (
    <div>
      <PageHeader emoji="🌩️" title="Market Weather Radar" subtitle="Trends rendered as weather systems. Bigger storm = hotter topic. Red edge = fast-forming. Click a cell to see which of your projects (living or dead) is in its path." reality="now" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel className="lg:col-span-2" hue={205} title="Live radar · Sector: Indie Hackers" icon="📡" right={<Pill hue={150}><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> sweeping</Pill>}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#04101a]">
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, transparent 0 18%, rgba(80,200,255,0.18) 18.5% 19%, transparent 19.5% 38%, rgba(80,200,255,0.18) 38.5% 39%, transparent 39.5% 58%, rgba(80,200,255,0.18) 58.5% 59%, transparent 59.5%), linear-gradient(rgba(80,200,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(80,200,255,0.1) 1px, transparent 1px)", backgroundSize: "100% 100%, 40px 40px, 40px 40px" }} />
            <div className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2" style={{ background: "conic-gradient(from 0deg, rgba(60,255,200,0.28), transparent 25%)", animation: "spin-slow 6s linear infinite", borderRadius: "50%" }} />
            {TRENDS.map((tr) => {
              const [x, y] = POS[tr.id];
              const size = 40 + tr.heat * 0.9;
              const hue = 200 - tr.delta * 5.5;
              return (
                <button key={tr.id} onClick={() => setSel(tr.id)} className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition hover:scale-110" style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: `radial-gradient(circle, ${hsl(hue, 95, 60, 0.85)} 0%, ${hsl(hue, 95, 50, 0.45)} 45%, transparent 72%)`, outline: sel === tr.id ? "2px solid rgba(255,255,255,0.8)" : "none", outlineOffset: 3 }}>
                  <span className="text-xl drop-shadow">{tr.emoji}</span>
                  <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white/80">{tr.name}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-3 text-[11px] text-white/45">
            <span>Calm</span><div className="h-2 w-28 rounded-full" style={{ background: `linear-gradient(90deg, ${hsl(200, 90, 55)}, ${hsl(100, 90, 55)}, ${hsl(40, 90, 55)}, ${hsl(0, 90, 55)})` }} /><span>Fast-forming</span>
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel key={t.id} title={`${t.emoji} ${t.name}`} hue={200 - t.delta * 5.5} right={<Pill hue={150}>▲ {t.delta}% / wk</Pill>}>
            <p className="text-sm text-white/70">{t.blurb}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{t.keywords.map((k) => <Pill key={k} hue={280}>#{k}</Pill>)}</div>
            <div className="mt-4 text-[11px] uppercase tracking-widest text-white/40">In the path of…</div>
            <ul className="mt-1.5 space-y-1 text-sm">
              {hits.map((d) => <li key={d.id}>🪦 {d.name} <span className="text-xs text-emerald-300">(resurrectable)</span></li>)}
              {mine.map((p) => <li key={p.id}>{p.emoji} {p.name} <span className="text-xs text-sky-300">(live — ride it)</span></li>)}
              {!hits.length && !mine.length && <li className="text-white/40">Nothing of yours. Pure opportunity.</li>}
            </ul>
          </Panel>
          <Panel title="Forecast" icon="🗓️">
            <ul className="space-y-2.5 text-xs">
              {FORECAST.map(([d, e, txt]) => <li key={d} className="flex gap-2.5"><span className="text-xl">{e}</span><div><div className="font-semibold text-white/85">{d}</div><div className="text-white/55">{txt}</div></div></li>)}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
