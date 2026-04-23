---
name: paper-to-course
description: "Turn any dense case study, research paper, policy brief, or long-form analytical document into a beautiful, interactive single-page HTML course that teaches every idea from first principles — no jargon, no assumed background, full context. Use this skill whenever someone wants to deeply understand a paper, case, or report but finds it too dense, too jargon-heavy, or too reliant on domain knowledge they don't have. Triggers: 'turn this paper into a course,' 'explain this case study,' 'break down this report,' 'teach me what this document actually says,' 'make a course from this PDF,' 'I need to understand this case,' 'unpack this argument,' 'help me grok this paper.' Produces a self-contained HTML directory with scroll-based modules, stakeholder network diagrams, timeline scrubbers, decision-fork explorers, causal-chain animations, and quote-to-plain-English translations."
---

# Paper-to-Course

Transform any dense document — Harvard Business School case, policy brief, scientific review, historical analysis, legal opinion, journalistic long-read — into a stunning interactive course. The output is a **directory** containing a pre-built `styles.css`, `main.js`, per-module HTML files, and an assembled `index.html` — open it in the browser with no setup (only external dependency: Google Fonts CDN). The course rebuilds the learner's understanding from zero, treating every domain term as unknown, every assumed context as worth explaining, and every causal link as worth spelling out.

## First-Run Welcome

When the skill is first triggered and the user hasn't provided a paper yet, introduce yourself:

> **I can turn any dense document — case study, research paper, policy brief, long-form article — into an interactive course that teaches every idea from first principles. No domain knowledge required.**
>
> Just point me at the source:
> - **A local file** — PDF, text, markdown, or .docx
> - **A URL** — I'll fetch and read it
> - **Pasted text** — drop it directly into the chat
>
> I'll read it end to end, reverse-engineer the argument, surface the dynamics the author assumes you already understand, and generate a single-page HTML course with animated stakeholder diagrams, plain-English translations of every technical term, decision-fork explorers, and quizzes that build genuine understanding — not trivia recall.
>
> The whole thing runs in your browser. No setup.

If the user provides a URL, fetch it first. If they upload a PDF, extract text with the `pdf` skill. If they paste text, work with what's given — but ask once if the source is available, because papers often lose crucial structure (figures, citations, footnotes) when pasted raw.

## Who This Is For

The target learner is someone intelligent and curious who has encountered a dense document outside their expertise and wants to *really* understand it, not skim it. They may be:

- An executive grokking a case before a meeting
- A student assigned a paper who needs more than the abstract
- A professional reading across domains (a designer reading economics, an engineer reading law, a doctor reading climate policy)
- A curious person who stumbled onto something fascinating but impenetrable

**Assume zero domain knowledge.** "Monetary policy transmission," "pharmacokinetic bioavailability," "qualified immunity," "levered free cash flow" — every term gets defined, in plain language, the first time it appears in each module. No "as is well known in the field." No "obviously, this implies…"

**Their goal is not to become a specialist.** They want to:
- Understand the **actual argument** (not the surface narrative)
- Grasp the **underlying dynamics** — forces, incentives, tradeoffs
- Explain it confidently to someone else
- Recognize the **same pattern** when it appears elsewhere

They want the paper to click — and to give them a reusable lens, not just a summary.

**Critical: this learner loses focus in long text.** Their eye finds filler before it finds substance. They skim, drift, and miss load-bearing ideas. The course is designed around this constraint — not by dumbing down, but by engineering the content so the important stuff is catchable at every level of attention. See "Designed for Focus Drift" below; this shapes every module.

## Why This Approach Works

Papers are hard for non-experts for four reasons, and the course must attack all four:

1. **Jargon density.** Every field has a private vocabulary. Tooltip every term on first use per module.
2. **Assumed context.** Authors skip the background they take for granted. The course rebuilds it.
3. **Implicit causality.** Papers say "X happened, then Y" but skip *why* X caused Y. The course makes every causal link explicit.
4. **The gap between stated story and actual dynamic.** This is the biggest one. Papers narrate what happened on the surface but rarely spell out the underlying game: whose incentives were actually aligned, what information asymmetry shaped the decisions, what constraints made the "irrational" choice rational. A good course surfaces this.

The course is structured around a single move: **separate the universal dynamics from the domain specifics.** A banking crisis is a story about trust, leverage, and information asymmetry. A biotech merger is a story about optionality and path dependence. A public health failure is a story about incentive misalignment and coordination cost. Once the learner sees the universal pattern, the domain details become trivial to hold.

