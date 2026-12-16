import type {
  ActivityEvent,
  AIAgent,
  CodeComplaint,
  CouncilMember,
  DeadProject,
  Project,
  Strategy,
  Trend,
  Universe,
  UniversePoint,
} from "../types";
import { pick, rng, uid } from "../lib";

/* ───────────── Projects ───────────── */

function series(seed: number, base: number, drift: number, n = 30) {
  const r = rng(seed);
  const out: number[] = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v = Math.max(1, v * (1 + drift + (r() - 0.5) * 0.12));
    out.push(Math.round(v));
  }
  return out;
}

export const PROJECTS: Project[] = [
  {
    id: "pawsly",
    name: "Pawsly",
    emoji: "🐾",
    tagline: "Matchmaking for dog playdates",
    status: "live",
    mrr: 4210,
    users: 18240,
    health: 84,
    momentum: 38,
    hue: 162,
    trend: series(1, 2200, 0.025),
    stack: ["Next", "Postgres", "Expo"],
  },
  {
    id: "gravelbox",
    name: "Gravelbox",
    emoji: "🪨",
    tagline: "Self-hosted podcast CDN",
    status: "beta",
    mrr: 890,
    users: 640,
    health: 61,
    momentum: 12,
    hue: 32,
    trend: series(2, 400, 0.018),
    stack: ["Rust", "S3", "Svelte"],
  },
  {
    id: "moodring",
    name: "Mood Ring OS",
    emoji: "💍",
    tagline: "A calendar that predicts your mood",
    status: "stealth",
    mrr: 0,
    users: 52,
    health: 47,
    momentum: -9,
    hue: 292,
    trend: series(3, 20, 0.01),
    stack: ["Swift", "CoreML"],
  },
  {
    id: "quokka",
    name: "Quokka",
    emoji: "🦘",
    tagline: "Invoices that apologize for you",
    status: "live",
    mrr: 7330,
    users: 3120,
    health: 92,
    momentum: 54,
    hue: 200,
    trend: series(4, 3400, 0.03),
    stack: ["Remix", "Stripe", "SQLite"],
  },
  {
    id: "spoonful",
    name: "Spoonful",
    emoji: "🥄",
    tagline: "Recipes from a photo of your fridge",
    status: "beta",
    mrr: 1560,
    users: 9400,
    health: 70,
    momentum: 21,
    hue: 14,
    trend: series(5, 700, 0.028),
    stack: ["Vite", "Vision API"],
  },
];

/* ───────────── AI team ───────────── */

export const AGENTS: AIAgent[] = [
  {
    id: "pixel",
    name: "Pixel",
    role: "Designer",
    emoji: "🎨",
    hue: 320,
    quirk: "Weeps at inconsistent border radii.",
    status: "working",
    task: "Redesigning Pawsly's onboarding for 'less dread'",
    progress: 62,
    shipped: 41,
    salary: "$0.0004/hr + 1 compliment/day",
  },
  {
    id: "buggs",
    name: "Buggs",
    role: "QA",
    emoji: "🪲",
    hue: 130,
    quirk: "Breaks things with unsettling joy.",
    status: "working",
    task: "Fuzzing Quokka's invoice PDF export with emoji names",
    progress: 38,
    shipped: 128,
    salary: "$0.0002/hr + stale pizza (virtual)",
  },
  {
    id: "hype",
    name: "Hype",
    role: "Marketer",
    emoji: "📣",
    hue: 30,
    quirk: "Speaks exclusively in hooks.",
    status: "celebrating",
    task: "Scheduling 14 launch threads for Spoonful v2",
    progress: 91,
    shipped: 77,
    salary: "10% of vibes",
  },
  {
    id: "mabel",
    name: "Mabel",
    role: "Support",
    emoji: "💌",
    hue: 195,
    quirk: "Apologizes in 14 languages, sincerely.",
    status: "working",
    task: "Answering 23 tickets, 3 of which are poems",
    progress: 74,
    shipped: 903,
    salary: "$0.0003/hr + tea",
  },
  {
    id: "kowalski",
    name: "Counsel Kowalski",
    role: "Lawyer",
    emoji: "⚖️",
    hue: 255,
    quirk: "Reads Terms of Service for recreation.",
    status: "blocked",
    task: "Waiting on you to approve a GDPR clause (it's 'very small')",
    progress: 55,
    shipped: 19,
    salary: "Billable in haiku",
  },
  {
    id: "orla",
    name: "Orla",
    role: "Data Witch",
    emoji: "🔮",
    hue: 275,
    quirk: "Reads cohort charts like tea leaves.",
    status: "sleeping",
    task: "Dreaming of a retention curve for Mood Ring OS",
    progress: 12,
    shipped: 34,
    salary: "Moonlight and spreadsheets",
  },
];

