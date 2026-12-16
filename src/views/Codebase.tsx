import { useState } from "react";
import { COMPLAINTS } from "../data/world";
import { Button, Meter, PageHeader, Panel, Pill, Ring, hsl } from "../ui";

const THERAPY = [
  "…thanks. Nobody's said that to me in a while.",
  "I feel seen. Please add a test, though.",
  "Okay. I'll stop leaking memory. For you.",
  "That's the nicest commit message I've ever received.",
];

export default function Codebase() {
  const [healed, setHealed] = useState<Record<string, string>>({});
  const total = COMPLAINTS.reduce((s, c) => s + c.severity, 0);
  const remaining = COMPLAINTS.filter((c) => !healed[c.id]).reduce((s, c) => s + c.severity, 0);
  const happiness = Math.round(((total - remaining) / total) * 70 + 20);
  const beat = Math.max(0.5, 1.6 - happiness / 80);

  return (
    <div>
      <PageHeader emoji="🫀" title="Sentient Codebase" subtitle="Your repo woke up. Every file has a mood, a grievance and a severity score, all backed by real signals like churn, complexity and ignored TODOs. Run a therapy session." reality="now" />
      <div className="mb-5 grid gap-5 lg:grid-cols-3">
        <Panel title="Vitals" icon="🩺" hue={350} className="flex flex-col items-center justify-center text-center">
          <div className="text-6xl" style={{ animation: `floaty ${beat}s ease-in-out infinite` }}>🫀</div>
          <div className="mt-3"><Ring value={happiness} hue={happiness * 1.4} sub="happiness" /></div>
          <p className="mt-2 text-xs text-white/50">{happiness > 80 ? "The repo is humming. Concerning." : happiness > 50 ? "Stable, but sighing." : "Heart rate elevated. Please be gentle."}</p>
        </Panel>
        <Panel title="Real signals under the charm" icon="📊" className="lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <Meter value={78} hue={0} label="Churn hotspots (files edited weekly)" />
            <Meter value={42} hue={40} label="Dead exports" />
            <Meter value={23} hue={150} label="Test coverage" />
            <Meter value={64} hue={280} label="TODO age (oldest: 14 months)" />
          </div>
          <p className="mt-4 text-xs text-white/45">The comedy is a delivery mechanism. Underneath: git history, complexity metrics, dependency audit and coverage reports, which is exactly the stuff solo devs never look at.</p>
        </Panel>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {COMPLAINTS.map((c, i) => {
          const done = healed[c.id];
          return (
            <div key={c.id} className="glass animate-rise rounded-2xl p-4" style={{ animationDelay: `${i * 50}ms`, borderColor: done ? hsl(150, 80, 55, 0.4) : undefined }}>
              <div className="flex items-center justify-between">
                <code className="text-sm font-semibold text-cyan-200">{c.file}</code>
                <Pill hue={done ? 150 : 350 - c.severity * 14}>{done ? "🙂 soothed" : c.mood}</Pill>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/75">“{c.text}”</p>
              {done && <p className="animate-rise mt-2 rounded-lg bg-emerald-400/10 p-2 text-xs text-emerald-200">{done}</p>}
              <div className="mt-3 flex items-center justify-between">
                <div className="text-[11px] text-white/40">severity {"●".repeat(c.severity)}<span className="text-white/15">{"●".repeat(5 - c.severity)}</span></div>
                {!done && <Button variant="ghost" className="!px-3 !py-1 text-xs" onClick={() => setHealed((h) => ({ ...h, [c.id]: THERAPY[i % THERAPY.length] }))}>🛋️ Therapy session</Button>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
