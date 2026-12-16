import { useRef, useState } from "react";
import { COUNCIL } from "../data/world";
import { Button, PageHeader, Panel, Pill, Typing, hsl } from "../ui";
import { hashStr } from "../lib";

const PRESETS = ["Should I rewrite the backend in Rust?", "Should I charge $29/mo instead of $9/mo?", "Should I quit my job to go full-time?", "Do I need a co-founder?", "Is it time to kill Mood Ring OS?"];
const VOTES = [
  { k: "ship", label: "Ship it", emoji: "🚢", hue: 150 },
  { k: "wait", label: "Wait", emoji: "⏳", hue: 45 },
  { k: "burn", label: "Burn it down", emoji: "🔥", hue: 350 },
];

export default function Council() {
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const [shown, setShown] = useState(0);
  const timers = useRef<number[]>([]);

  const convene = (text: string) => {
    const t = text.trim();
    if (!t) return;
    timers.current.forEach(clearTimeout);
    setAsked(t);
    setShown(0);
    COUNCIL.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setShown(i + 1), 900 + i * 1300));
    });
  };

  const voteOf = (id: string) => VOTES[hashStr(asked + id) % 3];
  const tally = VOTES.map((v) => ({ ...v, n: COUNCIL.slice(0, shown).filter((m) => voteOf(m.id).k === v.k).length }));
  const done = shown >= COUNCIL.length;
  const winner = [...tally].sort((a, b) => b.n - a.n)[0];

  return (
    <div>
      <PageHeader emoji="👻" title="Council of Ghosts" subtitle="Rubber-duck debugging, but the duck is a tribunal of historical figures, one vengeful paperclip, and you at 61. Ask a question. They will disagree." reality="now" />
      <Panel className="mb-5" hue={190}>
        <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); convene(q); }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Put a decision before the Council…" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm outline-none focus:border-cyan-300/50" />
          <Button type="submit" hue={190} disabled={!q.trim()}>🕯️ Convene</Button>
        </form>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRESETS.map((p) => <button key={p} onClick={() => { setQ(p); convene(p); }} className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/65 hover:bg-white/12 hover:text-white">{p}</button>)}
        </div>
      </Panel>

      {asked && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            <div className="text-sm text-white/50">The Council considers: <i className="text-white/85">"{asked}"</i></div>
            {COUNCIL.slice(0, shown).map((m) => {
              const v = voteOf(m.id);
              const take = m.takes[hashStr(asked + m.id) % m.takes.length].replace("{q}", asked.replace(/\?$/, ""));
              return (
                <div key={m.id} className="glass animate-rise flex gap-3 rounded-2xl p-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl" style={{ background: hsl(m.hue, 80, 55, 0.2) }}>{m.emoji}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{m.name}</span>
                      <span className="text-[11px] text-white/40">{m.era} · {m.stance}</span>
                      <span className="ml-auto"><Pill hue={v.hue}>{v.emoji} {v.label}</Pill></span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{take}</p>
                  </div>
                </div>
              );
            })}
            {!done && <div className="glass inline-flex rounded-2xl px-4 py-3"><Typing /></div>}
          </div>
          <Panel title="The Vote" icon="🗳️" hue={190} className="h-fit">
            <div className="space-y-3">
              {tally.map((t) => (
                <div key={t.k}>
                  <div className="mb-1 flex justify-between text-xs"><span>{t.emoji} {t.label}</span><span className="tabular-nums">{t.n}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${(t.n / COUNCIL.length) * 100}%`, background: hsl(t.hue, 85, 58) }} /></div>
                </div>
              ))}
            </div>
            {done && (
              <div className="animate-grave mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                <div className="text-3xl">{winner.emoji}</div>
                <div className="font-bold">The Council says: {winner.label}</div>
                <div className="text-xs text-white/45">Non-binding. Mostly spooky.</div>
              </div>
            )}
          </Panel>
        </div>
      )}
    </div>
  );
}