const ACTIVITY_POOL: Record<string, { text: string; kind: ActivityEvent["kind"] }[]> = {
  pixel: [
    { text: "Pushed 3 icon variants to Pawsly. Chose the one that looks like it's smiling.", kind: "ship" },
    { text: "Found 7 different grays in the codebase. Consolidated them to 4. Wept.", kind: "ship" },
    { text: "Redrew the empty state; it now says 'nothing yet' with dignity.", kind: "weird" },
  ],
  buggs: [
    { text: "Broke checkout with a name containing a Klingon apostrophe. Filed #412.", kind: "bug" },
    { text: "Found a race condition in Gravelbox uploads. Very proud.", kind: "bug" },
    { text: "Regression suite green. Suspicious. Re-running with more chaos.", kind: "weird" },
  ],
  hype: [
    { text: "Drafted a 9-tweet thread titled 'I built X in a weekend (here's the 3-year truth)'.", kind: "growth" },
    { text: "Booked a podcast slot: 'Solo devs and the myth of balance'.", kind: "growth" },
    { text: "A.B. tested 5 subject lines. Winner: 'Quick question about your invoices'.", kind: "growth" },
  ],
  mabel: [
    { text: "Resolved ticket #8841: 'it's not working' (it was plugged in upside-down).", kind: "support" },
    { text: "Wrote a refund apology so kind the customer upgraded instead.", kind: "support" },
    { text: "Flagged a pattern: 12 people can't find the export button.", kind: "support" },
  ],
  kowalski: [
    { text: "Rewrote the privacy policy; it's now readable by humans. Legal is concerned.", kind: "legal" },
    { text: "Cross-checked 3 dependencies for license conflicts. One is a trap.", kind: "legal" },
    { text: "Drafted a cease-and-desist to a rival named 'Quokkaa'. Held it for your review.", kind: "legal" },
  ],
  orla: [
    { text: "Whispers: users who finish onboarding on Tuesdays churn 40% less.", kind: "growth" },
    { text: "Cohort 14 is behaving oddly. Orla says 'a full moon thing'.", kind: "weird" },
    { text: "Rebuilt the funnel in a dream. It's now in Metabase.", kind: "ship" },
  ],
};

export function makeActivity(agentId?: string): ActivityEvent {
  const id = agentId ?? pick(AGENTS).id;
  const e = pick(ACTIVITY_POOL[id]);
  return { id: uid(), ts: Date.now(), agentId: id, text: e.text, kind: e.kind };
}

export function seedActivity(n = 8): ActivityEvent[] {
  const out: ActivityEvent[] = [];
  for (let i = 0; i < n; i++) {
    const e = makeActivity();
    e.ts = Date.now() - (i + 1) * 1000 * 60 * (7 + i * 3);
    out.push(e);
  }
  return out;
}

/* ───────────── Trends / Radar ───────────── */

