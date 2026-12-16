import { useState } from "react";
import { FEATURES, REALITY_META } from "../data/features";
import type { Feature, Reality, ViewId } from "../types";
import { Button, PageHeader, RealityBadge, hsl } from "../ui";

function Dots({ n, hue }: { n: number; hue: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => <i key={i} className="h-1.5 w-3 rounded-full" style={{ background: i <= n ? hsl(hue, 90, 62) : "rgba(255,255,255,0.12)" }} />)}
    </span>
  );
}

export default function Atlas({ go }: { go: (v: ViewId) => void }) {
  const [filter, setFilter] = useState<Reality | "all">("all");
  const [open, setOpen] = useState<Feature | null>(null);
  const list = FEATURES.filter((f) => filter === "all" || f.reality === filter);
  const count = (r: Reality) => FEATURES.filter((f) => f.reality === r).length;

  return (
    <div>
      <PageHeader emoji="🗺️" title="Feature Atlas" subtitle={`All ${FEATURES.length} ideas in the Solopolis vision, each honestly labelled. Tap a card for the lore and the reality check.`} />
      <div className="mb-5 flex flex-wrap gap-2">
        <button onClick={() => setFilter("all")} className={`cursor-pointer rounded-xl border px-3 py-1.5 text-sm ${filter === "all" ? "border-white/40 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>All · {FEATURES.length}</button>
        {(Object.keys(REALITY_META) as Reality[]).map((r) => (
          <button key={r} onClick={() => setFilter(r)} className={`cursor-pointer rounded-xl border px-3 py-1.5 text-sm ${filter === r ? "border-white/40 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>{REALITY_META[r].emoji} {REALITY_META[r].label} · {count(r)}</button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((f, i) => (
          <button key={f.id} onClick={() => setOpen(f)} className="glass animate-rise group relative cursor-pointer overflow-hidden rounded-2xl p-4 text-left transition hover:-translate-y-1" style={{ animationDelay: `${i * 30}ms` }}>
            <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30 blur-2xl transition group-hover:opacity-70" style={{ background: hsl(REALITY_META[f.reality].hue, 90, 55) }} />
            <div className="relative flex items-start justify-between">
              <span className="text-3xl">{f.emoji}</span>
              <RealityBadge reality={f.reality} compact />
            </div>
            <div className="relative mt-2 font-semibold leading-snug">{f.name}</div>
            <p className="relative mt-1 line-clamp-3 text-xs text-white/55">{f.pitch}</p>
            {f.view && <div className="relative mt-2 text-[11px] text-cyan-300">▶ playable demo</div>}
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div className="glass animate-grave max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6" style={{ background: "rgba(14,14,28,0.95)" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <span className="text-5xl">{open.emoji}</span>
              <RealityBadge reality={open.reality} />
            </div>
            <h2 className="mt-3 text-xl font-bold">{open.name}</h2>
            <p className="mt-2 text-sm text-white/75">{open.pitch}</p>
            <p className="mt-2 text-sm italic text-white/45">“{open.lore}”</p>
            <div className="mt-4 rounded-xl border p-3 text-sm" style={{ borderColor: hsl(REALITY_META[open.reality].hue, 80, 55, 0.4), background: hsl(REALITY_META[open.reality].hue, 80, 55, 0.08) }}>
              <b>Reality check:</b> {open.realityNote}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-white/60">
              <div>Build difficulty<div className="mt-1"><Dots n={open.difficulty} hue={20} /></div></div>
              <div>Value to a solo dev<div className="mt-1"><Dots n={open.value} hue={160} /></div></div>
            </div>
            <div className="mt-5 flex gap-2">
              {open.view && <Button hue={260} onClick={() => { go(open.view!); setOpen(null); }}>▶ Open demo</Button>}
              <Button variant="ghost" onClick={() => setOpen(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
