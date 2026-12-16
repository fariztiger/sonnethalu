import { useState } from "react";
import { PROJECTS } from "../data/world";
import type { Project } from "../types";
import { Button, Meter, PageHeader, Panel, Pill, hsl } from "../ui";
import { useInterval } from "../lib";

type Tone = "hype" | "humble" | "unhinged";

const STEPS = ["Reading your repo & changelog", "Learning your voice from 400 tweets", "Writing the landing page", "Storyboarding the demo video", "Scheduling the launch thread"];

function campaign(p: Project, tone: Tone) {
  const H = {
    hype: { head: `${p.name} is here. ${p.tagline}, finally done right.`, cta: "Get early access →", open: "🚀 Launch day!", close: "RT if you want this to exist." },
    humble: { head: `${p.name}: ${p.tagline.toLowerCase()}, made by one person who cared too much.`, cta: "Take a look", open: "I made a small thing.", close: "Feedback welcome. Gentle, please." },
    unhinged: { head: `${p.name}. ${p.tagline}. We're not sure why this works either.`, cta: "Click it (we dare you)", open: "I have done a thing and I cannot undo it.", close: "Don't @ me. Actually, do." },
  }[tone];
  return {
    head: H.head,
    sub: `Built by a team of one, powered by a swarm of ${p.stack.join(", ")} and stubbornness.`,
    cta: H.cta,
    features: [
      ["⚡", "Fast on purpose", `${p.name} loads before you finish blinking.`],
      ["🧠", "Smart where it counts", "AI where it helps. Nowhere it doesn't."],
      ["🔒", "Yours, actually", "Your data stays yours. We checked twice."],
    ],
    tweets: [
      `${H.open} ${p.name} is live. ${p.tagline}.`,
      `Why I built ${p.name}: I got tired of the old way. So I spent 6 months fixing it. 🧵`,
      `${p.name} stats after day 1: ${Math.round(p.users / 40)} signups, 3 bugs, 1 existential crisis.`,
      `Behind the scenes of ${p.name}: ${p.stack.join(" + ")}, one very patient cat.`,
      H.close,
    ],
    ph: {
      title: `${p.name} — ${p.tagline}`,
      body: `Hey Product Hunt! I'm a solo dev and ${p.name} is my ${tone === "unhinged" ? "beautiful mistake" : "labor of love"}. ${p.tagline}. Built with ${p.stack.join(", ")}. Would love your thoughts, and your harshest feedback.`,
    },
    scenes: [
      { e: "😩", cap: "The problem", vo: `You've felt it. ${p.tagline.toLowerCase()} shouldn't be this hard.` },
      { e: p.emoji, cap: "Meet " + p.name, vo: `${p.name}. One tap. Done.` },
      { e: "🎬", cap: "Live demo", vo: "Watch it happen in 11 seconds. No cuts." },
      { e: "💬", cap: "Customer love", vo: "'I cancelled three other apps.' — a synthetic but extremely happy user" },
      { e: "🚀", cap: "Try it free", vo: `${H.cta.replace("→", "")}. Link below.` },
    ],
  };
}