export const TRENDS: Trend[] = [
  { id: "t1", name: "Offline-first AI", emoji: "📴", heat: 86, delta: 14, keywords: ["offline", "sync", "local", "privacy"], blurb: "People are tired of cloud latency and cloud bills. Everything wants to run on-device." },
  { id: "t2", name: "Pet longevity tech", emoji: "🐕", heat: 78, delta: 22, keywords: ["pet", "dog", "social", "health"], blurb: "Humans are spending like their dog is a Series B startup." },
  { id: "t3", name: "Voice-only productivity", emoji: "🎙️", heat: 71, delta: 9, keywords: ["voice", "notes", "productivity", "audio"], blurb: "Screens fatigue. Talking to your todo list is back." },
  { id: "t4", name: "Retro-skeuomorphic UI", emoji: "📼", heat: 64, delta: 31, keywords: ["retro", "ui", "nostalgia", "design"], blurb: "Glossy buttons and fake wood grain are fashionable again." },
  { id: "t5", name: "Local LLM toys", emoji: "🧸", heat: 82, delta: 18, keywords: ["local", "llm", "chat", "toy"], blurb: "Tiny models in tiny hardware, doing delightful useless things." },
  { id: "t6", name: "Cozy fintech", emoji: "🧣", heat: 58, delta: 6, keywords: ["cozy", "fintech", "pet", "budget"], blurb: "Money apps that feel like a warm blanket instead of a spreadsheet." },
  { id: "t7", name: "Sleepmaxxing economy", emoji: "😴", heat: 74, delta: 25, keywords: ["sleep", "wellness", "audio", "health"], blurb: "Everyone is optimizing sleep and paying monthly for it." },
];

/* ───────────── Graveyard ───────────── */

export const GRAVEYARD: DeadProject[] = [
  {
    id: "d1",
    name: "Barkbook",
    emoji: "🐶",
    born: "Mar 2023",
    died: "Nov 2023",
    cause: "Founder got distracted by a shinier idea (a different dog app)",
    epitaph: "Fetched too early.",
    loc: 11200,
    stars: 214,
    keywords: ["pet", "dog", "social"],
    pitch: "A social network where dogs have profiles and owners are 'plus-ones'.",
    revivalPlan: "Rebrand as a pet-health community, add vet telemedicine referral, bolt onto Pawsly's user base.",
  },
  {
    id: "d2",
    name: "Whisperdesk",
    emoji: "🎤",
    born: "Jun 2022",
    died: "Feb 2023",
    cause: "Speech recognition was bad. Then it got great. Nobody told the founder.",
    epitaph: "Said 'um' once too often.",
    loc: 8300,
    stars: 97,
    keywords: ["voice", "notes", "productivity"],
    pitch: "Voice-first note taking for people who think while walking.",
    revivalPlan: "Swap the STT engine for an on-device model, ship as a watch app, add a 'ramble to doc' mode.",
  },
  {
    id: "d3",
    name: "Clippy's Revenge",
    emoji: "📎",
    born: "Jan 2021",
    died: "Aug 2021",
    cause: "Legal threat from an actual paperclip company (allegedly)",
    epitaph: "It looked like you were building a startup.",
    loc: 5400,
    stars: 1500,
    keywords: ["retro", "ui", "nostalgia"],
    pitch: "A nostalgic desktop assistant with a vindictive personality.",
    revivalPlan: "Position as a retro UI kit + AI sidekick. Skeuomorphic revival is mid-surge.",
  },
  {
    id: "d4",
    name: "Offlinr",
    emoji: "📴",
    born: "Sep 2020",
    died: "Apr 2021",
    cause: "'Who needs offline in 2021?'",
    epitaph: "Disconnected, but right.",
    loc: 24800,
    stars: 332,
    keywords: ["offline", "sync", "local"],
    pitch: "CRDT sync toolkit for apps that must work in a tunnel.",
    revivalPlan: "Relaunch as the sync layer for local-first AI apps. The core is already done.",
  },
  {
    id: "d5",
    name: "Pocketbank for Cats",
    emoji: "🐱",
    born: "Feb 2022",
    died: "May 2022",
    cause: "Cats refused to sign up",
    epitaph: "Invested in treats. Treats did not appreciate.",
    loc: 3100,
    stars: 41,
    keywords: ["cozy", "fintech", "pet", "budget"],
    pitch: "A budgeting app for the household, narrated by the family cat.",
    revivalPlan: "Soft-pivot to 'cozy budgeting for couples' with the cat as a mascot.",
  },
  {
    id: "d6",
    name: "LLaMa Lounge",
    emoji: "🦙",
    born: "Apr 2023",
    died: "Jul 2023",
    cause: "Laptop fan melted and so did morale",
    epitaph: "Too much model, not enough RAM.",
    loc: 7600,
    stars: 580,
    keywords: ["local", "llm", "chat"],
    pitch: "A chat room of small local models arguing about movies.",
    revivalPlan: "Today's 7B models fit in a phone. Ship it as a tiny desk toy / widget.",
  },
  {
    id: "d7",
    name: "Snoozle",
    emoji: "🌙",
    born: "Oct 2021",
    died: "Jan 2022",
    cause: "Couldn't stay awake to finish it",
    epitaph: "Gone to sleep.",
    loc: 4400,
    stars: 76,
    keywords: ["sleep", "wellness", "audio"],
    pitch: "Procedurally generated bedtime audio that adapts to your heart rate.",
    revivalPlan: "Hook into wearable APIs, add a subscription, ride the sleepmaxxing wave.",
  },
];

