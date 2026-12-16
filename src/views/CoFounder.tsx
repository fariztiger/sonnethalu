import { useEffect, useRef, useState } from "react";
import type { ChatMessage, Stance } from "../types";
import { FUTURE_STANDUP, PRIORITY_TASKS, SUGGESTIONS, VEX_ORDER, vexReply, type VexMood } from "../data/vex";
import { Button, Meter, PageHeader, Panel, Pill, Typing, hsl } from "../ui";
import { uid, useLocalStorage } from "../lib";

const STANCE_META: Record<Stance, { label: string; hue: number; emoji: string }> = {
  agree: { label: "agrees", hue: 150, emoji: "🤝" },
  argue: { label: "pushes back", hue: 20, emoji: "⚔️" },
  roast: { label: "roasts", hue: 350, emoji: "🔥" },
  hype: { label: "hyped", hue: 290, emoji: "⚡" },
  worry: { label: "concerned", hue: 210, emoji: "🫂" },
};

const GREETING: ChatMessage = {
  id: "greet",
  from: "vex",
  ts: Date.now(),
  stance: "argue",
  text: "I've read your backlog, your commit history and your 2am Notion pages. We need to talk about priorities. Pick a fight, or use the Priority Arena on the right.",
};

export default function CoFounder() {
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>("solopolis.chat.v1", [GREETING]);
  const [mood, setMood] = useLocalStorage<VexMood>("solopolis.vexmood.v1", { patience: 70, sass: 40, hype: 50 });
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [order, setOrder] = useState(PRIORITY_TASKS.map((t) => t.id));
  const box = useRef<HTMLDivElement>(null);
  const turn = useRef(messages.length);

  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const applyMood = (d: Partial<VexMood>) =>
    setMood((m) => ({
      patience: clamp(m.patience + (d.patience ?? 0)),
      sass: clamp(m.sass + (d.sass ?? 0)),
      hype: clamp(m.hype + (d.hype ?? 0)),
    }));

  const vexSays = (text: string, stance?: Stance, delay = 1100) => {
    setTyping(true);
    setTimeout(() => {
      setMessages((ms) => [...ms, { id: uid(), from: "vex", text, ts: Date.now(), stance }]);
      setTyping(false);
    }, delay);
  };

  const send = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMessages((ms) => [...ms, { id: uid(), from: "me", text: t, ts: Date.now() }]);
    setInput("");
    const r = vexReply(t, turn.current++);
    applyMood(r.mood);
    vexSays(r.text, r.stance, 800 + Math.random() * 900);
  };

  const standup = () => {
    if (typing) return;
    FUTURE_STANDUP.forEach((line, i) =>
      setTimeout(() => setMessages((ms) => [...ms, { id: uid(), from: "vex", text: line, ts: Date.now(), stance: i === 0 ? "worry" : undefined }]), 600 + i * 1300),
    );
  };

  const move = (i: number, d: number) =>
    setOrder((o) => {
      const n = [...o];
      const j = i + d;
      if (j < 0 || j >= n.length) return o;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  const submitOrder = () => {
    const label = (id: string) => PRIORITY_TASKS.find((t) => t.id === id)!.label;
    const idx = order.findIndex((id, i) => id !== VEX_ORDER[i]);
    setMessages((ms) => [...ms, { id: uid(), from: "me", text: `My priorities: ${order.map((id, i) => `${i + 1}. ${label(id)}`).join("; ")}`, ts: Date.now() }]);
    if (idx === -1) {
      applyMood({ patience: 15, sass: -10 });
      vexSays("…That's exactly my ranking. I'm suspicious. Are you feeling okay? Good. Proud of you. Don't make it weird.", "agree");
    } else {
      applyMood({ patience: -9, sass: 10 });
      const youPut = label(order[idx]);
      const shouldBe = label(VEX_ORDER[idx]);
      vexSays(`Slot #${idx + 1}: you put "${youPut}". It should be "${shouldBe}". One of those pays rent and the other one is a mood. Reorder, then try me again.`, "argue");
    }
  };

  return (
    <div>
      <PageHeader emoji="🧠" title="Vex — your Co-Founder" subtitle="An AI co-founder with opinions. It remembers your patterns, argues about priorities and does not accept 'quick refactor' as a business plan." reality="now" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel className="flex h-[640px] flex-col lg:col-span-2" hue={280} title="Terminal ∙ #war-room" icon="💬" right={<div className="flex gap-2"><Button variant="ghost" className="!px-3 !py-1 text-xs" onClick={standup}>⏳ Future-Self Standup</Button><Button variant="ghost" className="!px-3 !py-1 text-xs" onClick={() => { setMessages([GREETING]); setMood({ patience: 70, sass: 40, hype: 50 }); }}>Reset</Button></div>}>
          <div ref={box} className="-mx-1 flex-1 space-y-3 overflow-y-auto px-1 pb-2">
            {messages.map((m) => {
              const s = m.stance ? STANCE_META[m.stance] : null;
              return m.from === "vex" ? (
                <div key={m.id} className="animate-rise flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-lg">🧠</div>
                  <div className="max-w-[85%]">
                    <div className="mb-1 flex items-center gap-2 text-[11px] text-white/45">
                      Vex {s && <Pill hue={s.hue}>{s.emoji} {s.label}</Pill>}
                    </div>
                    <div className="rounded-2xl rounded-tl-sm border border-white/8 bg-white/[0.05] px-3.5 py-2.5 text-sm leading-relaxed text-white/90">{m.text}</div>
                  </div>
                </div>
              ) : (
                <div key={m.id} className="animate-rise flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-indigo-500/80 to-violet-500/80 px-3.5 py-2.5 text-sm text-white">{m.text}</div>
                </div>
              );
            })}
            {typing && (
              <div className="flex gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-lg">🧠</div>
                <div className="rounded-2xl rounded-tl-sm border border-white/8 bg-white/[0.05] px-4 py-3"><Typing /></div>
              </div>
            )}
          </div>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => send(s)} className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/65 transition hover:bg-white/12 hover:text-white">{s}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Pitch Vex something. Try 'let's rewrite it in Rust'…" className="flex-1 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm outline-none placeholder:text-white/30 focus:border-violet-400/60" />
            <Button type="submit" disabled={typing || !input.trim()}>Send</Button>
          </form>
        </Panel>

        <div className="space-y-5">
          <Panel title="Vex's Mood" icon="🎚️" delay={80}>
            <div className="space-y-3">
              <Meter value={mood.patience} hue={160} label="Patience with you" />
              <Meter value={mood.sass} hue={20} label="Sass level" />
              <Meter value={mood.hype} hue={290} label="Hype" />
            </div>
            <p className="mt-3 text-[11px] text-white/45">
              {mood.patience < 25 ? "Vex is one 'quick refactor' away from muting you." : mood.sass > 70 ? "Vex is in full roast mode." : "Vex is tolerating you. For now."}
            </p>
          </Panel>

          <Panel title="Priority Arena" icon="⚔️" delay={140} right={<Pill hue={30}>win an argument</Pill>}>
            <p className="mb-2 text-xs text-white/50">Rank today's work. Vex has Opinions.</p>
            <ol className="space-y-1.5">
              {order.map((id, i) => (
                <li key={id} className="flex items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-2 py-1.5 text-xs">
                  <span className="w-4 text-white/40">{i + 1}</span>
                  <span className="flex-1">{PRIORITY_TASKS.find((t) => t.id === id)!.label}</span>
                  <button onClick={() => move(i, -1)} className="cursor-pointer rounded px-1.5 text-white/50 hover:bg-white/10 hover:text-white">↑</button>
                  <button onClick={() => move(i, 1)} className="cursor-pointer rounded px-1.5 text-white/50 hover:bg-white/10 hover:text-white">↓</button>
                </li>
              ))}
            </ol>
            <Button className="mt-3 w-full" hue={20} onClick={submitOrder} disabled={typing}>Submit to Vex</Button>
          </Panel>

          <Panel title="Vex remembers" icon="📓" delay={200}>
            <ul className="space-y-1.5 text-xs text-white/60">
              {["You said 'quick refactor' 14 times. Total hours: 212.", "Your best shipping days follow a walk.", "You underprice everything by ~35%.", "Fridays: you break prod. Always."].map((x) => (
                <li key={x} className="flex gap-2"><span style={{ color: hsl(280, 90, 70) }}>▸</span>{x}</li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));
