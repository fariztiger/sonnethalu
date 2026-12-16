import { useRef, useState } from "react";
import { AGENTS, makeActivity } from "../data/world";
import type { ActivityEvent, AIAgent } from "../types";
import { Button, Meter, PageHeader, Panel, Pill, hsl } from "../ui";
import { useInterval } from "../lib";

const TASKS: Record<string, string[]> = {
  pixel: ["Polishing Quokka's invoice template", "A/B testing 3 empty states", "Designing a 404 page with personality"],
  buggs: ["Fuzzing the signup form with Unicode", "Hunting a memory leak in Gravelbox", "Stress-testing Stripe webhooks"],
  hype: ["Scheduling a launch thread", "Drafting a founder-story newsletter", "Pitching 6 podcasts"],
  mabel: ["Triaging the support inbox", "Writing a help-center article", "Turning an angry user into a fan"],
  kowalski: ["Reviewing DPA templates", "Scanning dependency licenses", "Drafting a better refund policy"],
  orla: ["Rebuilding the retention funnel", "Segmenting churned users", "Consulting the cohort tea leaves"],
};

const STATUS_HUE: Record<AIAgent["status"], number> = { working: 160, sleeping: 250, blocked: 20, celebrating: 300 };

const fmtTime = (ts: number) => new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

interface Report {
  prs: number;
  bugs: number;
  tickets: number;
  posts: number;
  saved: number;
}