export function matchTrends(dead: DeadProject, trends: Trend[] = TRENDS) {
  return trends
    .map((t) => {
      const overlap = t.keywords.filter((k) => dead.keywords.includes(k)).length;
      const score = overlap === 0 ? 0 : Math.min(99, Math.round(overlap * 26 + t.heat * 0.28));
      return { trend: t, score, overlap };
    })
    .filter((m) => m.overlap > 0)
    .sort((a, b) => b.score - a.score);
}

/* ───────────── Council of Ghosts ───────────── */

export const COUNCIL: CouncilMember[] = [
  {
    id: "ada",
    name: "Ada Lovelace",
    emoji: "🧮",
    era: "1843",
    hue: 280,
    stance: "Poetical science",
    takes: [
      "Regarding \"{q}\": consider the Engine's perspective. If it can be expressed as a rule, ship the rule, then wonder at the pattern.",
      "On \"{q}\": elegance is not decoration. Abstract the repeated thing, and the rest becomes music.",
    ],
  },
  {
    id: "hopper",
    name: "Grace Hopper",
    emoji: "⚓",
    era: "1959",
    hue: 200,
    stance: "Ship first, apologise later",
    takes: [
      "\"{q}\"? The most dangerous phrase is 'we've always done it this way'. Try it this week. A ship in port is safe but that's not what ships are for.",
      "About \"{q}\": here's a nanosecond. That's how long you have before someone ships it before you.",
    ],
  },
  {
    id: "sun",
    name: "Sun Tzu",
    emoji: "🏯",
    era: "5th c. BC",
    hue: 15,
    stance: "Win before the battle",
    takes: [
      "\"{q}\": the supreme art is to win without fighting. Find the market nobody is defending and enter there.",
      "Of \"{q}\": know your runway and know your rivals' runways. Only then choose the terrain.",
    ],
  },
  {
    id: "marcus",
    name: "Marcus Aurelius",
    emoji: "🏛️",
    era: "170 AD",
    hue: 45,
    stance: "Control what you can",
    takes: [
      "\"{q}\": you may not control whether it succeeds, only the quality of your next commit. Make it a good one.",
      "Concerning \"{q}\": the obstacle is the way. The thing you dread is the work.",
    ],
  },
  {
    id: "clippy",
    name: "Clippy (Vengeful)",
    emoji: "📎",
    era: "1997–∞",
    hue: 340,
    stance: "Chaos with a smile",
    takes: [
      "It looks like you're asking \"{q}\". Would you like to (a) overthink it, (b) overthink it more, (c) rewrite in Rust?",
      "\"{q}\"? Bold. I have prepared 14 pop-ups of doubt. Click 'Not now' to continue.",
    ],
  },
  {
    id: "future",
    name: "You, Aged 61",
    emoji: "🧓",
    era: "2054",
    hue: 160,
    stance: "Regret minimiser",
    takes: [
      "\"{q}\": I was in that exact chair. The answer was always 'the one that ships'. Also, drink water.",
      "About \"{q}\": nobody remembers the architecture, kid. They remember that you finished.",
    ],
  },
];

