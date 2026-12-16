import { useMemo, useState } from "react";
import { GRAVEYARD, TRENDS, matchTrends } from "../data/world";
import { Button, PageHeader, Panel, Pill, Typing, hsl } from "../ui";
import { compact, useLocalStorage } from "../lib";

export default function Graveyard() {
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [selId, setSelId] = useState<string | null>(null);
  const [rising, setRising] = useState<string | null>(null);
  const [revived, setRevived] = useLocalStorage<string[]>("solopolis.revived.v1", []);
  const [a, setA] = useState(GRAVEYARD[0].id);
  const [b, setB] = useState(GRAVEYARD[4].id);
  const [hybrid, setHybrid] = useState<null | { name: string; pitch: string; conf: number; cringe: number }>(null);

  const matches = useMemo(() => Object.fromEntries(GRAVEYARD.map((d) => [d.id, matchTrends(d)])), []);
  const best = (id: string) => matches[id]?.[0];

  const scan = () => {
    setScanning(true);
    setScanned(false);
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 2400);
  };

  const resurrect = (id: string) => {
    setRising(id);
    setTimeout(() => {
      setRevived((r) => (r.includes(id) ? r : [...r, id]));
      setRising(null);
    }, 1300);
  };

  const collide = () => {
    const A = GRAVEYARD.find((d) => d.id === a)!;
    const B = GRAVEYARD.find((d) => d.id === b)!;
    const name = A.name.slice(0, Math.ceil(A.name.length / 2)).replace(/\s+$/, "") + B.name.slice(Math.floor(B.name.length / 2)).toLowerCase();
    setHybrid({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      pitch: `${A.keywords[0]} × ${B.keywords[0]}: take "${A.pitch.replace(/\.$/, "")}", then fuse it with "${B.pitch.replace(/\.$/, "")}". It's the only product for people who need both and are afraid to admit it.`,
      conf: 40 + Math.round(Math.random() * 55),
      cringe: 20 + Math.round(Math.random() * 75),
    });
  };

  const sel = GRAVEYARD.find((d) => d.id === selId);
  const selMatch = sel ? best(sel.id) : undefined;

  return (
    <div>
      <PageHeader emoji="🪦" title="The Graveyard & Necromancer" subtitle="Every abandoned side project gets a tombstone. The Necromancer scans live trends and raises the dead whose time has finally come." reality="now">
        <Button hue={150} onClick={scan} disabled={scanning}>{scanning ? "Scanning the ether…" : scanned ? "🔁 Scan again" : "🔮 Scan trends for resurrections"}</Button>
      </PageHeader>

      {scanning && (
        <Panel className="scanline mb-5 overflow-hidden" hue={150}>
          <div className="flex items-center gap-3 text-sm text-emerald-200"><span className="text-2xl">🛰️</span> Cross-referencing 7 tombstones against Hacker News, Reddit, Google Trends and 40,000 App Store listings <Typing /></div>
        </Panel>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GRAVEYARD.map((d, i) => {
          const m = best(d.id);
          const alive = revived.includes(d.id);
          const glow = scanned && m && m.score >= 60 && !alive;
          return (
            <button
              key={d.id}
              onClick={() => setSelId(d.id)}
              className={`glass animate-rise relative cursor-pointer rounded-t-[56px] rounded-b-2xl px-4 pb-4 pt-8 text-center transition hover:-translate-y-1 ${rising === d.id ? "animate-grave" : ""} ${glow ? "animate-flicker" : ""}`}
              style={{
                animationDelay: `${i * 60}ms`,
                borderColor: alive ? hsl(150, 80, 55, 0.6) : glow ? hsl(150, 90, 60, 0.7) : undefined,
                boxShadow: alive ? `0 0 40px -6px ${hsl(150, 90, 55, 0.6)}` : glow ? `0 0 34px -8px ${hsl(150, 90, 55, 0.7)}` : undefined,
                filter: alive ? "none" : scanned && !glow ? "grayscale(0.7)" : undefined,
              }}
            >
              <div className="text-4xl">{alive ? d.emoji : d.emoji}</div>
              <div className="mt-1 text-base font-bold">{alive ? "🧟 " : ""}{d.name}</div>
              <div className="text-[11px] tracking-widest text-white/40">{d.born} – {alive ? "ALIVE" : d.died}</div>
              <div className="mt-2 text-xs italic text-white/60">"{d.epitaph}"</div>
              {scanned && m && !alive && (
                <div className="mt-3"><Pill hue={m.score >= 60 ? 150 : 45}>⚡ {m.score}% · {m.trend.name}</Pill></div>
              )}
              {alive && <div className="mt-3"><Pill hue={150}>resurrected</Pill></div>}
            </button>
          );
        })}
      </div>

      {sel && (
        <Panel key={sel.id} className="mt-5" hue={selMatch ? 150 : 270} title={<span>{sel.emoji} {sel.name} · autopsy report</span>} right={<Button variant="ghost" className="!px-3 !py-1 text-xs" onClick={() => setSelId(null)}>Close</Button>}>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2 text-sm">
              <p className="text-white/80">{sel.pitch}</p>
              <p className="text-white/55"><b className="text-white/75">Cause of death:</b> {sel.cause}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Pill hue={200}>{compact(sel.loc)} lines of code</Pill>
                <Pill hue={45}>★ {compact(sel.stars)}</Pill>
                {sel.keywords.map((k) => <Pill key={k} hue={280}>#{k}</Pill>)}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/25 p-3 text-sm">
              {!scanned ? (
                <p className="text-white/50">Run the trend scan to see if the world has caught up with this one.</p>
              ) : !selMatch ? (
                <p className="text-white/50">No trend matches. Let it rest. 🕊️</p>
              ) : (
                <>
                  <div className="text-[11px] uppercase tracking-widest text-emerald-300">Resurrection candidate · {selMatch.score}%</div>
                  <div className="mt-1 font-semibold">{selMatch.trend.emoji} {selMatch.trend.name} <span className="text-emerald-300">▲{selMatch.trend.delta}%</span></div>
                  <p className="mt-1 text-xs text-white/55">{selMatch.trend.blurb}</p>
                  <p className="mt-3 text-white/80"><b>Revival plan:</b> {sel.revivalPlan}</p>
                  <Button className="mt-3" hue={150} disabled={revived.includes(sel.id) || rising === sel.id} onClick={() => resurrect(sel.id)}>
                    {revived.includes(sel.id) ? "🧟 It lives" : "⚡ Resurrect"}
                  </Button>
                </>
              )}
            </div>
          </div>
        </Panel>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Panel title="Idea Collider" icon="💥" hue={320} right={<Pill hue={150}>🟢 buildable now</Pill>}>
          <p className="mb-3 text-xs text-white/50">Smash two corpses together. See what crawls out.</p>
          <div className="flex flex-wrap items-center gap-2">
            {[[a, setA], [b, setB]].map(([val, set], i) => (
              <select key={i} value={val as string} onChange={(e) => (set as (v: string) => void)(e.target.value)} className="min-w-0 flex-1 cursor-pointer rounded-lg border border-white/10 bg-black/40 px-2 py-2 text-sm outline-none">
                {GRAVEYARD.map((d) => <option key={d.id} value={d.id}>{d.emoji} {d.name}</option>)}
              </select>
            ))}
            <Button hue={320} onClick={collide}>💥 Collide</Button>
          </div>
          {hybrid && (
            <div key={hybrid.name + hybrid.conf} className="animate-rise mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-xl font-black text-gradient">{hybrid.name}</div>
              <p className="mt-1 text-sm text-white/70">{hybrid.pitch}</p>
              <div className="mt-2 flex gap-2"><Pill hue={150}>confidence {hybrid.conf}%</Pill><Pill hue={0}>cringe {hybrid.cringe}%</Pill></div>
            </div>
          )}
        </Panel>

        <Panel title="Resurrection Ward" icon="🧟" hue={150}>
          {revived.length === 0 ? (
            <p className="py-6 text-center text-sm text-white/40">Nothing alive yet. Scan, pick a tombstone, and raise something.</p>
          ) : (
            <ul className="space-y-2">
              {revived.map((id) => {
                const d = GRAVEYARD.find((x) => x.id === id)!;
                const t = best(id)?.trend ?? TRENDS[0];
                return (
                  <li key={id} className="animate-rise flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-2.5 text-sm">
                    <span className="text-2xl">{d.emoji}</span>
                    <div className="flex-1">
                      <div className="font-semibold">{d.name} <span className="text-xs text-emerald-300">riding "{t.name}"</span></div>
                      <div className="text-xs text-white/50">Week 1: {d.revivalPlan.split(",")[0]}.</div>
                    </div>
                    <button className="cursor-pointer text-xs text-white/40 hover:text-white" onClick={() => setRevived((r) => r.filter((x) => x !== id))}>bury</button>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