export default function Forge() {
  const [pid, setPid] = useState(PROJECTS[4].id);
  const [tone, setTone] = useState<Tone>("hype");
  const [step, setStep] = useState(-1);
  const [tab, setTab] = useState<"landing" | "social" | "ph" | "video">("landing");
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState("");

  const p = PROJECTS.find((x) => x.id === pid)!;
  const c = campaign(p, tone);
  const forging = step >= 0 && step < STEPS.length;
  const ready = step >= STEPS.length;

  useInterval(() => setStep((s) => s + 1), forging ? 800 : null);
  useInterval(() => setScene((s) => (s + 1) % c.scenes.length), playing ? 2000 : null);

  const copy = (t: string) => {
    navigator.clipboard?.writeText(t).catch(() => {});
    setCopied(t);
    setTimeout(() => setCopied(""), 1200);
  };

  return (
    <div>
      <PageHeader emoji="🚀" title="Launch Forge" subtitle="One button. Landing page, launch thread, Product Hunt post and a demo-video storyboard, written in your voice for the product you pick." reality="effort" />

      <Panel className="mb-5" title="Ignite" icon="🔥" hue={20}>
        <div className="flex flex-wrap items-end gap-5">
          <div>
            <div className="mb-1.5 text-[11px] uppercase tracking-widest text-white/45">Product</div>
            <div className="flex flex-wrap gap-2">
              {PROJECTS.map((x) => (
                <button key={x.id} onClick={() => { setPid(x.id); setStep(-1); }} className={`cursor-pointer rounded-xl border px-3 py-1.5 text-sm ${x.id === pid ? "border-white/40 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>{x.emoji} {x.name}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1.5 text-[11px] uppercase tracking-widest text-white/45">Voice</div>
            <div className="flex gap-2">
              {(["hype", "humble", "unhinged"] as Tone[]).map((t) => (
                <button key={t} onClick={() => setTone(t)} className={`cursor-pointer rounded-xl border px-3 py-1.5 text-sm capitalize ${t === tone ? "border-white/40 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>{t}</button>
              ))}
            </div>
          </div>
          <Button hue={20} disabled={forging} onClick={() => { setStep(0); setTab("landing"); setPlaying(false); setScene(0); }}>🔨 Forge campaign</Button>
        </div>
        {step >= 0 && (
          <div className="mt-4 space-y-1.5">
            {STEPS.map((s, i) => (
              <div key={s} className={`flex items-center gap-2 text-xs transition ${i < step ? "text-emerald-300" : i === step ? "text-white" : "text-white/25"}`}>
                <span>{i < step ? "✔" : i === step ? "⚙️" : "○"}</span>{s}
              </div>
            ))}
            <Meter value={Math.min(100, (step / STEPS.length) * 100)} hue={20} className="pt-1" />
          </div>
        )}
      </Panel>

      {ready && (
        <Panel hue={p.hue} className="animate-grave">
          <div className="mb-4 flex flex-wrap gap-2">
            {([["landing", "🌐 Landing page"], ["social", "🐦 Launch thread"], ["ph", "😺 Product Hunt"], ["video", "🎬 Demo video"]] as const).map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm transition ${tab === k ? "bg-white/20" : "bg-white/5 text-white/60 hover:bg-white/10"}`}>{l}</button>
            ))}
          </div>

          {tab === "landing" && (
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0b18]">
              <div className="flex items-center gap-1.5 border-b border-white/8 bg-black/30 px-3 py-2">
                <i className="h-2.5 w-2.5 rounded-full bg-rose-400" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 rounded bg-white/8 px-3 py-0.5 text-[11px] text-white/50">{p.name.toLowerCase().replace(/\s/g, "")}.app</span>
              </div>
              <div className="px-6 py-10 text-center" style={{ background: `radial-gradient(500px 220px at 50% 0%, ${hsl(p.hue, 90, 55, 0.35)}, transparent)` }}>
                <div className="text-5xl">{p.emoji}</div>
                <h2 className="mx-auto mt-3 max-w-xl text-2xl font-black sm:text-3xl">{c.head}</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-white/60">{c.sub}</p>
                <button className="mt-5 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold text-white" style={{ background: `linear-gradient(135deg, ${hsl(p.hue, 85, 52)}, ${hsl(p.hue + 50, 85, 58)})` }}>{c.cta}</button>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {c.features.map(([e, t, d]) => (
                    <div key={t} className="rounded-xl border border-white/8 bg-white/[0.04] p-3 text-left">
                      <div className="text-xl">{e}</div><div className="text-sm font-semibold">{t}</div><div className="text-xs text-white/50">{d}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs italic text-white/40">“I cancelled three other apps.” — a synthetic customer, clearly labelled as such</p>
              </div>
            </div>
          )}

          {tab === "social" && (
            <ol className="space-y-2">
              {c.tweets.map((t, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3 text-sm">
                  <span className="mt-0.5 text-xs text-white/35">{i + 1}/{c.tweets.length}</span>
                  <span className="flex-1 text-white/85">{t}</span>
                  <button onClick={() => copy(t)} className="cursor-pointer rounded-md bg-white/8 px-2 py-1 text-[11px] hover:bg-white/15">{copied === t ? "Copied ✓" : "Copy"}</button>
                </li>
              ))}
              <li className="pt-1 text-xs text-white/40">⏰ Hype has scheduled these for Tue 12:01 PT, staggered 14 minutes apart.</li>
            </ol>
          )}

          {tab === "ph" && (
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center gap-3"><span className="text-4xl">{p.emoji}</span><div><div className="font-bold">{c.ph.title}</div><Pill hue={20}>▲ 0 · waiting for launch</Pill></div></div>
              <p className="mt-3 text-sm text-white/70">{c.ph.body}</p>
              <Button variant="ghost" className="mt-3 !px-3 !py-1.5 text-xs" onClick={() => copy(c.ph.body)}>{copied === c.ph.body ? "Copied ✓" : "Copy maker comment"}</Button>
            </div>
          )}

          {tab === "video" && (
            <div>
              <div className="relative flex aspect-video max-h-96 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10" style={{ background: `radial-gradient(circle at 50% 40%, ${hsl(p.hue, 80, 40, 0.5)}, #07070f 70%)` }}>
                <div key={scene} className="animate-rise text-center">
                  <div className="text-7xl">{c.scenes[scene].e}</div>
                  <div className="mt-3 text-lg font-bold">{c.scenes[scene].cap}</div>
                  <div className="mx-auto mt-2 max-w-md px-4 text-sm text-white/70">“{c.scenes[scene].vo}”</div>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex gap-1 p-3">
                  {c.scenes.map((_, i) => <div key={i} className="h-1 flex-1 rounded-full" style={{ background: i <= scene ? hsl(p.hue, 90, 65) : "rgba(255,255,255,0.15)" }} />)}
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Button hue={p.hue} onClick={() => setPlaying((x) => !x)}>{playing ? "⏸ Pause" : "▶ Play storyboard"}</Button>
                <span className="text-xs text-white/45">Scene {scene + 1}/{c.scenes.length} · 0:{String(15 + c.scenes.length * 3)} · voiceover: "Calm Founder (v3)"</span>
              </div>
            </div>
          )}
        </Panel>
      )}
    </div>
  );
}