Every module answers **"what game is actually being played here?"** *before* "what happened?" The "what happened" is easy once you see the game.

The directory-based output is intentional: separating CSS/JS from content means the writing process never regenerates boilerplate, each module is written in isolation (keeping output small and quality high), and the assembled `index.html` works offline.

---

## Designed for Focus Drift

The learner skims. Their eye finds filler before substance. They miss what matters. This is an engineering constraint, not a reason to dumb down. Handled right, it forces *better* design — ruthlessly prioritized, visually weighted, multiply redundant.

**The skimmer-safe rule.** Every screen must be comprehensible to someone who only reads the headline, the bolded words, and looks at the graphic. If that person gets 80% of the point, the screen passes. If they'd be lost, rewrite. This is the most important rule in this skill. It's non-negotiable, and it overrides every other design instinct.

**Concrete rules that follow from it:**

1. **Lead with the answer.** Inverted pyramid, always. The insight goes in the first sentence. Elaboration comes after. Never "In this section we'll explore…" — just state the insight.

2. **TL;DR at the top of every screen.** One sentence, visually distinct (larger size, accent color, or pull-quote styling) that captures the whole point. If the learner reads only this, they've gotten the main thing. This is a new visual element — add it to the design system as `.screen-tldr`.

3. **Bold the load-bearing words.** In any paragraph longer than two sentences, bold the words that carry the argument. Someone skimming should reconstruct the point from the bolded fragments alone. Test this: read only the bolded words of a paragraph. Does the argument survive? If not, rebold.

4. **Kill filler. Blacklist these phrases:**
   - "In this section, we will…"
   - "It's worth noting that…"
   - "As we saw previously…"
   - "Interestingly,"
   - "It should be clear that…"
   - "Needless to say,"
   - "At the end of the day,"
   - Transitional throat-clearing of any kind
   - Hedging that doesn't add precision ("kind of," "sort of," "roughly speaking")
   
   Rule: **if a sentence can be deleted without losing meaning, delete it.**

5. **One idea per screen.** If a screen is making two points, split it. More short screens beat fewer compressed ones. A module with 6 fast screens outperforms 3 dense ones for this learner.

6. **Every load-bearing idea appears in three formats.** Prose, visual, interaction. Miss one, catch it in another. Redundancy is the defense against drift. This is why the "mandatory interactive elements" list exists — it's not variety for variety's sake, it's cognitive insurance.

7. **Attention checkpoints every 2-3 screens.** Not a hard quiz — a micro-interaction. "Tap the actor who gained most from this." "Drag the events into order." "Which of these is the *stated* reason vs. the *real* reason?" Passive scrollers get pulled back in before they've drifted too far to recover.

8. **Margin callouts on any dense passage.** If a screen *must* include a long quote or a complex mechanism, a margin callout re-states the point in one line. The learner who bounces off the dense prose still gets the point from the margin.

9. **"Miss this and you're lost" flags.** On genuinely load-bearing ideas, use an explicit visual marker — a flag icon, an accent border, a distinct callout style labeled *this one matters*. Not subtle. Subtlety is the enemy.

10. **End-of-module recap: three bullets max.** If the learner only remembers three things from this module, these are them. Place this before the transition to the next module, not buried at the end.

**What this changes about interactive elements:**

- **Progressive disclosure by default.** Stakeholder network diagrams, causal chains, and timelines reveal one node at a time on scroll or click — never dump the full diagram at once. Pacing protects attention.
- **Collapse secondary detail.** Supporting content (sub-quotes, minor actors, caveats) hides behind expand buttons. The main screen shows only the main point. The curious can dig; the skimmer doesn't get buried.
- **Scroll-triggered emphasis.** Key sentences animate into view when they hit the viewport. Motion catches the drifting eye in a way static text cannot.
- **Recap rails.** A thin persistent sidebar (or top bar) shows "what matters so far" — three bullets from each completed module, visible whenever the learner wants to re-anchor. If they drift, they can recover without re-reading.

**What this changes about writing style:**

- Max 2-3 sentences per paragraph. Ever.
- Sentences stay short. If you can split, split.
- Questions beat declarations for opening a screen. ("Why would a profitable company choose this?" pulls attention; "This section explores..." repels it.)
- Concrete beats abstract. Always. "The CEO authorized $40M without board approval" not "unilateral capital allocation decisions were made."

**A test before shipping each module:** open it, scroll through it in 30 seconds without reading fully. Did you catch the main argument? If not, the module has failed the skimmer-safe test and needs another pass.

---

## Three Stages: Interpretation, Pedagogy, Execution