export default function NightShift() {
  const [agents, setAgents] = useState<AIAgent[]>(AGENTS);
  const [feed, setFeed] = useState<ActivityEvent[]>([]);
  const [selected, setSelected] = useState<string>("pixel");
  const [sleeping, setSleeping] = useState(false);
  const [clock, setClock] = useState(0); // minutes since 23:00
  const [report, setReport] = useState<Report | null>(null);
  const [assign, setAssign] = useState("");
  const [toast, setToast] = useState("");
  const tally = useRef<Report>({ prs: 0, bugs: 0, tickets: 0, posts: 0, saved: 0 });
  const baseTs = useRef(0);

  const flash = (t: string) => {
    setToast(t);
    setTimeout(() => setToast(""), 2400);
  };

  useInterval(
    () => {
      // advance agents
      setAgents((as) =>
        as.map((a) => {
          if (a.status === "blocked" || a.status === "sleeping") return a;
          const inc = sleeping ? 3 + Math.random() * 7 : 0.5 + Math.random() * 2;
          let progress = a.progress + inc;
          let shipped = a.shipped;
          let task = a.task;
          if (progress >= 100) {
            progress = 0;
            shipped += 1;
            task = TASKS[a.id][Math.floor(Math.random() * TASKS[a.id].length)];
          }
          return { ...a, progress, shipped, task, status: a.status === "celebrating" && Math.random() < 0.1 ? "working" : a.status };
        }),
      );
      if (sleeping) {
        const next = clock + 12;
        setClock(next);
        if (next % 36 === 0 || Math.random() < 0.25) {
          const ev = makeActivity();
          ev.ts = baseTs.current + next * 60000;
          setFeed((f) => [ev, ...f].slice(0, 30));
          const t = tally.current;
          if (ev.kind === "ship") t.prs++;
          if (ev.kind === "bug") t.bugs++;
          if (ev.kind === "support") t.tickets += 3;
          if (ev.kind === "growth") t.posts++;
          t.saved += 18;
        }
        if (next >= 480) {
          setSleeping(false);
          setReport({ ...tally.current, tickets: tally.current.tickets + 6, prs: tally.current.prs + 2 });
        }
      } else if (Math.random() < 0.3) {
        const ev = makeActivity();
        setFeed((f) => [ev, ...f].slice(0, 30));
      }
    },
    sleeping ? 220 : 2200,
  );

  const goToBed = () => {
    const d = new Date();
    d.setHours(23, 0, 0, 0);
    baseTs.current = d.getTime();
    tally.current = { prs: 0, bugs: 0, tickets: 0, posts: 0, saved: 0 };
    setFeed([]);
    setReport(null);
    setClock(0);
    setSleeping(true);
    setAgents((as) => as.map((a) => (a.status === "sleeping" ? { ...a, status: "working" } : a)));
  };

  const sel = agents.find((a) => a.id === selected)!;
  const update = (id: string, patch: Partial<AIAgent>) => setAgents((as) => as.map((a) => (a.id === id ? { ...a, ...patch } : a)));

  const hh = String(Math.floor(((23 * 60 + clock) % 1440) / 60)).padStart(2, "0");
  const mm = String((23 * 60 + clock) % 60).padStart(2, "0");

  return (
    <div>
      <PageHeader emoji="🌙" title="The Night Shift" subtitle="A simulated company of six AI employees who work on your projects while you sleep. Click a colleague, give them a task, or put yourself to bed and fast-forward eight hours." reality="effort" />

      {/* Sleep bar */}
      <Panel className={`mb-5 overflow-hidden ${sleeping ? "scanline" : ""}`} hue={sleeping ? 250 : undefined}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-5xl">{sleeping ? "😴" : report ? "☀️" : "🛏️"}</div>
            <div>
              <div className="text-lg font-bold">{sleeping ? `Simulating night… ${hh}:${mm}` : report ? "You woke up. Your city did not." : "You're awake. Suspiciously."}</div>
              <div className="text-xs text-white/55">{sleeping ? "Agents are moving 5× faster while you dream." : "Hit the button to fast-forward through 8 hours of overnight work."}</div>
            </div>
          </div>
          <div className="flex min-w-60 flex-1 items-center justify-end gap-3">
            {sleeping && <Meter className="w-full max-w-xs" value={(clock / 480) * 100} hue={250} label="11:00 PM → 7:00 AM" />}
            <Button hue={250} onClick={goToBed} disabled={sleeping}>{sleeping ? "Sleeping…" : "🌙 Put me to bed (8h)"}</Button>
          </div>
        </div>
      </Panel>

      {report && (
        <Panel className="animate-grave mb-5" hue={45} title="☀️ Morning Report" right={<Button variant="ghost" className="!px-3 !py-1 text-xs" onClick={() => setReport(null)}>Dismiss</Button>}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              ["PRs opened", report.prs, "🔀"],
              ["Bugs found", report.bugs + 3, "🪲"],
              ["Tickets closed", report.tickets, "💌"],
              ["Posts scheduled", report.posts + 4, "📣"],
              ["Hours saved", Math.round(report.saved / 6), "⏱️"],
            ].map(([k, v, e]) => (
              <div key={k as string} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                <div className="text-2xl">{e}</div>
                <div className="text-2xl font-bold tabular-nums">{v}</div>
                <div className="text-[11px] text-white/50">{k}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-white/70">Orla's note: <em>"The retention curve was whispering again. I wrote it down. You're welcome."</em> Kowalski is still waiting on your signature.</p>
        </Panel>
      )}

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
          {agents.map((a, i) => (
            <button
              key={a.id}
              onClick={() => setSelected(a.id)}
              className={`glass animate-rise relative cursor-pointer overflow-hidden rounded-2xl p-4 text-left transition hover:-translate-y-0.5 ${selected === a.id ? "ring-2" : ""}`}
              style={{ animationDelay: `${i * 60}ms`, ["--tw-ring-color" as string]: hsl(a.hue, 90, 60, 0.7) }}
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl" style={{ background: hsl(a.hue, 90, 55, 0.25) }} />
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${a.status === "celebrating" ? "animate-floaty" : ""} ${a.status === "blocked" ? "animate-shake" : ""}`} style={{ background: hsl(a.hue, 80, 55, 0.2) }}>{a.emoji}</div>
                  <div>
                    <div className="font-semibold">{a.name}</div>
                    <div className="text-[11px] text-white/50">{a.role}</div>
                  </div>
                </div>
                <Pill hue={STATUS_HUE[a.status]}>{a.status}</Pill>
              </div>
              <div className="relative mt-3 min-h-9 text-xs text-white/70">{a.task}</div>
              <Meter className="relative mt-2" value={a.progress} hue={a.hue} />
              <div className="relative mt-2 text-[11px] text-white/40">{a.shipped} things shipped, ever</div>
            </button>
          ))}
        </div>

        <div className="space-y-5">
          <Panel title={`${sel.emoji} ${sel.name}`} hue={sel.hue} right={<Pill hue={STATUS_HUE[sel.status]}>{sel.status}</Pill>}>
            <p className="text-sm text-white/70">{sel.quirk}</p>
            <div className="mt-2 text-[11px] text-white/45">Compensation: {sel.salary}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="ghost" className="!px-3 !py-1.5 text-xs" onClick={() => { update(sel.id, { status: "celebrating" }); flash(`${sel.name} is glowing. Morale +9000.`); }}>💖 Give a compliment</Button>
              {sel.status === "blocked" && <Button hue={20} className="!px-3 !py-1.5 text-xs" onClick={() => { update(sel.id, { status: "working" }); flash("Approved. Kowalski is… smiling? It's unsettling."); }}>✅ Approve clause</Button>}
              {sel.status === "sleeping" && <Button hue={250} className="!px-3 !py-1.5 text-xs" onClick={() => update(sel.id, { status: "working" })}>☕ Wake up</Button>}
            </div>
            <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!assign.trim()) return; update(sel.id, { task: assign.trim(), progress: 0, status: sel.status === "blocked" ? "blocked" : "working" }); flash(`${sel.name}: "On it. Pretending this was my idea."`); setAssign(""); }}>
              <input value={assign} onChange={(e) => setAssign(e.target.value)} placeholder={`Assign a task to ${sel.name}…`} className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs outline-none focus:border-violet-400/60" />
              <Button type="submit" className="!px-3 !py-2 text-xs">Assign</Button>
            </form>
            {toast && <div className="animate-rise mt-3 rounded-lg bg-white/8 p-2 text-xs text-emerald-200">{toast}</div>}
          </Panel>

          <Panel title="Overnight Log" icon="📜" className="max-h-[420px] overflow-hidden">
            {feed.length === 0 && <div className="py-6 text-center text-xs text-white/40">Nothing yet. Put yourself to bed to see what happens at 3am.</div>}
            <ul className="max-h-80 space-y-2 overflow-y-auto pr-1">
              {feed.map((e) => {
                const a = agents.find((x) => x.id === e.agentId)!;
                return (
                  <li key={e.id} className="animate-rise flex gap-2 text-xs">
                    <span className="mt-0.5 w-10 shrink-0 tabular-nums text-white/35">{fmtTime(e.ts)}</span>
                    <span>{a.emoji}</span>
                    <span className="text-white/75">{e.text}</span>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
