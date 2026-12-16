# SOLOPOLIS: what's actually worth building

> *Be one person. Ship like a nation.*
> A city-state with exactly one citizen. Everyone else is software.

24 ideas, honestly labelled. Ranked inside each tier by `value × 2 − difficulty`.

## 🟢 Buildable now (10): start here

| # | Idea | Why it's worth it | Minimum real version |
|---|------|-------------------|----------------------|
| 1 | **Vex, the Co-Founder Who Fights Back** | The pushback is the product. Solo devs have nobody to say "no, fix checkout first". | System prompt + your repo, metrics and backlog, with memory. Weekend project. |
| 2 | **Graveyard & Necromancer** | Everyone has 5–15 dead repos. Trends do change. | Scan GitHub, embed READMEs, match against HN/Reddit/Trends feeds, send a weekly "this corpse is trending" email. |
| 3 | **Regret Ledger** (decision journal) | Cheap and underrated. Decisions get scored later against what actually happened. | Notes app with scheduled review prompts. |
| 4 | **Dead-Man's Switch Legacy Mode** | Unsexy and important. | Cron + docs generator + a trusted contact. |
| 5 | **Market Weather Radar** | Turns noisy signals into one glance. | Aggregate public feeds, weather UI skin. |
| 6 | **Sentient Codebase** | Churn, dead code and TODO age are real signals hidden behind a joke. | Static analysis + git history + an LLM voice. |
| 7 | **Council of Ghosts** | Rubber-duck upgrade. Multi-persona debate surfaces trade-offs you skipped. | Multi-persona prompt. A few hours. |
| 8 | Idea Collider | Fun, and sometimes weirdly good. | Combinatorial prompt. |
| 9 | Future-Self Standup | Odd but effective reflection ritual. | Role-play over your own history. |
| 10 | Ghost Office | Solo-dev loneliness is real. | Ambient sound + scheduled nudges. |

## 🟡 Buildable with effort (9): the big-value bets

| Idea | The hard part | Do this first |
|------|---------------|---------------|
| **Launch Forge** (landing page, thread, PH post, video) | Video with real product footage | Ship copy and page generation first, then storyboards, then video. |
| **The Night Shift** (AI team) | Reliability, cost, trust | ONE agent (support triage or QA) behind an approval queue. Expand only after it earns trust. |
| **Bug Exorcist** | Repro and not breaking other things | Sentry → agent → PR with test. Human merges. |
| **Burnout Bodyguard** | Telemetry without being creepy or wrong | Opt-in wearable and commit-time signals. Nudge, don't lock. |
| Parallel Universe Simulator | Calibration (it's a pre-mortem tool, not a prophecy) | Monte Carlo on your real MRR + structured scenarios. |
| Pricing Oracle | Synthetic buyers ≠ real buyers | Use it to generate hypotheses, then A/B test. |
| Doppelgänger Inbox | Safe autonomous sending | Draft-only mode first. |
| Customer Séance | Trusting it over real users | Great for interview scripts, bad as a replacement. |
| Tax Familiar | Jurisdictions and liability | Receipts + quarterly estimate reminders. |

## 🔴 Pure fantasy (5): don't build, but steal the idea

| Fantasy | Nearest real cousin |
|---------|---------------------|
| Dream Compiler | Bedtime voice-note capture → morning "turn this into a spec" |
| The Exit Duel (bots negotiate your acquisition) | Acquirer research + negotiation playbook generator |
| Mitosis Mode (5 parallel you) | Parallel agents with your style guide and a review queue |
| Chrono-Patch (hotfix the past) | Feature flags, instant rollbacks, a great status page |
| Product Telepathy | Session replay + rage-click detection summarized daily |

## Suggested 90-day build order

1. **Weekend 1:** Vex + Council of Ghosts. Prompt-only, validates the "pushback" thesis.
2. **Weeks 1–2:** Graveyard, Regret Ledger, Legacy Mode. Plumbing with real payoff.
3. **Month 1:** Market Radar and Sentient Codebase.
4. **Months 2–3:** Launch Forge, then a single Night Shift agent.
5. **Later:** Bug Exorcist, Burnout Bodyguard, Universe Simulator.

## The thesis

The unglamorous 🟢 core (an opinionated co-founder, a memory for your decisions and dead projects, and trend awareness) delivers most of the value. The 🟡 agents earn their place only after trust is built through approval queues. The 🔴 ideas are a roadmap of *directions*, not features.

## Running the demo

```bash
npm run dev
```

Eleven views, all localStorage-only with scripted/simulated AI: Command Deck (with the Burnout Bodyguard), Vex chat + Priority Arena + Future-Self Standup, Night Shift (8-hour sleep fast-forward with a Morning Report), Council of Ghosts, Parallel Universes, Market Radar, Graveyard + Necromancer + Idea Collider, Launch Forge, Sentient Codebase, Feature Atlas and Reality Check.