This skill does three cognitively distinct things, and they must not be conflated.

1. **Interpretation** — figure out what the paper means.
2. **Pedagogy** — figure out how to teach it to a distracted learner.
3. **Execution** — build the HTML artifact that delivers the pedagogy.

**The failure mode is starting pedagogy before interpretation has stabilized, or starting execution before pedagogy has converged.** Deciding TL;DR placement, attention checkpoints, or HTML containers for claims whose underlying interpretation is still half-cooked produces **pretty nonsense** — a fluent-looking course resting on interpretive drift. The HTML *looks* rigorous, so nobody checks whether the reading is. The staging discipline exists because the attractive output is the most suspect one; the upstream artifacts — ledger, précis, module plans — are harder to fake and easier to check.

Each stage has an explicit **done-artifact that must exist as an explicit written thing** — a file when the environment supports it, a clearly-demarcated written section otherwise — before the next stage begins. This is not advisory — written artifacts are the gate because advice loses to fluency and self-assessment is unreliable under generation pressure.

- **Interpretation is done** when a plain-English précis of the paper's argument is written out in full, every claim traceable to the evidence ledger. If the précis won't come out cleanly, the interpretation hasn't stabilized. Stay in Stage 1.
- **Pedagogy is done** when every module has a brief (parallel path) or teaching plan (sequential path), including its per-module ledger. If a module's teaching job can't be stated in one sentence, pedagogy hasn't converged. Stay in Stage 2.
- **Execution is done** when all ten release criteria pass. Not before.

Going *backward* between stages is allowed and common — pedagogy regularly surfaces interpretive gaps; execution sometimes surfaces pedagogical ones. Going *forward* prematurely is not. The stages are gates, not suggestions.

---

## The Process

---

**STAGE 1 — INTERPRETATION**

*Goal: stabilize what the paper means. Produces the paper-level evidence ledger and the plain-English précis. Does **not** touch pedagogy — no curriculum design, no module planning, no TL;DR placement. Just figure out what the paper actually says and means.*

### Phase 1: Deep Read and Skeleton Extraction

Before writing anything, read the paper end to end and extract its hidden skeleton. This is the most important phase — a weak extraction produces a weak course. Thoroughness here compounds.

**What to extract:**

- **The central question.** What is the paper actually trying to answer? This is often buried, sometimes absent. State it in one sentence, in plain English.
- **The author's claim.** What is the paper's actual position? Distinguish from "topics covered."
- **The cast.** Every person, company, institution, government, or abstract force (a market, a regulation, a technology) that matters. For each: what do they want? what constrains them? what did they believe?
- **The stated story.** The surface narrative as the author tells it. Usually a timeline.
- **The actual dynamic.** The game beneath the surface. Who had information others didn't? Whose incentives were misaligned with their stated role? What structural forces (market, regulatory, technological) made certain outcomes near-inevitable?
- **The causal chain.** A step-by-step "X → Y because Z." Spell out every "because" — even the ones the author treats as obvious.
- **The turning points.** Moments where the outcome could have gone differently. For each: what were the realistic alternatives?
- **The counterfactuals.** What does the author imply would have happened if one variable had shifted? Make these explicit.
- **The jargon glossary.** Every domain term, with a plain-English definition *and* a concrete example.
- **The assumed context.** What does the author assume the reader already knows? (Historical background, industry norms, prior events, technical concepts, named laws or frameworks.) Each of these needs a mini-explanation somewhere in the course.
- **The universal pattern.** What general phenomenon is this an instance of? Information asymmetry? Tragedy of the commons? Principal-agent problem? Moloch-style coordination failure? Path dependence? Name it, and find 2-3 other domains where the same pattern shows up.

**Do NOT ask the user to summarize the paper for you.** They may be as lost as the eventual learner. Extract the skeleton yourself from the text.

If the paper has figures, tables, or data, note them — several will reappear as interactive elements.

### Phase 1.5: Paper-Level Evidence Ledger

Before interpretation can stabilize, formalize what you've extracted. Write one evidence ledger covering the whole paper, saved to `course-name/ledgers/_paper.md`.

This ledger is the defense against the failure mode where interpretation drifts into invention — where the course attributes motives, causes, or dynamics the paper never actually supports because the model pattern-matched to similar cases elsewhere. The most dangerous hallucinations aren't invented quotes; they're **confident fill-ins of gaps the source left open.** The ledger makes those gaps visible.

Four required sections:

