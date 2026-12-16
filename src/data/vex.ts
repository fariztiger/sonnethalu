import type { Stance } from "../types";

export interface VexMood {
  patience: number;
  sass: number;
  hype: number;
}

interface Rule {
  re: RegExp;
  stance: Stance;
  replies: string[];
}

const RULES: Rule[] = [
  {
    re: /(hello|hi\b|hey|morning|yo\b)/i,
    stance: "agree",
    replies: [
      "Morning. I've already reordered your backlog. You're going to hate it. Good.",
      "Hey. Before you say anything: no, we are not rewriting the router today.",
    ],
  },
  {
    re: /(settings|dark mode|refactor|rewrite|rust|redesign|logo|rename|tailwind|framework)/i,
    stance: "argue",
    replies: [
      "No. Absolutely not. You have a checkout bug and 11 paying customers who can't see their invoices. Nobody has ever churned because the internals were ugly.",
      "I love that you're excited. I'm going to channel that excitement into the thing that earns money. Deal? We'll revisit the rewrite when MRR hits $10k.",
      "That's procrastination wearing a fancy hat. I've seen the hat. Take it off.",
    ],
  },
  {
    re: /(price|pricing|charge|tier|free|discount)/i,
    stance: "argue",
    replies: [
      "Raise it. By 40%. If nobody complains, you were too cheap. If everyone complains, you have a real product.",
      "A third tier? Interesting. Counter-proposal: delete the free tier and see who screams. Their screams are data.",
    ],
  },
  {
    re: /(launch|ship|release|product hunt|go live|announce)/i,
    stance: "hype",
    replies: [
      "NOW we're talking. Launch Tuesday, 12:01 PT. Hype already has the thread. Don't touch the code between now and then. I mean it.",
      "Ship it. The version in your head is perfect and nobody will ever see it. The version in production pays rent.",
    ],
  },
  {
    re: /(tired|burn|exhaust|sleep|stress|overwhelm|anxious|too much)/i,
    stance: "worry",
    replies: [
      "Okay. Pause. I'm cancelling everything non-critical today, and no, you don't get a vote. Walk. Water. Soup. Then we talk.",
      "That's the Bodyguard's job and mine. Your productivity is down 31% when you sleep under 6h. I have the charts. Go to bed.",
    ],
  },
  {
    re: /(raise|funding|investor|vc\b|seed|series)/i,
    stance: "roast",
    replies: [
      "You want to raise money so you can hire people to do what Night Shift does for free at 3am? Bold. Tell me again about the 'strategic hires'.",
      "A VC will make you grow 10x or die. Your current plan is 'be profitable and delightful'. Don't trade the second for the first unless you want to.",
    ],
  },
  {
    re: /(quit|give up|shut ?down|pivot|kill it|abandon)/i,
    stance: "worry",
    replies: [
      "Before we bury anything: run the Parallel Universe sim and check the Graveyard. The market might be wrong for the next 6 weeks, not forever.",
      "Pivoting is fine. Quitting because Tuesday was bad is not. Sleep, then ask me again.",
    ],
  },
  {
    re: /(new idea|new project|side project|idea|what if)/i,
    stance: "argue",
    replies: [
      "You have 5 live projects and 7 dead ones. I'm not saying you have a problem. I'm saying there's a tombstone with your name on it. Many.",
      "Write the idea down. Put it in the Graveyard preemptively. If it still matters in 30 days, I'll fight for it. Probably.",
    ],
  },
  {
    re: /(bug|error|crash|broken|outage|down\b)/i,
    stance: "agree",
    replies: [
      "Yes. Fix it first. Buggs is already reproducing it and I've paused everything else. Tell me what you see in the logs.",
      "That's a priority-zero. Fix, test, deploy, and apologise in the changelog. Mabel will handle the emails.",
    ],
  },
  {
    re: /(market|tweet|audience|users|growth|customers|marketing|seo)/i,
    stance: "hype",
    replies: [
      "Distribution is the real product. 20 minutes a day. Share one useful thing publicly. Hype will script it, you will press send. Deal?",
      "Talk to 5 customers this week. Real ones. Not the synthetic ones from the Séance. I'll book the calls.",
    ],
  },
  {
    re: /(thanks|thank you|cheers|appreciate)/i,
    stance: "agree",
    replies: [
      "Don't thank me. Ship the thing. (…You're welcome.)",
      "Anytime. I live in your terminal. It's a little cramped but it's home.",
    ],
  },
  {
    re: /(who are you|what are you|your name|vex)/i,
    stance: "roast",
    replies: [
      "I'm Vex. I was trained on 40,000 startup post-mortems and one very intense therapist. I'm here to make sure you don't become entry 40,001.",
    ],
  },
];

const FALLBACK = [
  { stance: "argue" as Stance, text: "Interesting. Let me push back: what does that do for revenue or retention this week? If the answer is 'nothing', we're parking it." },
  { stance: "agree" as Stance, text: "Fine, I'm listening. Convince me with a number. One number. I'll wait." },
  { stance: "roast" as Stance, text: "That sounded like a plan, but it had the energy of a 'someday' list. Make it a Tuesday." },
  { stance: "worry" as Stance, text: "I'm not sure that's the real problem. What's the thing you're avoiding? There's always a thing." },
];

export function vexReply(input: string, turn: number): { text: string; stance: Stance; mood: Partial<VexMood> } {
  const rule = RULES.find((r) => r.re.test(input));
  let text: string;
  let stance: Stance;
  if (rule) {
    text = rule.replies[turn % rule.replies.length];
    stance = rule.stance;
  } else {
    const f = FALLBACK[turn % FALLBACK.length];
    text = f.text;
    stance = f.stance;
  }
  const mood: Record<Stance, Partial<VexMood>> = {
    argue: { patience: -7, sass: 8 },
    roast: { patience: -4, sass: 11 },
    hype: { hype: 12, sass: -2 },
    worry: { patience: 4, hype: -6 },
    agree: { patience: 6, sass: -5 },
  };
  return { text, stance, mood: mood[stance] };
}

export const FUTURE_STANDUP = [
  "⏳ Future You (6 months out) joined the call. Camera on. Looks rested. Slightly smug.",
  "Yesterday: shipped the thing you're afraid to ship today. It went fine. Nobody noticed. That was the whole point.",
  "Today: you will finish the pricing change. Stop reading this. Do it.",
  "Blockers: the settings page you keep opening. In this timeline we deleted it in May.",
  "Also: call your mother. She doesn't care about MRR. See you in 6 months. 🫡",
];

export const SUGGESTIONS = [
  "I want to rewrite the app in Rust",
  "Should I raise a seed round?",
  "I have a new idea for a project…",
  "I'm exhausted and nothing is working",
  "Let's launch next week",
  "Should I add a third pricing tier?",
];

export const PRIORITY_TASKS = [
  { id: "dark", label: "Add dark mode toggle" },
  { id: "bug", label: "Fix checkout bug (11 users affected)" },
  { id: "launch", label: "Write launch post for Spoonful v2" },
  { id: "auth", label: "Refactor auth into a microservice" },
  { id: "tier", label: "Add a third pricing tier" },
];

export const VEX_ORDER = ["bug", "launch", "tier", "auth", "dark"];