/* ───────────── Sentient codebase ───────────── */

export const COMPLAINTS: CodeComplaint[] = [
  { id: "c1", file: "utils.ts", mood: "😭 grieving", severity: 5, text: "I'm 2,300 lines long and 40% of my exports are unused. I contain a function called doThing2. Nobody asked how I was." },
  { id: "c2", file: "auth/session.ts", mood: "😰 anxious", severity: 4, text: "There's a TODO from 2023 that says 'fix before launch'. We launched. I'm still waiting." },
  { id: "c3", file: "billing/webhook.ts", mood: "😤 resentful", severity: 4, text: "I handle money and have exactly zero tests. Zero. I'm just vibes and Stripe." },
  { id: "c4", file: "components/Button.tsx", mood: "🙃 passive-aggressive", severity: 2, text: "Oh sure, add another variant prop. I'm sure 19 booleans is a sustainable API." },
  { id: "c5", file: "package.json", mood: "🥀 overwhelmed", severity: 3, text: "I have 1,104 dependencies. I only know 40 of them personally." },
  { id: "c6", file: "legacy/old-api.js", mood: "🧓 ancient", severity: 3, text: "I'm in JavaScript. Everyone else moved to TypeScript. I'm not bitter. I'm just very dynamic." },
  { id: "c7", file: "tests/e2e.spec.ts", mood: "🫠 flaky", severity: 5, text: "I fail 1 in 7 runs and nobody knows why. Neither do I. Please just run me again." },
  { id: "c8", file: "README.md", mood: "🥺 lonely", severity: 1, text: "Last updated 14 months ago. It still says 'coming soon'. I believed it." },
];

/* ───────────── Parallel universes ───────────── */

export const STRATEGIES: Strategy[] = [
  { id: "rocket", name: "Blitzscale Berserker", emoji: "🚀", blurb: "Raise, hire, spend on growth, move absurdly fast.", hue: 345 },
  { id: "monk", name: "Quiet Compounding Monk", emoji: "🧘", blurb: "Ship weekly, no ads, stay tiny, delight 1,000 people.", hue: 160 },
  { id: "gremlin", name: "Chaos Gremlin Pivot", emoji: "🦎", blurb: "Pivot twice, make something weird, trust the vibes.", hue: 280 },
];

const EVENT_POOL: Record<Strategy["id"], string[]> = {
  rocket: [
    "Raised a $2.4M seed. Hired a Head of Vibes.",
    "Burned 40% of runway on a billboard in Times Square.",
    "Series A rumor starts on Twitter. You did not start it.",
    "Your cofounder (a different human) quits via a 4,000-word Notion doc.",
    "Went viral. Servers cried. You slept under your desk.",
    "Lost 11 days to a board meeting about a logo.",
  ],
  monk: [
    "Reached 100 paying customers. Sent each a handwritten note.",
    "Got a quietly glowing review in a niche newsletter.",
    "Turned down an acquisition. Bought a very good chair.",
    "Took a full month off. Revenue didn't notice.",
    "Wrote the docs of your dreams. Support dropped 30%.",
    "Customer sent you a jar of honey.",
  ],
  gremlin: [
    "Pivoted to 'AI for tarot'. It worked for 3 weeks.",
    "Accidentally built a product for competitive knitters.",
    "A famous streamer used it ironically, then unironically.",
    "Added a feature that deletes itself. Customers love it.",
    "Pivoted again. Your landing page is now a haiku.",
    "Rebranded 3 times. One of the names stuck: 'Glorp'.",
  ],
};

