import { useEffect, useState } from "react";
import type { ViewId } from "./types";
import { FEATURES, PLATFORM } from "./data/features";
import { cn } from "./utils/cn";
import Dashboard from "./views/Dashboard";
import CoFounder from "./views/CoFounder";
import NightShift from "./views/NightShift";
import Multiverse from "./views/Multiverse";
import Graveyard from "./views/Graveyard";
import Forge from "./views/Forge";
import Council from "./views/Council";
import Codebase from "./views/Codebase";
import Radar from "./views/Radar";
import Atlas from "./views/Atlas";
import Reality from "./views/Reality";

const NAV: { id: ViewId; emoji: string; label: string; group: string }[] = [
  { id: "dashboard", emoji: "🏙️", label: "Command Deck", group: "Home" },
  { id: "cofounder", emoji: "🧠", label: "Vex · Co-Founder", group: "Crew" },
  { id: "nightshift", emoji: "🌙", label: "Night Shift", group: "Crew" },
  { id: "council", emoji: "👻", label: "Council of Ghosts", group: "Crew" },
  { id: "multiverse", emoji: "🌌", label: "Parallel Universes", group: "Strategy" },
  { id: "radar", emoji: "🌩️", label: "Market Radar", group: "Strategy" },
  { id: "graveyard", emoji: "🪦", label: "Graveyard", group: "Strategy" },
  { id: "forge", emoji: "🚀", label: "Launch Forge", group: "Ship" },
  { id: "codebase", emoji: "🫀", label: "Sentient Codebase", group: "Ship" },
  { id: "atlas", emoji: "🗺️", label: "Feature Atlas", group: "Vision" },
  { id: "reality", emoji: "🧾", label: "Reality Check", group: "Vision" },
];

const BOOT = [
  "SOLOPOLIS v10.0.0 (codename: Lone Wolf)",
  "mounting your side projects ........ 12 found, 7 deceased",
  "waking Vex ........................ she's already annoyed",
  "calibrating night shift ........... 6 employees, 0 salaries",
  "opening parallel universes ........ 3 of 3 stable-ish",
  "checking your sleep ............... ⚠ not great",
  "population: 1",
];

function Boot({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= BOOT.length) {
      const t = setTimeout(onDone, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setN((x) => x + 1), 330);
    return () => clearTimeout(t);
  }, [n, onDone]);
  return (
    <div onClick={onDone} className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#04040a] p-6">
      <div className="text-gradient text-5xl font-black tracking-[0.3em] sm:text-7xl">SOLOPOLIS</div>
      <div className="mt-2 text-sm text-white/50">{PLATFORM.tagline}</div>
      <div className="font-mono-display mt-10 w-full max-w-xl space-y-1 text-xs text-emerald-300/85">
        {BOOT.slice(0, n).map((l) => <div key={l} className="animate-rise">{"> "}{l}</div>)}
      </div>
      <div className="mt-8 text-[11px] text-white/30">click to skip</div>
    </div>
  );
}

export default function App() {
  const initial = (window.location.hash.replace("#", "") as ViewId) || "dashboard";
  const [view, setView] = useState<ViewId>(NAV.some((n) => n.id === initial) ? initial : "dashboard");
  const [booted, setBooted] = useState(() => sessionStorage.getItem("solopolis.booted") === "1");

  const go = (v: ViewId) => {
    setView(v);
    window.location.hash = v;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const count = (r: string) => FEATURES.filter((f) => f.reality === r).length;
  const groups = Array.from(new Set(NAV.map((n) => n.group)));

  return (
    <div className="relative min-h-screen">
      <div className="aurora" />
      <div className="grid-bg" />
      {!booted && <Boot onDone={() => { sessionStorage.setItem("solopolis.booted", "1"); setBooted(true); }} />}

      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/8 bg-black/20 p-4 backdrop-blur-xl lg:flex">
          <button onClick={() => go("dashboard")} className="mb-6 cursor-pointer text-left">
            <div className="text-gradient text-2xl font-black tracking-[0.2em]">SOLOPOLIS</div>
            <div className="text-[11px] text-white/40">{PLATFORM.tagline}</div>
          </button>
          <nav className="flex-1 space-y-4 overflow-y-auto">
            {groups.map((g) => (
              <div key={g}>
                <div className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/30">{g}</div>
                {NAV.filter((n) => n.group === g).map((n) => (
                  <button key={n.id} onClick={() => go(n.id)} className={cn("flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm transition", view === n.id ? "bg-white/12 text-white shadow-inner" : "text-white/60 hover:bg-white/6 hover:text-white")}>
                    <span className="text-lg">{n.emoji}</span>{n.label}
                  </button>
                ))}
              </div>
            ))}
          </nav>
          <button onClick={() => go("atlas")} className="glass mt-4 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs">
            <span>🟢 {count("now")}</span><span>🟡 {count("effort")}</span><span>🔴 {count("fantasy")}</span>
          </button>
          <div className="mt-3 text-center text-[10px] text-white/30">Population: 1 · localStorage only</div>
        </aside>

        <main className="min-w-0 flex-1">
          {/* Mobile nav */}
          <div className="sticky top-0 z-20 flex gap-1 overflow-x-auto border-b border-white/8 bg-black/50 p-2 backdrop-blur-xl lg:hidden">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className={cn("flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs", view === n.id ? "bg-white/15 text-white" : "text-white/55")}>
                <span>{n.emoji}</span>{n.label}
              </button>
            ))}
          </div>
          <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8" key={view}>
            {view === "dashboard" && <Dashboard go={go} />}
            {view === "cofounder" && <CoFounder />}
            {view === "nightshift" && <NightShift />}
            {view === "multiverse" && <Multiverse />}
            {view === "graveyard" && <Graveyard />}
            {view === "forge" && <Forge />}
            {view === "council" && <Council />}
            {view === "codebase" && <Codebase />}
            {view === "radar" && <Radar />}
            {view === "atlas" && <Atlas go={go} />}
            {view === "reality" && <Reality go={go} />}
          </div>
        </main>
      </div>
    </div>
  );
}
