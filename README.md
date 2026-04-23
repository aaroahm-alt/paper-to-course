# paper-to-course

> Turn any dense paper, case study, or report into a beautiful interactive course — built from first principles, for learners with zero domain knowledge.

**A [Claude Code](https://claude.com/claude-code) skill** that reads any long-form analytical document end-to-end, reverse-engineers the argument, surfaces the dynamics the author assumes you already understand, and generates a self-contained HTML course you can open in a browser with no setup.

```
  ┌─────────────────────┐       ┌──────────────────────────────┐
  │  Dense PDF, HBS     │       │  Interactive HTML course     │
  │  case, policy       │  ──▶  │  • Stakeholder networks      │
  │  brief, academic    │       │  • Causal chain animations   │
  │  paper, long read   │       │  • Quote-to-English blocks   │
  └─────────────────────┘       │  • Decision fork explorers   │
                                │  • Pattern-match modules     │
                                │  • Evidence ledgers visible  │
                                └──────────────────────────────┘
```

---

## Why this exists

Papers are hard for non-experts for **four specific reasons**:

1. **Jargon density.** Every field has a private vocabulary.
2. **Assumed context.** Authors skip the background they take for granted.
3. **Implicit causality.** Papers say "X happened, then Y" but skip *why* X caused Y.
4. **The gap between stated story and actual dynamic.** The biggest one. Papers narrate the surface but rarely spell out the underlying game.

Most "TL;DR tools" only touch the first one. `paper-to-course` is built around the fourth — separating the universal dynamic (principal-agent, information asymmetry, coordination failure, path dependence) from the domain specifics, so the learner walks away with a **reusable lens**, not just a summary.

---

## What it produces

A directory with a single `index.html` you can open in any browser — no server, no dependencies beyond the Google Fonts CDN. Every course is structured as **4–7 modules** scaled to source complexity:

| Module | Purpose |
|---|---|
| **The Situation** | Why should I care? What's the central question? |
| **The Cast** | Who's involved, what do they want, what do they each believe |
| **The Forces** | Structural dynamics — the "actual game" beneath the stated story |
| **The Unfolding** | Chronological events with every causal link explicit |
| **The Pivots** | Critical decisions and realistic alternatives |
| **The Consequences** | Ripple effects — winners, losers, intended vs unintended outcomes |
| **The Pattern** | The universal phenomenon, with 2-3 other domains where it appears |

---

## Features

### Engineered for focus drift
Distracted learners bounce. Every design decision in this skill fights for their attention:

- **TL;DR at the top of every screen** in pull-quote typography — one sentence captures the point if they read nothing else
- **Bolded load-bearing words** — someone skimming can reconstruct the argument from fragments alone
- **One idea per screen** — more short screens beat fewer dense ones
- **"Miss this and you're lost" flags** — not subtle. Subtlety is the enemy
- **Attention checkpoints every 2-3 screens** — drag-to-order, tap-the-actor, stated-vs-real-reason micro-interactions
- **Recap rail** — persistent sidebar showing "what matters so far" from completed modules
- **30-second skim test** — ships when scrolling through a module in 30 seconds, reading only headlines + bolded words + visuals, still delivers the main argument

### Interactive pedagogical elements
Every element teaches something specific. Decorative interactivity is explicitly banned.

| Element | What it does |
|---|---|
| **Stakeholder Network Diagram** | Interactive graph — nodes are actors, edges show who influences whom. Hover reveals each actor's goal, constraint, and belief |
| **Causal Chain Animation** | Step-by-step reveal of A → B with the "because" labeled on every arrow. Kills post-hoc narration |
| **Quote-to-Plain-English Translation** | Original paper quote → literal rewrite → "what they actually mean" — surfaces hidden dynamics in academic prose |
| **Timeline Scrubber** | Drag through events; the system state updates to match |
| **Decision Fork Explorer** | Turning points with "what happened" vs realistic counterfactual branches, consequences named |
| **Perspective Switcher** | Same event, different actors' views — with "what this view omits" explicit |
| **Incentive X-Ray** | Stated goal vs. actual scoreboard vs. gap — one card per stakeholder |
| **Counterfactual Slider** | Vary one parameter, watch the outcome shift |
| **Pattern-Match Card** | The universal phenomenon named, with 2-3 other domains where it shows up |
| **Scenario Quizzes** | "What would X likely do, and why?" — prefers reasoning over recall |
| **Jargon Tooltips** | Every domain term, tooltipped on first use per module. Never Google anything |

### Epistemic rigor, surfaced to the learner
A **"Show the Receipts" panel** on every module exposes the evidence ledger:

- **What the paper directly says** — with page references
- **What this course infers** — with inference basis named
- **Where the evidence thins** — explicit ambiguity flags
- **The strongest alternative reading** — mandatory, never buried

This turns rigor into a visible feature. Courses that launder an author's view into "pretty propaganda" are explicitly the failure mode the skill exists to prevent.

### Editorial design
Warm-paper aesthetic — Fraunces editorial serif for display, Bricolage Grotesque for headings, DM Sans for body. Off-white `#FAF7F2` backgrounds (aged paper), warm shadows, muted palette. Five accent palettes to pick from (vermillion, burnt ochre, deep teal, forest green, muted plum). Reads like a New Yorker article, not an app.

---

## Installation

Install globally for all projects:

```bash
# Clone into the Claude Code skills directory
git clone https://github.com/aaroahm-alt/paper-to-course.git ~/.claude/skills/paper-to-course

# Restart Claude Code to pick up the new skill
```

That's it. The skill is now available in any Claude Code session.

**Alternative**: install per-project by cloning into `.claude/skills/paper-to-course` at your project root.

### Requirements

- [Claude Code](https://claude.com/claude-code) — the CLI tool, IDE extension, or desktop app
- macOS / Linux / WSL for the bash assembly script (works on Windows with Git Bash)
- A browser (for opening the built courses)

---

## Usage

In any Claude Code session:

```
/paper-to-course
```

Or just ask naturally. The skill triggers on any of:

- "Turn this paper into a course"
- "Explain this case study"
- "Break down this report"
- "Teach me what this document actually says"
- "Make a course from this PDF"
- "I need to understand this case"
- "Unpack this argument"
- "Help me grok this paper"

### Input sources

- **Local file** — PDF, text, markdown, .docx
- **URL** — Claude will fetch it for you
- **Pasted text** — drop it into the chat

### Example session

```
You:    Turn this paper into a course — /Users/me/Downloads/lehman-2008-case.pdf

Claude: [reads paper end-to-end]
        [builds evidence ledger — source-grounded vs interpretive claims,
         ambiguities, counter-reading]
        [writes plain-English précis, 280 words]
        [designs 6-module curriculum: Situation → Cast → Forces →
         Unfolding → Pivots → Pattern]
        [writes per-module briefs with embedded ledgers]
        [builds HTML directory with stakeholder network, causal chain,
         timeline scrubber, pattern-match card...]

        Built at ./lehman-crisis-course/. Opening index.html now.
```

---

## How it works — the three stages

The skill separates three cognitively distinct activities so they don't contaminate each other:

### Stage 1 — Interpretation
Figure out what the paper *means*. Produces:
- **Evidence ledger** (`ledgers/_paper.md`) — four sections: source-grounded claims, interpretive claims with inference basis, open ambiguities, and the strongest counter-reading
- **Plain-English précis** (`ledgers/_precis.md`) — 300 words max, every claim traceable to the ledger, names the central question + actual dynamic + universal pattern

The précis is the **stabilization test**: it's hard to fake when you don't understand the paper yet. If it won't come out cleanly, interpretation hasn't stabilized and the skill refuses to advance.

### Stage 2 — Pedagogy
Figure out how to *teach* the stable interpretation to a distracted learner. Produces per-module ledgers and (for complex sources) per-module briefs with pre-extracted quotes, actor details, interactive elements checklist, and screen-by-screen plans.

### Stage 3 — Execution
Build the HTML artifact. Writing agents work from briefs and ledgers — never from the original paper. If an agent finds itself re-reading the source, the brief is incomplete and the skill goes back to Stage 2.

**The failure mode this prevents: "pretty nonsense"** — a fluent-looking course resting on interpretive drift. The HTML *looks* rigorous, so nobody checks whether the reading is. The staged artifacts (ledger, précis, briefs) are harder to fake and easier to check — that's why they exist as explicit gates.

---

## Fallback modes

The skill adapts to runtime capability without degrading rigor:

1. **Full directory build** (preferred) — filesystem + bash + browser
2. **Single-file HTML artifact** — for chat UIs with artifact rendering
3. **Structured markdown** — text-only environments

The Stage 1 ledger + précis and Stage 2 briefs are produced identically in all modes. All 10 release criteria apply regardless of form. Only the *fidelity* of the output degrades; the *process* does not.

---

## The release criteria

A course ships only when all ten pass — not "mostly":

- ☐ The central question is stated in plain English
- ☐ Each module has a clear one-sentence teaching job
- ☐ At least one causal chain is explicit (every "because" labeled)
- ☐ At least one stakeholder/incentive map exists and is interactive
- ☐ Interpretation is linguistically marked as interpretation
- ☐ The final module gives a reusable lens (pattern + 2-3 other domains)
- ☐ No unexplained jargon remains — every term tooltipped on first use per module
- ☐ No interaction is decorative only — each prevents a specific misunderstanding
- ☐ The 30-second skim test passes on every module
- ☐ The evidence ledger is complete and honest (ambiguities not empty, counter-reading not a straw-man)

---

## Repository structure

```
paper-to-course/
├── SKILL.md                       # Main skill doc loaded by Claude Code
├── README.md                      # This file
├── LICENSE
└── references/                    # Loaded by the skill at the right phase
    ├── content-philosophy.md      # Writing philosophy, worked examples
    ├── gotchas.md                 # 22 failure modes + fixes
    ├── module-brief-template.md   # Stage 2 brief template + worked example
    ├── design-system.md           # CSS tokens, palettes, typography
    ├── interactive-elements.md    # HTML patterns for all 22 elements
    ├── styles.css                 # Copied verbatim into each course
    ├── main.js                    # Auto-initializes all interactive elements
    ├── _base.html                 # Course shell with accent/title placeholders
    ├── _footer.html               # Course outro snippet
    └── build.sh                   # Assembles index.html from module files
```

---

## Examples of the kind of paper this works on

- Harvard Business School cases
- Monetary-policy post-mortems (e.g., BIS working papers, central-bank reports)
- Policy briefs from think tanks and government commissions
- Long-form journalism (e.g., Matt Levine's *Money Stuff* deep-dives, ProPublica investigations)
- Scientific review articles in fields outside your specialty
- Legal opinions and majority/dissent analyses
- Historical analyses and case biographies
- Academic papers in economics, sociology, political science, public health
- Corporate incident reports, SEC filings, regulatory post-mortems
- "Landmark" essays — Turing, Arrow, Akerlof, Hayek's *Use of Knowledge*, etc.

If you've ever read something important and thought *I got maybe 40% of that* — this is the tool.

---

## Philosophy

A good course doesn't just reproduce the paper's argument. It:

- Names the hidden dynamics the author assumes you already grasp
- Makes the causal mechanisms explicit at every link
- Separates what the paper says from what you infer
- Surfaces where the evidence thins
- Presents the strongest counter-reading faithfully
- Teaches a reusable lens, not just the specific case

**The goal: a learner who understands the paper *and* can argue with it.** That's the mark of real comprehension. A course that only launders the author's view is propaganda in prettier clothes.

---

## Contributing

Issues and PRs welcome. If you build a course with the skill and it produces something interesting (or something broken), **open an issue with the source and the output** — this is the best way to improve the skill's gotcha list and release criteria.

Particular areas to contribute:
- New interactive element types (see `references/interactive-elements.md` for the existing pattern)
- Additional accent palettes (see `_base.html` palette menu)
- Fallback-mode improvements for structured-markdown output
- Worked examples of courses built from notable source papers

---

## Credits

Pedagogical architecture inspired by [codebase-to-course](https://github.com/anthropics/claude-code-skills) (also a Claude Code skill — for code), reworked from the ground up for dense argumentative prose where quotes replace code blocks and stakeholder networks replace architecture diagrams.

Typography: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [DM Sans](https://fonts.google.com/specimen/DM+Sans), [JetBrains Mono](https://www.jetbrains.com/lp/mono/).

---

## License

MIT — see [LICENSE](LICENSE). Use it, fork it, rip it apart.

---

## Related

- [Claude Code](https://claude.com/claude-code) — the agent that runs this skill
- [Anthropic Skills](https://github.com/anthropics/skills) — the skills system this plugs into

---

<sub>If `paper-to-course` helps you actually understand a dense paper for once — **star the repo**. It's the only signal that tells me to keep building.</sub>