const HEADLINES = {
  great: [
    "You are now a minor deity in the Hacker News pantheon.",
    "The timeline where everything clicks. Savor it.",
    "You bought a boat. It is named 'Product-Market Fit'.",
  ],
  good: [
    "Solid, sustainable, and a little smug about it.",
    "A good life. Slightly caffeinated.",
    "You have a business that you actually like.",
  ],
  meh: [
    "Alive, but you check the dashboard like a nervous parent.",
    "Neither triumph nor disaster. A very respectable shrug.",
  ],
  bad: [
    "The runway ended, but the lessons were free.",
    "You're back to consulting and your landlord is relieved.",
    "A bold experiment. Condolences to the Notion workspace.",
  ],
};

export function simulateUniverse(
  project: Project,
  strategy: Strategy,
  seed: number,
  chaos = 50,
): Universe {
  const r = rng(seed * 997 + strategy.id.length * 131 + strategy.hue);
  const params = {
    rocket: { g: 0.2, v: 0.26, drain: 3.4, crash: 0.05, jackpot: 0.02 },
    monk: { g: 0.065, v: 0.04, drain: -0.4, crash: 0.004, jackpot: 0.005 },
    gremlin: { g: 0.045, v: 0.4, drain: 1.1, crash: 0.03, jackpot: 0.05 },
  }[strategy.id];

  const volMul = 0.4 + chaos / 60;
  const startMrr = Math.max(project.mrr, 300);
  let mrr = startMrr;
  let users = Math.max(project.users, 60);
  let sanity = 85;
  const timeline: UniversePoint[] = [{ month: 0, mrr: Math.round(mrr), users: Math.round(users), sanity }];
  const events: { month: number; text: string }[] = [];
  const pool = [...EVENT_POOL[strategy.id]].sort(() => r() - 0.5);
  const eventMonths = new Set<number>();
  while (eventMonths.size < 4) eventMonths.add(2 + Math.floor(r() * 22));

  for (let m = 1; m <= 24; m++) {
    const noise = (r() - 0.5) * 2 * params.v * volMul;
    let growth = params.g + noise;
    if (r() < params.crash * volMul) growth = -0.45 - r() * 0.2;
    if (r() < params.jackpot * volMul) growth = 1.2 + r() * 0.8;
    mrr = Math.max(0, mrr * (1 + growth));
    users = Math.max(0, users * (1 + growth * 1.1));
    sanity = Math.min(100, Math.max(0, sanity - params.drain + (r() - 0.5) * 3));
    if (strategy.id === "monk") sanity = Math.min(100, sanity + 1.1);
    if (eventMonths.has(m) && pool.length) events.push({ month: m, text: pool.pop()! });
    timeline.push({ month: m, mrr: Math.round(mrr), users: Math.round(users), sanity: Math.round(sanity) });
  }

  const finalMrr = timeline[24].mrr;
  const finalSanity = timeline[24].sanity;
  const ratio = finalMrr / startMrr;
  const survival = Math.round(Math.min(99, Math.max(3, finalSanity * 0.45 + Math.min(55, ratio * 7))));
  const regret = Math.round(Math.min(99, Math.max(2, 100 - (finalSanity * 0.55 + Math.min(45, ratio * 4)))));
  const tier = ratio > 12 ? "great" : ratio > 2.2 ? "good" : ratio > 0.6 ? "meh" : "bad";
  const headline = HEADLINES[finalSanity < 15 && tier === "great" ? "good" : tier][Math.floor(r() * HEADLINES[tier].length) % HEADLINES[tier].length];

  return { strategy, timeline, finalMrr, finalSanity, survival, regret, headline, events: events.sort((a, b) => a.month - b.month) };
}