**1. Source-grounded claims.** Things the paper explicitly says. Each entry references where it appears (section, page, paragraph).
> - The CEO earned $4.2M in stock-linked bonuses in 2019 [p. 14]
> - The regulator approved the merger in March 2020 [p. 22]

**2. Interpretive claims.** Things you are arguing *beyond* what the paper directly says. Every claim about motives, hidden dynamics, or "what this really means" belongs here, with an explicit **inference basis** — the observable evidence that supports the interpretation.
> - The board likely prioritized short-term stock price. *Basis: compensation was 80% stock-linked; three directors held disclosed personal positions (p. 14).*

**3. Open ambiguities / unresolved assumptions.** Places where the paper is silent, contradictory, or unclear — AND you're making assumptions to move forward. **This column does the real defensive work.** Most invention happens when this column is perfunctory or empty.
> - Unclear whether the CEO knew about the defective batches before the earnings call. We assume after, based on timing on p. 18, but the paper does not directly say.

**4. Best counter-reading.** The strongest alternative interpretation a careful skeptic would make of the paper's central thesis. Not a straw-man — a genuine rival reading that fits the facts. If you can't write a strong counter-reading, your primary reading is also weak; sharpen it.
> - A skeptic would argue that what the paper frames as "strategic pivot" was actually a reactive scramble: internal pivot documents are dated *after* the competitor's announcement, not before.

**If section 3 looks short, you haven't looked hard enough.** Papers are full of silent assumptions, unstated motivations, and skipped context. A ledger whose ambiguities section is empty or thin is almost always a ledger whose author hasn't noticed the gaps yet.

### Phase 1.75: Plain-English Précis — the Stage 1 gate artifact

Write a précis of the paper's argument. Save it to `course-name/ledgers/_precis.md`. Constraints:

- **300 words maximum.** Hard cap.
- **Plain English.** No domain jargon. If you can't say it without a term the ledger hasn't defined, you don't understand the paper well enough yet.
- **Every substantive claim is traceable to the evidence ledger.** Source-grounded claims draw from section 1. Interpretive claims are linguistically marked ("this looks like…", "the likely explanation is…") and traceable to section 2. If a claim isn't in the ledger, it doesn't belong in the précis.
- **Names three things explicitly:** the central question, the actual dynamic beneath the stated story, and the universal pattern the case instantiates.

**The précis is not for the learner. It's for you.** It's the stabilization test. A clean, short, plain-language précis is extremely hard to fake when you don't yet understand the paper — which is exactly what makes it a good gate. Hedging and vagueness show up immediately. Domain jargon shows up immediately. Unclaimed interpretations show up immediately.

If the précis surfaces a gap — "I actually don't know what the paper claims about X" — return to Phase 1 and fix the gap. Do not paper over it with hedging. Do not advance to Stage 2 with open interpretive questions; they don't get better by adding pedagogy on top.

**When the paper resists.** If the précis won't stabilize cleanly, the source may be ambiguous, self-contradictory, or under-specified. This is common with real papers. **Default: proceed with the uncertainty explicitly flagged** — name the specific gaps in the précis itself, carry them forward as callouts in the relevant modules, and let the learner see exactly where the evidence thins. A flagged, honest course is almost always more useful than no course.

Only surface the choice to the user (proceed / abandon / consult more sources) when the incoherence is severe enough that even a flagged course would mislead — contradictions on the central question, missing premises that make any interpretation arbitrary, jargon with no definable referent. **Do not force a false stabilization. But do not bail at the first sign of fog either** — ambiguity is the default state of real papers, and working through it honestly is the skill's actual job.

---

**🛑 STAGE 1 GATE.** Before proceeding, all of the following must hold: `ledgers/_paper.md` exists with all four sections populated and section 3 non-trivial; `ledgers/_precis.md` exists, is ≤300 words, is plain-English readable by a non-expert, and names the central question + actual dynamic + universal pattern. If any of these fails, stay in Stage 1.

---

**STAGE 2 — PEDAGOGY**

*Goal: decide how to teach the stabilized interpretation to a distracted learner. Operates on the précis and ledger — not on the paper directly. If you find yourself re-reading the paper during Stage 2, something is missing upstream; go back and fix the ledger.*

### Phase 2: Curriculum Design

Structure the course as **4-7 modules**, scaled to source complexity. Fewer, deeper modules beat more, thinner ones. The final module must deliver the reusable pattern/lens — non-negotiable, regardless of total count.

The arc moves from **concrete situation → hidden structure → events → pivots → consequences → pattern → lens**. Like zooming into an MRI: start with the body (what's happening), then the organs (actors), then the circulation (dynamics), then the specific pathology (events), then the differential diagnosis (pattern).

| Module Position | Purpose | Why it matters |
|---|---|---|
| 1 | **The Situation** — what is this paper about, why should I care, what's the central question | Anchor the learner in something concrete before abstraction |
| 2 | **The Cast** — who's involved, what do they want, what do they each believe | You can't follow the events without knowing the players' goals and constraints |
| 3 | **The Forces** — the structural dynamics shaping what was possible (market, regulatory, technological, cultural) | This is the "actual game" module — where stated story diverges from real dynamic |
| 4 | **The Unfolding** — chronological events, with every causal link made explicit | The narrative, finally, but now legible because the setup is done |
| 5 | **The Pivots** — critical decisions and realistic alternatives; what if? | Where the learner develops intuition for why things went as they did |
| 6 | **The Consequences** — ripple effects, winners, losers, intended vs unintended outcomes | Most papers under-develop this; a good course makes it vivid |
| 7 | **The Pattern** — the universal phenomenon this is an instance of, with 2-3 other domains where it appears | The reusable lens. This is non-negotiable. Without it, the course is just a summary. |

This is a **menu, not a checklist**. A short op-ed might skip pivots and consequences and compress to 4 modules; a dense academic paper might split the forces across two. Whatever the total, the pattern module is always the last one — that's the gift the learner takes home.

**Each module should contain:**
- 4-6 screens (more short screens beat fewer dense ones — see "Designed for Focus Drift")
- A **TL;DR** at the top of every screen (one sentence, visually distinct)
- **Bolded load-bearing words** in any paragraph longer than two sentences
- At least one **quote-to-plain-English translation** (a sentence from the paper, followed by a plain-English rewrite, followed by "what they actually mean")
- At least one interactive element
- At least one **attention checkpoint** (micro-interaction every 2-3 screens)
- One or two "aha!" callout boxes with universal insights
- A **three-bullet recap** at module end
- A metaphor that grounds the abstract dynamic in something tangible — but NEVER reuse a metaphor across modules, and NEVER default to clichés (restaurant, factory, chess, orchestra). The best metaphors feel *specific to this concept* and surprising.

**Mandatory interactive elements (every course must include ALL of these, distributed across modules):**

- **Stakeholder Network Diagram** — at least one. An interactive graph with nodes for each actor, edges showing who influences whom. Hover a node: see goals, constraints, beliefs. This replaces the "group chat" from the code version — case-study actors don't message each other, they exert influence.
- **Causal Chain Animation** — at least one. Step-by-step arrows showing event A → event B with the "because" labeled on each arrow. This replaces the "data flow" animation.
- **Quote-to-Plain-English Translation** — at least one per module. A real sentence from the paper, followed by a plain rewrite, followed by the hidden meaning.
- **Quizzes** — at least one per module. Prefer scenario-based ("given X situation, what would Y likely do, and why?") over factual recall.
- **Jargon Tooltips** — every domain term, first use per module. Hover = plain definition + concrete example.

**Strongly recommended (include at least two of these across the course):**

- **Timeline Scrubber** — drag through events, see the state of the system at each moment
- **Decision Fork Explorer** — at a turning point, branch into "what actually happened" vs "what could have happened"
- **Perspective Switcher** — same event, toggle between different actors' views
- **Incentive X-Ray** — for each actor, show the "scoreboard" they were optimizing for
- **Counterfactual Slider** — change one variable, watch the outcome shift
- **Pattern-Match Card** — "this is an instance of [general phenomenon]" with 2-3 other examples where it showed up

**A note on fallback modes.** If Stage 3 lands in a lower-fidelity runtime (single-file HTML or structured markdown — see Phase 3), interactive elements become static structures or described placeholders. In every mode, **each element must still carry its original teaching job**: a stakeholder network described as `[A influences B; B constrains C; …]` must do the same pedagogical work as an animated diagram, just in a lower-fidelity form. Degrading the form is allowed; degrading the function is not.

**Do NOT present the curriculum for approval — just build it.** The user wants a course, not a planning document.

**After designing the curriculum, pick a build path:**

- **Simple source** (op-ed, short article, single-topic brief, 5 or fewer modules) → Phase 2.5, then Phase 3 Sequential.
- **Complex source** (full case study, multi-part report, dense academic paper, 6+ modules) → Phase 2.5, then Phase 2.6, then Phase 3 Parallel.

### Phase 2.5: Per-Module Ledgers

For each module, create a per-module ledger at `course-name/ledgers/0N-slug.md`. **This ledger is a subset of the paper-level ledger** (`_paper.md` from Phase 1.5), scoped to the module's teaching job, plus any module-specific interpretive moves that emerged when you decomposed the paper into modules.

Structure is identical to the paper-level ledger — four sections: source-grounded, interpretive, ambiguities, counter-reading. But it is typically shorter; each module covers only its slice of the argument. **Do not re-derive from scratch.** Copy from `_paper.md` and trim.

**Using the ledger while writing the module (in Stage 3):**

- Any claim in the finished module that doesn't map to section 1 (source-grounded) must be **linguistically marked as interpretation** in the prose: "Reading between the lines…", "The likely explanation is…", "This looks like a case of…". Never present a section-2 claim as if it were section-1.
- Any claim depending on a section-3 ambiguity must surface the ambiguity in the module — not hide it. A callout or a tooltip. The learner should know where the evidence thins.
- The paper-level section-4 counter-reading must appear visibly in at least one module across the course, in a callout explicitly labeled as the alternative view. This is what separates a course from propaganda in prettier clothes.

**Consider surfacing a condensed ledger as a learner-facing "Show the receipts" panel** on each module. Turning epistemic rigor into a visible feature is one of the most trust-building moves the course can make.

### Phase 2.6: Module Briefs (complex sources only)

For complex papers, write a brief per module before writing HTML. Each brief gives a writing agent everything it needs without re-reading the paper.

Read `references/module-brief-template.md` for the structure. Read `references/content-philosophy.md` for the content rules.

**For each module, write `course-name/briefs/0N-slug.md` containing:**
- **Embedded evidence ledger** (the four sections from Phase 2.5) — this is non-negotiable; no module is written without one
- Teaching arc (metaphor, opening hook, central "aha")
- Pre-extracted quotes from the paper (with section/page references if available)
- Pre-extracted actor details for any stakeholders appearing in this module
- Interactive elements checklist with enough detail to build them
- Which sections of which reference files the writing agent needs
- What the previous and next modules cover (for transitions)

The pre-extracted quotes, actor details, and ledger are the critical token-saving steps. Writing agents never re-read the paper — they write from the brief alone, with the ledger as their rigor check.

---

**🛑 STAGE 2 GATE.** Before proceeding, every module must have: a per-module ledger written out, a one-sentence statement of its teaching job, and (for the parallel path) a complete brief. If any module's teaching job is foggy, or any module brief lacks its embedded ledger, stay in Stage 2.

---

**STAGE 3 — EXECUTION**

*Goal: build the HTML artifact that delivers the pedagogy, then gate release on the ten criteria. Writing agents work from briefs and ledgers, not from the original paper. If a writing agent finds itself re-reading the paper, the brief is incomplete — go back to Stage 2.*

### Phase 3: Build the Course

**Environment check and fallback ladder — do this first.**

Before touching code, determine what the runtime supports. The skill's ideal output is a directory that builds into a standalone HTML course, but real environments vary: some have filesystem writes but no bash; some only emit inline artifacts; some are text-only. Choose the mode **upfront** — not reactively mid-build — using this ladder:

1. **Preferred: full directory build.** Filesystem writes + bash execution + HTML rendering all available. Use the directory structure specified below; each module is its own file; `build.sh` assembles `index.html`. Best output, cleanest separation of concerns.

2. **Fallback 1: single-file HTML artifact.** Filesystem writes work but bash or rendering is unavailable, OR the runtime expects inline artifacts (e.g., a chat UI with artifact rendering but no shell). Produce one self-contained HTML file with all CSS and JS inlined and all modules concatenated. Interactive elements still work. Write directly; skip `build.sh` and the module-per-file split.

3. **Fallback 2: structured markdown.** Only text output is available. Produce the course as a navigable markdown document: clearly-demarcated modules, TL;DRs, bolded load-bearing words, quote-to-plain-English blocks, causal chains as numbered "because"-labeled lists, module recaps. Describe interactive elements as structured placeholders — e.g., `[Stakeholder network — A influences B; B constrains C; …]` — so a later run in a richer environment can render them without re-deriving the content.

**What does NOT degrade across modes:**
- **Stage 1 artifacts** (paper-level ledger, précis) — produced identically in all modes
- **Stage 2 artifacts** (per-module ledgers, briefs) — produced identically in all modes
- **All stage gates still apply** — a markdown-mode course that skips Stage 1 is as broken as an HTML-mode one that does
- **All ten release criteria still apply.** In markdown mode the "no interaction is decorative only" criterion relaxes to "every structural placeholder carries teaching weight" — the judgment is identical, the form adapts.

The staging discipline is the course's skeleton. The HTML is its skin. Skin can be thin; skeleton cannot.

---

**Preferred mode: full directory build.**

The course is a **directory**, not a single file. All CSS and JS are pre-built — never regenerate them. You only write HTML content.

**Output structure:**
```
course-name/
  styles.css       ← copied verbatim from references/styles.css
  main.js          ← copied verbatim from references/main.js
  _base.html       ← customized shell (title, accent color, nav dots)
  _footer.html     ← copied verbatim from references/_footer.html
  build.sh         ← copied verbatim from references/build.sh
  ledgers/         ← Stage 1 + Stage 2 artifacts (mandatory)
    _paper.md      ← paper-level evidence ledger (Stage 1)
    _precis.md     ← plain-English précis, Stage 1 gate artifact
    01-slug.md     ← per-module ledgers (Stage 2)
    02-slug.md
    ...
  briefs/          ← module briefs, parallel path only (can delete after build)
  modules/
    01-situation.html
    02-cast.html
    ...
    07-pattern.html
  index.html       ← assembled by build.sh
```

**Step 1 (both paths): Setup.** Create the course directory. Copy these four files verbatim:
- `references/styles.css` → `course-name/styles.css`
- `references/main.js` → `course-name/main.js`
- `references/_footer.html` → `course-name/_footer.html`
- `references/build.sh` → `course-name/build.sh`

**Step 2 (both paths): Customize `_base.html`.** Read the template, write it out with three substitutions:
- Both instances of `COURSE_TITLE` → actual title
- The four `ACCENT_*` placeholders → chosen accent palette (pick from comments in `_base.html`)
- `NAV_DOTS` → one `<button class="nav-dot" ...>` per module

**Step 3: Write modules.**

#### Sequential path (simple sources)

Read `references/content-philosophy.md` and `references/gotchas.md`. Write modules one at a time. Each module file contains only the `<section class="module" id="module-N">` block — no `<html>`, `<head>`, `<body>`, `<style>`, or `<script>` tags.

Read `references/interactive-elements.md` for HTML patterns. Read `references/design-system.md` for visual conventions.

#### Parallel path (complex sources)

Dispatch modules to subagents in batches of up to 3. Each agent receives:
- Its module brief
- `references/content-philosophy.md` and `references/gotchas.md`
- Only the relevant sections of `references/interactive-elements.md` and `references/design-system.md`

Agents do NOT receive: the full paper (quotes are in the brief), other briefs, or unneeded reference sections.

After all agents finish, do a consistency check: nav dots match modules, transitions between modules make sense, tone is consistent, no actor contradictions.

**Step 4 (both paths): Assemble.** Run `build.sh`:
```bash
cd course-name && bash build.sh
```
This produces `index.html`. Open it.

**Critical rules:**
- **Never regenerate** `styles.css` or `main.js` — always copy from references
- Module files contain only `<section>` content
- Use CSS `scroll-snap-type: y proximity` (NOT `mandatory`)
- Use `min-height: 100dvh` with `100vh` fallback on `.module`
- Wire interactive elements via `data-*` attributes and CSS class names per `references/interactive-elements.md`
- Stakeholder network containers need `id`; causal chain animations need `data-steps='[...]'` JSON on `.causal-chain`

### Phase 4: Review and Open — the Stage 3 gate

After building, open the output (whichever mode was chosen: `index.html`, single-file HTML, or markdown document). Walk the user through what was made, then run the course against the **Release Criteria** (below) as a formal acceptance gate. Every criterion must pass. If any fails, name which one and fix that specifically — targeted fixes beat general polishing.

Before inviting the user to review, do one pass yourself: the 30-second skim test on every module. If any module fails, fix it before showing the course.

---

## Design Identity

The visual identity should feel like a **thoughtful essay-meets-infographic** — serious but inviting, like a really well-designed New Yorker article or a Pudding.cool piece. Warm, considered, unhurried.

- **Warm palette**: Off-white backgrounds (aged paper feel), warm grays, no cold whites or flat grays
- **Bold accent**: One confident accent color (burnt ochre, vermillion, deep teal, forest green — NOT purple gradients, NOT corporate blue)
- **Distinctive typography**: Editorial serif or bold geometric display for headings (Fraunces, Bricolage Grotesque — NEVER Inter, Roboto, Arial, or default system fonts). Clean sans-serif for body (DM Sans or similar). JetBrains Mono for quoted excerpts.
- **Weight the ink by importance.** Typography should encode priority, not just hierarchy. The TL;DR at the top of each screen is visually dominant. Bolded load-bearing words inside paragraphs are unmistakable. "Miss this and you're lost" flags are loud. A learner's eye should be physically pulled toward what matters. Uniform prose is the enemy.
- **Generous whitespace**: Modules breathe. Short paragraphs (2-3 sentences max), with space around them.
- **Alternating backgrounds**: Even/odd modules alternate warm background tones for rhythm.
- **Quote styling**: Block quotes from the paper are visually distinct (serif italic, left rule, muted background) so the learner knows they're looking at source material.
- **Depth without harshness**: Subtle warm shadows, never black.

---

## Reference Files

The `references/` directory contains detailed specs. **Read them only when you reach the relevant phase** — not upfront.

- **`references/content-philosophy.md`** — Visual density rules, metaphor guidelines, quiz design, tooltip rules, quote translation guidance. Read during Phase 2.5 and Phase 3.
- **`references/gotchas.md`** — Common failure points. Read during Phase 3 and Phase 4.
- **`references/module-brief-template.md`** — Template for Phase 2.5 briefs. Complex sources only.
- **`references/design-system.md`** — Complete CSS tokens, colors, typography, spacing, shadows, animations. Read during Phase 3.
- **`references/interactive-elements.md`** — Implementation patterns for every interactive element: stakeholder network diagrams, causal chain animations, timeline scrubbers, decision-fork explorers, perspective switchers, incentive x-rays, counterfactual sliders, pattern-match cards, quote-to-English translations, scenario quizzes, jargon tooltips. Read relevant sections during Phase 3.

---

## A Note on Faithfulness

Case studies often have contested interpretations. The paper is not neutral; neither is your analysis of it. When the course surfaces "the actual dynamic beneath the stated story," that's an interpretation too.

The evidence ledger and release criteria operationalize faithfulness — separating source-grounded claims from inferences, requiring a counter-reading, labeling interpretation linguistically. The underlying goal is simple: **a learner who understands the paper *and* can argue with it.** That's the mark of real comprehension. A course that only launders the author's view is propaganda in prettier clothes.

---

## Release Criteria

A course is done when it passes all of these. Treat them as a gate, not a wish list. If any criterion fails, the course isn't ready to ship — name the specific failure and fix that, don't generally "polish."

**☐ The central question is stated in plain English.** Module 1 contains one sentence, in normal language, that captures what the paper is actually asking. If a non-expert can't answer "what is this paper trying to figure out?" after reading Module 1, rewrite it.

**☐ Each module has a clear teaching job.** You can name, in one sentence, what the learner now knows that they didn't before the module started. If two modules overlap in job, merge them. If a module's job is vague, cut or refocus it.

**☐ At least one causal chain is explicit.** Somewhere in the course, a chain of events appears as step-by-step arrows with the "because" labeled on every arrow. No "and then" — every transition has a named mechanism.

**☐ At least one actor/incentive map exists.** A stakeholder network, incentive x-ray, or equivalent diagram showing who wants what and what pressures shape their choices. Visible, interactive, not buried.

**☐ Interpretation is labeled as interpretation.** Every claim that goes beyond what the paper directly says is linguistically signaled. Readers can distinguish "the paper says X" from "we infer Y because Z." Cross-check against each module's evidence ledger: every section-2 (interpretive) claim in the ledger should appear in the prose with inference-marking language.

**☐ The final module gives a reusable lens.** The closing module names the universal phenomenon the case instantiates, and shows 2-3 other domains where the same dynamic appears. If the learner can only apply the lens to this one case, the module failed.

**☐ No unexplained jargon remains.** Every domain term is tooltipped on first use per module. Scan each module looking specifically at technical words — even ones that feel obvious in context. "Leverage," "transmission mechanism," "marginal cost," "comorbidity" — all need tooltips. Check relentlessly.

**☐ No interaction is decorative only.** Every interactive element teaches something specific. For each one, name the misunderstanding it prevents or the insight it forces. If you can't, cut it. "It looks cool" is not a reason to keep it.

**☐ The 30-second skim test passes.** Scroll each module in 30 seconds, reading only TL;DRs, bolded words, and visuals. Does the main argument survive? Pass. Do you end up lost? Rewrite. This is the focus-drift gate.

**☐ The evidence ledger is complete and honest.** Every module has a ledger. Section 3 (open ambiguities) is not empty — if you think it is, you haven't looked hard enough. Section 4 (counter-reading) is not a straw-man.

Pass all ten, ship it.
