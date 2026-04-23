# Interactive Elements Reference

HTML patterns for every interactive element in a paper-to-course. Pick elements that serve the module's teaching job — never include one because it "looks cool." Every interaction must prevent a specific misunderstanding or force a specific insight.

> **Architecture note.** All CSS and JS live in `references/styles.css` and `references/main.js`, copied verbatim into every course directory. Do NOT inline `<style>` or `<script>` in module HTML. The engines in `main.js` auto-initialize by scanning for the class names and `data-*` attributes listed below. Module files contain ONLY `<section class="module">` content — no `<html>`, `<head>`, `<body>`.

## Table of Contents

**Mandatory elements** (every course must include ALL of these, distributed across modules):
1. [Stakeholder Network Diagram](#stakeholder-network-diagram)
2. [Causal Chain Animation](#causal-chain-animation)
3. [Quote-to-Plain-English Translation](#quote-to-plain-english-translation)
4. [Scenario Quiz](#scenario-quiz)
5. [Jargon Tooltips](#jargon-tooltips)

**Strongly recommended** (include at least two across the course):
6. [Timeline Scrubber](#timeline-scrubber)
7. [Decision Fork Explorer](#decision-fork-explorer)
8. [Perspective Switcher](#perspective-switcher)
9. [Incentive X-Ray](#incentive-x-ray)
10. [Counterfactual Slider](#counterfactual-slider)
11. [Pattern-Match Card](#pattern-match-card)

**Supporting structure** (use freely):
12. [Screen TL;DR](#screen-tldr)
13. [Block Quotes](#block-quotes)
14. [Callouts](#callouts) — aha, miss-this flag, counter-reading, info, warning
15. [Margin Notes](#margin-notes)
16. [Three-Bullet Recap](#three-bullet-recap)
17. [Show the Receipts Panel](#show-the-receipts-panel) — learner-facing evidence ledger
18. [Attention Checkpoints](#attention-checkpoints) — drag-order, tap-the-actor, etc.
19. [Recap Rail](#recap-rail) — persistent sidebar summary
20. [Actor Cards](#actor-cards) — for the Cast module
21. [Icon-Label Rows](#icon-label-rows)
22. [Numbered Step Cards](#numbered-step-cards)

---

## Stakeholder Network Diagram

An interactive graph where nodes are actors (people, companies, institutions, abstract forces) and edges show *who influences whom*. Hovering a node reveals the actor's goal, constraint, and belief. The mandatory "cast of characters" visualization for any paper with more than two stakeholders.

**Teaching job:** make the power structure legible. The learner should leave knowing who had leverage over whom, and whose influence ran in only one direction.

**Wiring.** `main.js` auto-initializes every `.stakeholder-network` on load. Positions are declarative (no force-directed simulation — positions are stable and authorable). Edges are drawn as SVG lines overlay. Pass actors as JSON in `data-actors` and edges in `data-edges`.

> **⚠️ Single-quote JSON bug.** `data-actors='[{"belief":"the user's request..."}]'` will terminate the attribute early. Replace apostrophes with `&apos;` or use double-quoted delimiters with escaped inner quotes (`data-actors="[{\"belief\":\"...\"}]"`).

**HTML:**
```html
<div class="stakeholder-network" id="network-module2"
     data-actors='[
       {"id":"ceo","label":"CEO","x":50,"y":20,"color":"var(--color-actor-1)","goal":"Protect stock-linked bonus","constraint":"Board visibility on every decision","belief":"Market will reward short-term margin"},
       {"id":"board","label":"Board","x":20,"y":60,"color":"var(--color-actor-2)","goal":"Shareholder returns","constraint":"Fiduciary duty","belief":"CEO&apos;s incentives are aligned"},
       {"id":"regulator","label":"Regulator","x":80,"y":60,"color":"var(--color-actor-3)","goal":"Market stability","constraint":"Political air cover","belief":"Industry self-reports honestly"},
       {"id":"workers","label":"Line Workers","x":50,"y":90,"color":"var(--color-actor-4)","goal":"Keep jobs","constraint":"No union","belief":"Reports upward will be ignored"}
     ]'
     data-edges='[
       {"from":"board","to":"ceo","label":"compensates","strength":"strong"},
       {"from":"ceo","to":"workers","label":"directs","strength":"strong"},
       {"from":"regulator","to":"ceo","label":"oversees","strength":"weak"},
       {"from":"workers","to":"board","label":"reports up (ignored)","strength":"broken"}
     ]'>
  <svg class="network-edges" aria-hidden="true"></svg>
  <div class="network-nodes"></div>
  <div class="network-detail" id="network-detail-network-module2">
    <p class="network-detail-hint">Hover or tap a node to see what drives them.</p>
  </div>
</div>
```

**Edge `strength` options:** `"strong"` (solid line), `"weak"` (dashed), `"broken"` (dashed + red tint — signifies influence that's nominal but functionally absent).

**Positioning:** `x` and `y` are percentages (0-100) of the container. Think of it as laying out actors on a canvas — keep related actors near each other, put "high influence" actors near the top, put "influenced" actors below. This is authored, not automatic.

**Rules:**
- Assign each actor one of the five `--color-actor-N` tokens. Major protagonists get the most distinct colors.
- Labels on edges should be verbs of influence: "compensates," "oversees," "funds," "certifies," "blocks," "reports to." Not "knows" or "talks to."
- Every actor's goal should be what they *actually* optimize for, not what they'd tell a journalist. "Protect stock-linked bonus" not "Drive long-term value."
- If an actor's "belief" contradicts another actor's actual behavior, that's load-bearing — consider flagging it in a callout.

---

## Causal Chain Animation

Step-by-step arrows showing event A → event B with the **"because"** explicitly labeled on each arrow. Replaces "and then…and then…" narration. The learner clicks "Next" to advance; each step highlights and the mechanism animates in.

**Teaching job:** kill post-hoc framing. The learner should leave able to name the mechanism at every link in the chain, not just the sequence of events.

**Wiring.** `main.js` auto-initializes every `.causal-chain`. Steps are JSON in `data-steps`. Each step: `{ "event": "...", "because": "...", "evidence": "...optional..." }`.

**HTML:**
```html
<div class="causal-chain" data-steps='[
  {"event":"CEO authorizes $40M commitment without board approval","because":"Compensation triggers required Q3 revenue &ge;$250M"},
  {"event":"Revenue recognized on incomplete contracts","because":"$40M deal was booked before delivery signed","evidence":"Internal email, p. 22"},
  {"event":"Auditor flags revenue recognition","because":"Standard ASC 606 review caught the early booking"},
  {"event":"Board calls emergency meeting","because":"Auditor letter creates director liability exposure"},
  {"event":"CEO resigns &quot;for personal reasons&quot;","because":"Negotiated exit avoids restatement + clawback"}
]'>
  <div class="chain-steps"></div>
  <div class="chain-controls">
    <button class="btn chain-next-btn">Next link</button>
    <button class="btn chain-all-btn">Show whole chain</button>
    <button class="btn chain-reset-btn">Reset</button>
    <span class="chain-progress"></span>
  </div>
</div>
```

**Rules:**
- Every arrow gets a "because." No "and then." If the mechanism is unclear, that's a sign the ledger hasn't done its job — go back to Stage 1.
- Keep events short (one clause). Put the detail in `because` or `evidence`.
- The chain should have 4-7 steps. More and the learner loses the arc; fewer and you're probably compressing mechanisms that deserve their own links.
- `evidence` is optional but powerful — it shows the learner where the claim comes from. Prefer it over hand-waving.

---

## Quote-to-Plain-English Translation

The paper-equivalent of code-to-English translation. Three stacked blocks: the **original quote** from the paper, a **plain-English rewrite**, and **"what they actually mean"** — the hidden dynamic underneath the stated words. At least one per module.

**Teaching job:** bridge the gap between what the paper says and what's actually going on. Academic and legal prose especially love to bury the live dynamic under euphemism — "market-clearing price discovery occurred" → "the stock cratered and everyone panicked."

**HTML:**
```html
<div class="quote-translation animate-in">
  <div class="quote-original">
    <span class="translation-label">From the paper</span>
    <blockquote>
      "The bank's counterparty risk management framework operated within established parameters throughout the period under review."
      <cite>— Chapter 4, p. 112</cite>
    </blockquote>
  </div>
  <div class="quote-plain">
    <span class="translation-label">Plain English</span>
    <p>The bank's system for tracking who owed them money was technically following its own rules.</p>
  </div>
  <div class="quote-meaning">
    <span class="translation-label">What they actually mean</span>
    <p>The rules were set so loosely that "following them" was meaningless. The bank didn't break its framework; the framework didn't prevent anything. Load-bearing word: <strong>"established."</strong> It doesn't say <em>adequate</em>.</p>
  </div>
</div>
```

**Rules:**
- The **plain-English rewrite** is a literal translation — same meaning, no jargon. Don't editorialize here.
- The **"actually mean"** block is where interpretation happens. Linguistically mark it: "What this actually says is…", "The load-bearing phrase is…", "The author is hedging because…"
- If the "actually mean" block just restates the plain rewrite, cut the block — it's not earning its place.
- Quote attribution (`<cite>`) is mandatory. It builds trust and lets motivated learners verify.
- Prefer quotes that are load-bearing over quotes that are colorful. A dull sentence that holds up the argument beats a quotable one that doesn't.

---

## Scenario Quiz

Situational questions with instant feedback. Learner is given a scenario and asked what a specific actor would likely do, and why. Prefer this over recall quizzes ("what year did X happen?").

**Teaching job:** test whether the learner can reason forward from the dynamics — not just recall facts. If they've grokked the incentives, the answer should feel obvious.

**Wiring.** `main.js` exposes `window.selectOption(btn)`, `window.checkQuiz(containerId)`, and `window.resetQuiz(containerId)`. Per-question feedback goes in `data-explanation-right` and `data-explanation-wrong` on the `.quiz-question-block`.

**HTML:**
```html
<div class="quiz-container" id="quiz-module4">
  <div class="quiz-question-block"
       data-correct="option-b"
       data-explanation-right="Right — Diana&apos;s compensation vests on Q4 revenue, and the deal closes the quarter above the trigger. Her disclosed positions make the conflict near-impossible to act against."
       data-explanation-wrong="Think about what Diana is optimizing for. Her stated duty (fiduciary oversight) and her actual incentive (compensation trigger) are pointing in different directions.">
    <div class="scenario-block">
      <span class="scenario-label">Scenario</span>
      <p>It&apos;s October 2019. Director Diana sits on both the compensation committee and the audit committee. A $40M deal is booked late in Q3 — unusually large, unusually fast. Diana&apos;s own bonus vests on Q4 revenue clearing $250M; this deal pushes them over the line. What does she most likely do at the next audit review?</p>
    </div>
    <h3 class="quiz-question">The most likely outcome?</h3>
    <div class="quiz-options">
      <button class="quiz-option" data-value="option-a" onclick="selectOption(this)">
        <div class="quiz-option-radio"></div>
        <span>Flags the deal&apos;s timing and demands an independent review.</span>
      </button>
      <button class="quiz-option" data-value="option-b" onclick="selectOption(this)">
        <div class="quiz-option-radio"></div>
        <span>Accepts the CFO&apos;s explanation and moves on quickly.</span>
      </button>
      <button class="quiz-option" data-value="option-c" onclick="selectOption(this)">
        <div class="quiz-option-radio"></div>
        <span>Privately resigns from the audit committee but says nothing publicly.</span>
      </button>
    </div>
    <div class="quiz-feedback"></div>
  </div>

  <button class="quiz-check-btn" onclick="checkQuiz('quiz-module4')">Check my answer</button>
  <button class="quiz-reset-btn" onclick="resetQuiz('quiz-module4')">Try again</button>
</div>
```

**Rules:**
- Options should each represent a different *plausible* misreading. No throwaway wrong answers. The learner shouldn't be able to eliminate by vibes.
- The correct option should follow from the dynamics established earlier in the course. If it requires outside knowledge, the course failed to set it up.
- Explanations name the specific incentive or constraint that drives the answer. Not "because she's corrupt" — "because her compensation vests on the exact metric the deal affects."
- One scenario quiz per module. More is overkill.

---

## Jargon Tooltips

Every domain term, on first use per module, wrapped in a tooltip that reveals a plain-English definition on hover (desktop) or tap (mobile). The learner never has to Google anything.

**Teaching job:** remove every friction that forces the learner out of the course. A single un-defined term is enough to lose a skimmer.

**Wiring.** `main.js` finds every `.term` on load and wires hover + tap. The tooltip is `position: fixed` and appended to `<body>` so it's never clipped by ancestor overflow.

**HTML:**
```html
<p>The auditor flagged the booking as a
  <span class="term" data-definition="ASC 606 is an accounting rule that controls when a company is allowed to count money from a contract as revenue. The rule tries to prevent companies from booking revenue before they&apos;ve actually delivered the goods or services they were paid for.">ASC 606 violation</span>
  — the company recognized revenue before the contract was signed.</p>
```

**Rules:**
- Mark EVERY technical term on first use per module. Not once per course — once per module. Modules can be read standalone.
- Definitions: 1-2 sentences, plain English, no recursive jargon. If your definition of "counterparty risk" uses the word "counterparty," rewrite it.
- Use a metaphor when it helps: "A **margin call** is like a landlord demanding extra rent the moment the house's value drops — except the tenant signed up for this when they moved in."
- Never mark the same term twice on the same screen.
- Common targets: named laws ("Dodd-Frank," "ASC 606," "Title IX"), economic jargon ("marginal cost," "counterparty risk," "basis point"), domain acronyms ("CDO," "SPAC," "CROI"), field-specific verbs ("levered up," "marked to market," "syndicated").

---

## Timeline Scrubber

Drag a handle through events; the state of the system (actors' positions, visible quotes, highlighted causes) updates to match. Useful for papers with dense chronology.

**Teaching job:** let the learner reconstruct the sequence physically. Reading a timeline as prose is forgettable; dragging one is not.

**Wiring.** `main.js` auto-initializes every `.timeline-scrubber` on load. Events are JSON in `data-events`. Each event: `{ "date": "2019-10-14", "label": "...", "detail": "...", "actor": "ceo" }` where `actor` (optional) highlights one of the five actor colors.

**HTML:**
```html
<div class="timeline-scrubber" data-events='[
  {"date":"2019-Q1","label":"New CEO installed","detail":"Board approves compensation package 80% stock-linked","actor":"board"},
  {"date":"2019-Q2","label":"Q2 revenue miss","detail":"Company misses analyst expectations by $18M","actor":"ceo"},
  {"date":"2019-10-14","label":"$40M deal signed","detail":"Deal booked late Q3, push revenue over Q4 trigger","actor":"ceo"},
  {"date":"2019-11-02","label":"Auditor flags","detail":"ASC 606 review catches early booking","actor":"auditor"},
  {"date":"2019-12-19","label":"CEO resigns","detail":"Stated reason: &quot;personal matters.&quot; Negotiated exit avoids clawback","actor":"board"}
]'>
  <div class="timeline-track">
    <div class="timeline-fill"></div>
    <input type="range" class="timeline-range" min="0" max="4" value="0" aria-label="Scrub through timeline">
    <div class="timeline-markers"></div>
  </div>
  <div class="timeline-card">
    <div class="timeline-date"></div>
    <div class="timeline-label"></div>
    <div class="timeline-detail"></div>
  </div>
</div>
```

**Rules:**
- Keep to 5-9 events. More and the scrubber becomes unusable; fewer and it doesn't earn its interactivity.
- Dates can be loose (`"2019-Q1"`, `"Early 2020"`) if the paper itself is loose. Don't fabricate precision.
- `actor` field should be used sparingly — only when tying an event to a specific actor's agency helps the learner.
- Pair with a causal chain nearby if the *mechanisms* matter. The timeline shows *what and when*; the chain shows *why*.

---

## Decision Fork Explorer

A single card showing a turning point with two paths: "what actually happened" and "what could have happened." Click each branch to expand the scenario + consequences.

**Teaching job:** make counterfactuals concrete. "Things could have gone differently" is an abstract claim; showing the realistic alternative — with named consequences — converts it into intuition.

**HTML:**
```html
<div class="decision-fork">
  <div class="fork-header">
    <span class="fork-label">Turning point</span>
    <h3>Q3 2019 — The board has the auditor's flag on its desk</h3>
  </div>
  <div class="fork-branches">
    <button class="fork-branch fork-actual" onclick="selectForkBranch(this)">
      <span class="fork-tag">What happened</span>
      <strong>The board defers to management</strong>
      <div class="fork-detail">
        <p>The compensation committee chair meets privately with the CEO. Audit review is scheduled for Q1 2020 — after bonus vesting.</p>
        <p class="fork-consequence"><strong>Consequence:</strong> $14M in bonuses are paid on revenue that's later restated. Shareholders sue in 2021.</p>
      </div>
    </button>
    <button class="fork-branch fork-counterfactual" onclick="selectForkBranch(this)">
      <span class="fork-tag">What could have happened</span>
      <strong>The board triggers an independent review immediately</strong>
      <div class="fork-detail">
        <p>Audit committee pulls Q3 review forward. Independent counsel engaged within 10 days.</p>
        <p class="fork-consequence"><strong>Plausible consequence:</strong> CEO removed before bonus vests. No restatement. Stock drops 18% on disclosure; no shareholder suit.</p>
        <p class="fork-constraint"><em>Why this was realistic:</em> Two directors (Patel, Cho) had voted for independent review in 2017. Precedent existed.</p>
      </div>
    </button>
  </div>
</div>
```

**Rules:**
- The counterfactual must be **realistic**, not wishful. Name the specific factual basis for why it could have gone the other way (a prior vote, a draft memo, a dissenting opinion).
- Consequences in both branches should be as concrete as the paper allows. "Shareholders would have been happier" is weak; "shareholder suit would likely not have been filed" is strong.
- The `fork-constraint` line is where you explain what made the alternative plausible. Without it, the counterfactual feels invented.
- Decision forks live in the Pivots module. Don't use them everywhere.

---

## Perspective Switcher

Same event, toggle between different actors' views. Tabs across the top, content swaps below.

**Teaching job:** make the learner feel how the same fact looks from different seats. A regulator sees "insufficient oversight"; a CEO sees "aggressive timeline"; a worker sees "quarter-end chaos." All true, all incomplete.

**HTML:**
```html
<div class="perspective-switcher">
  <div class="perspective-tabs">
    <button class="perspective-tab active" data-view="ceo" onclick="showPerspective(this)">CEO</button>
    <button class="perspective-tab" data-view="board" onclick="showPerspective(this)">Board</button>
    <button class="perspective-tab" data-view="worker" onclick="showPerspective(this)">Line Workers</button>
    <button class="perspective-tab" data-view="regulator" onclick="showPerspective(this)">Regulator</button>
  </div>
  <div class="perspective-viewport">
    <div class="perspective-view active" id="perspective-ceo">
      <p class="perspective-frame"><strong>From the CEO&apos;s seat:</strong></p>
      <p>"We had a revenue miss in Q2 and my board was already restless. Closing that deal late in Q3 wasn&apos;t aggressive — it was responsible. The revenue was real. The contract was coming. The auditor was being pedantic about timing."</p>
      <p class="perspective-note">Self-framing: decisive execution. What this view <em>omits</em>: the compensation trigger that would miss if the deal slipped by one day.</p>
    </div>
    <div class="perspective-view" id="perspective-board">
      <p class="perspective-frame"><strong>From the board&apos;s seat:</strong></p>
      <p>"We approved the framework. We trusted the CEO to execute. The auditor raised a procedural flag, and we were scheduling a proper review."</p>
      <p class="perspective-note">Self-framing: diligent stewardship. What this view <em>omits</em>: the committee chair&apos;s private meeting with the CEO before the review was scheduled.</p>
    </div>
    <div class="perspective-view" id="perspective-worker">
      <p class="perspective-frame"><strong>From the line workers&apos; seat:</strong></p>
      <p>"We&apos;d flagged the contract was half-built three weeks earlier. Our reports went to a director who told us the CFO would &quot;look into it.&quot; We heard nothing back."</p>
      <p class="perspective-note">Self-framing: ignored. What this view <em>confirms</em>: information existed; upward flow was blocked.</p>
    </div>
    <div class="perspective-view" id="perspective-regulator">
      <p class="perspective-frame"><strong>From the regulator&apos;s seat:</strong></p>
      <p>"The company&apos;s self-reporting looked clean. We had no independent signal until the auditor letter surfaced in Q1 of the following year."</p>
      <p class="perspective-note">Self-framing: constrained by information. What this view <em>omits</em>: the regulator&apos;s routine review cycle hadn&apos;t updated since 2014.</p>
    </div>
  </div>
</div>
```

**Rules:**
- Each perspective must include a "self-framing" line (how this actor would describe their own behavior) AND a "what this view omits/confirms" line. The omission is the load-bearing part.
- Keep perspectives to 3-5 actors. More is visual noise.
- Don't include a "correct" perspective. The point is that no single view is complete.

---

## Incentive X-Ray

For each actor, show the scoreboard they're actually optimizing for — distinct from the goal they'd state publicly. A horizontal row of cards, one per actor.

**Teaching job:** surface incentive misalignment explicitly. Most paper failures happen because stated and actual scoreboards diverge; naming the real scoreboard is often 80% of the insight.

**HTML:**
```html
<div class="incentive-xray">
  <div class="xray-card" style="--actor-color: var(--color-actor-1)">
    <div class="xray-actor">CEO</div>
    <div class="xray-row">
      <span class="xray-label">Stated goal</span>
      <span class="xray-stated">"Long-term shareholder value"</span>
    </div>
    <div class="xray-row">
      <span class="xray-label">Actual scoreboard</span>
      <span class="xray-actual">Q4 revenue &ge;$250M (bonus trigger)</span>
    </div>
    <div class="xray-gap">
      <strong>Gap:</strong> One quarter of revenue matters vastly more than any year afterward.
    </div>
  </div>

  <div class="xray-card" style="--actor-color: var(--color-actor-2)">
    <div class="xray-actor">Board</div>
    <div class="xray-row">
      <span class="xray-label">Stated goal</span>
      <span class="xray-stated">"Oversight and stewardship"</span>
    </div>
    <div class="xray-row">
      <span class="xray-label">Actual scoreboard</span>
      <span class="xray-actual">Avoid becoming liable for disclosure failures</span>
    </div>
    <div class="xray-gap">
      <strong>Gap:</strong> Proactive investigation creates paper trail. Passive trust does not.
    </div>
  </div>

  <div class="xray-card" style="--actor-color: var(--color-actor-3)">
    <div class="xray-actor">Auditor</div>
    <div class="xray-row">
      <span class="xray-label">Stated goal</span>
      <span class="xray-stated">"Independent assurance"</span>
    </div>
    <div class="xray-row">
      <span class="xray-label">Actual scoreboard</span>
      <span class="xray-actual">Retain a $14M recurring engagement</span>
    </div>
    <div class="xray-gap">
      <strong>Gap:</strong> The auditor is paid by the party they audit. This is allowed. It is also load-bearing.
    </div>
  </div>
</div>
```

**Rules:**
- The "stated" goal should be in direct quotes — ideally pulled from actual corporate language, not paraphrased.
- The "actual" scoreboard should be falsifiable. "Shareholder value" is not a scoreboard; "next-quarter EPS" is.
- The "Gap" line is where the teaching happens. Keep it to one sentence.

---

## Counterfactual Slider

A slider that varies one parameter; as the learner drags, the outcome changes visually (via class changes or text swaps). Best for causal stories with a single lever.

**Teaching job:** make causal sensitivity tangible. "The outcome depended on regulatory timing" is forgettable; a slider where regulatory timing visibly flips the result is not.

**Wiring.** `main.js` auto-initializes every `.counterfactual-slider`. Pass outcomes as JSON in `data-outcomes` — an array where index matches the slider's current integer value. Each outcome: `{ "label": "If X were Y…", "result": "Then Z.", "color": "success|warning|error|neutral" }`.

**HTML:**
```html
<div class="counterfactual-slider" data-outcomes='[
  {"label":"If the auditor had flagged in Q2","result":"CEO would have missed bonus trigger. No fraud incentive forms. Restatement avoided.","color":"success"},
  {"label":"If the auditor had flagged mid-Q3","result":"Deal still closes. CEO pressures for Q4 re-review. Outcome uncertain.","color":"warning"},
  {"label":"If the auditor had flagged in Q4 (actual)","result":"Deal closed, bonuses paid, restatement triggers shareholder suit.","color":"error"},
  {"label":"If the auditor had flagged only in Q1 next year","result":"Statute of limitations complications. Likely no restatement. Case closed quietly.","color":"neutral"}
]'>
  <div class="slider-lever">
    <label class="slider-label">When the auditor flags the issue:</label>
    <input type="range" class="slider-range" min="0" max="3" value="2" aria-label="Counterfactual slider">
    <div class="slider-markers">
      <span>Q2 earlier</span><span>Mid-Q3</span><span class="active">Q4 (actual)</span><span>Q1 next year</span>
    </div>
  </div>
  <div class="slider-outcome">
    <div class="outcome-label"></div>
    <div class="outcome-result"></div>
  </div>
</div>
```

**Rules:**
- One lever per slider. Two levers = matrix = overwhelming.
- Outcomes must be in the paper's realistic space. Don't invent a timeline where regulation was different unless the paper supports it.
- Mark the actual historical outcome clearly (the `active` marker) so the learner always has an anchor.

---

## Pattern-Match Card

The course's payload. Names the universal phenomenon this case instantiates, and shows 2-3 other domains where the same pattern shows up.

**Teaching job:** give the learner a reusable lens. The final module must include at least one. If they can only apply the insight to this one case, the course failed.

**HTML:**
```html
<div class="pattern-match">
  <div class="pattern-header">
    <span class="pattern-label">The universal pattern</span>
    <h2 class="pattern-name">Principal–Agent Problem with Captured Monitor</h2>
    <p class="pattern-desc">A principal (shareholders) delegates to an agent (CEO) whose interests are imperfectly aligned. A monitor (auditor) exists to bridge the gap — but the monitor is paid by the agent, so the monitor&apos;s incentive undermines their purpose. Failure isn&apos;t a surprise; it&apos;s a structural near-inevitability when the numbers get tight.</p>
  </div>

  <div class="pattern-instances">
    <div class="pattern-instance">
      <div class="pattern-domain">Pharmaceutical trials</div>
      <p>Drug companies fund the clinical trials that test their own drugs. Statistical adjudication is technically independent; economically, the lab depends on the contract.</p>
    </div>
    <div class="pattern-instance">
      <div class="pattern-domain">Bond ratings</div>
      <p>Rating agencies are paid by the issuers of the bonds they rate. In 2008, this produced AAA ratings on mortgage bundles the agencies could not have rationally believed were AAA.</p>
    </div>
    <div class="pattern-instance">
      <div class="pattern-domain">Journalism</div>
      <p>Ad-supported media rates its advertisers&apos; products in adjacent pages. The conflict is usually disclosed, which is mistaken for being managed.</p>
    </div>
  </div>

  <div class="pattern-test">
    <strong>You&apos;ll see this pattern whenever:</strong> a third party exists to verify trust — and the thing being verified pays for the verification.
  </div>
</div>
```

**Rules:**
- The pattern must be named. "Sometimes incentives go wrong" is not a pattern. "Principal-agent problem with captured monitor" is.
- 2-3 instances. Not 5. Not 1.
- The instances should span distinct domains. If all three are finance, find a non-finance one.
- The "You'll see this pattern whenever…" line is the reusable heuristic. Keep it short.

---

## Screen TL;DR

A one-sentence summary at the top of every screen, visually dominant. If the learner reads only this, they've gotten the main thing.

**HTML:**
```html
<section class="screen animate-in">
  <div class="screen-tldr">The CEO wasn&apos;t deceived — the CEO was optimizing. Optimizing for the wrong scoreboard.</div>
  <h2 class="screen-heading">How a rational actor picked the wrong metric</h2>
  <!-- rest of screen -->
</section>
```

**Rules:**
- One sentence. Hard cap.
- Plain language. No jargon.
- States the argument, not the topic. "The CEO wasn't deceived — the CEO was optimizing for the wrong scoreboard" ✓. "This screen covers the CEO's decision-making" ✗.

---

## Block Quotes

Quotes from the source paper appear throughout the course. They need to look distinct from course prose so the learner always knows what's being cited.

**HTML:**
```html
<blockquote class="paper-quote">
  <p>"The incident, while regrettable, fell outside the scope of the existing regulatory framework."</p>
  <cite>— Commission Report, Section 4.2, p. 88</cite>
</blockquote>
```

**Rules:**
- Every quote needs attribution. No exceptions.
- If the quote is long (>2 sentences), consider pairing it with a quote-to-plain-English block instead of using it raw.
- Quotes styled in Fraunces italic on a warm surface with a left accent rule. This is handled by CSS; don't inline styles.

---

## Callouts

Highlighted boxes for specific pedagogical purposes. Six variants, each with a specific job.

**HTML:**
```html
<!-- "Aha" insight. Max 2 per module. -->
<div class="callout callout-accent">
  <div class="callout-icon">💡</div>
  <div class="callout-content">
    <strong class="callout-title">The actual game</strong>
    <p>The board wasn't sleeping. The board was protecting itself from disclosure liability — which meant NOT knowing things it could later be asked about.</p>
  </div>
</div>

<!-- Miss this and you're lost. Use for truly load-bearing ideas. -->
<div class="callout callout-critical">
  <div class="callout-icon">⚑</div>
  <div class="callout-content">
    <strong class="callout-title">Miss this and the rest won&apos;t make sense</strong>
    <p>"Established framework" does not mean "adequate framework." Throughout the report, the regulator uses procedural language to describe substantive gaps. Every time you see "framework," substitute "whatever rules happen to exist."</p>
  </div>
</div>

<!-- Counter-reading. Mandatory at least once in the course. -->
<div class="callout callout-counter">
  <div class="callout-icon">⇄</div>
  <div class="callout-content">
    <strong class="callout-title">The strongest alternative reading</strong>
    <p>A careful skeptic would argue the CEO was genuinely surprised by the audit flag. The pivot documents are dated *after* the auditor letter, which would support a reactive-scramble reading over the strategic-cover-up reading this course proposes. You should hold both readings at once.</p>
  </div>
</div>

<!-- Good to know, not load-bearing. -->
<div class="callout callout-info">
  <div class="callout-icon">ℹ</div>
  <div class="callout-content">
    <strong class="callout-title">Historical context</strong>
    <p>ASC 606 replaced a patchwork of industry-specific revenue rules in 2018. The 2019 events unfolded under the new regime&apos;s first full cycle.</p>
  </div>
</div>

<!-- Common misreading. -->
<div class="callout callout-warning">
  <div class="callout-icon">⚠</div>
  <div class="callout-content">
    <strong class="callout-title">Common misreading</strong>
    <p>It&apos;s tempting to read this as a &quot;bad apple&quot; story — one rogue CEO. The incentive structure produced the outcome; a different CEO in the same seat faces the same pressures.</p>
  </div>
</div>

<!-- Ambiguity flag — surface where evidence thins. -->
<div class="callout callout-ambiguity">
  <div class="callout-icon">?</div>
  <div class="callout-content">
    <strong class="callout-title">Where the evidence thins</strong>
    <p>The paper doesn&apos;t establish whether the CEO knew the deal was incomplete before signing. Internal emails are quoted but not dated. This course assumes they knew, based on timing on p. 22 — but this is interpretation, not fact.</p>
  </div>
</div>
```

**Rules:**
- `callout-accent` — aha insights. **Max 2 per module.** More dilutes them.
- `callout-critical` — "miss this and you're lost." Reserve for truly load-bearing ideas. Subtlety is the enemy here; be loud.
- `callout-counter` — the alternative reading from the ledger's section 4. **Mandatory in at least one module.**
- `callout-info` — good-to-know, not argument-critical.
- `callout-warning` — flags common misreadings the learner is likely to fall into.
- `callout-ambiguity` — where the paper is silent and the course is interpreting. **Use generously** — transparent rigor is a trust-builder.

---

## Margin Notes

Short single-line restatements beside a dense passage. The learner who bounces off the prose still gets the point from the margin.

**HTML:**
```html
<div class="with-margin">
  <div class="margin-note">In plain English: the rule didn't fit the situation, so they called the situation &quot;out of scope.&quot;</div>
  <p>
    The Commission concluded that the incident, while regrettable, fell outside the scope of the existing regulatory framework. The framework, established under the 2014 Modernization Act, had been designed primarily to address vertical integration concerns and had not anticipated the emerging pattern of algorithmic cross-market coordination that characterized the 2019 events.
  </p>
</div>
```

On mobile, `.margin-note` stacks above the paragraph. On desktop it sits in the left margin.

---

## Three-Bullet Recap

Every module ends with a three-bullet recap. If the learner remembers only three things, these are them.

**HTML:**
```html
<div class="module-recap">
  <div class="recap-label">If you remember three things from this module</div>
  <ol class="recap-list">
    <li>The CEO wasn&apos;t deceived — the CEO was optimizing for a scoreboard (Q4 revenue trigger) that diverged from the board&apos;s stated goal (long-term value).</li>
    <li>The auditor&apos;s flag was procedural, not substantive. &quot;Framework&quot; language consistently masks gaps in what rules cover.</li>
    <li>The pattern here is principal-agent with a captured monitor. You&apos;ll see it anywhere a third party verifies trust and is paid by the party being verified.</li>
  </ol>
</div>
```

**Rules:**
- Three bullets. Not four. Not two.
- Each bullet is a sentence, not a phrase.
- If you can't compress a module's teaching into three bullets, the module is doing too much.

---

## Show the Receipts Panel

A collapsible panel on each module that exposes a condensed evidence ledger — source-grounded claims with citations, interpretive claims with their inference basis, and ambiguities flagged. Turns epistemic rigor into a visible feature.

**HTML:**
```html
<details class="receipts-panel">
  <summary class="receipts-toggle">Show the receipts for this module</summary>
  <div class="receipts-body">
    <div class="receipts-section">
      <h4>What the paper directly says</h4>
      <ul>
        <li>CEO received $4.2M in stock-linked compensation in 2019 <cite>[p. 14]</cite></li>
        <li>Auditor letter dated November 2, 2019 <cite>[Appendix B]</cite></li>
      </ul>
    </div>
    <div class="receipts-section">
      <h4>What this course infers (and why)</h4>
      <ul>
        <li>The board&apos;s deferral was defensive, not negligent. <em>Inference basis: two directors had records of demanding independent review in 2017; 2019 deferral pattern is a divergence from their established behavior.</em></li>
      </ul>
    </div>
    <div class="receipts-section">
      <h4>Where the evidence thins</h4>
      <ul>
        <li>Whether the CEO knew the deal was incomplete before signing is not established in the paper. Internal emails are quoted but undated.</li>
      </ul>
    </div>
    <div class="receipts-section">
      <h4>The strongest alternative reading</h4>
      <p>A skeptic would argue the CEO was reactive, not strategic — the pivot documents post-date the auditor letter. This course finds the strategic reading more consistent with the compensation structure, but the reactive reading remains viable.</p>
    </div>
  </div>
</details>
```

**Rules:**
- Include a receipts panel on every module. One of the most trust-building features of the course.
- Don't duplicate the full ledger — condense to the items relevant to this module.
- Linguistic marking of interpretation is non-negotiable. Never present a section-2 claim as if it were section-1.

---

## Attention Checkpoints

Micro-interactions every 2-3 screens to pull drifters back in. Lightweight — a tap, a drag, a reveal.

**Tap-the-actor:**
```html
<div class="checkpoint checkpoint-tap">
  <p class="checkpoint-prompt">Tap the actor who gained the most from the Q3 deal closing on time.</p>
  <div class="checkpoint-options">
    <button class="checkpoint-option" data-correct="false" onclick="checkpointAnswer(this, 'The board got audit paper trail protection, but the dollars went elsewhere.')">Board</button>
    <button class="checkpoint-option" data-correct="true" onclick="checkpointAnswer(this, 'Right — the CEO&apos;s bonus vested on Q4 revenue crossing $250M. The deal pushed them over.')">CEO</button>
    <button class="checkpoint-option" data-correct="false" onclick="checkpointAnswer(this, 'The auditor billed a review either way; their interest is neutral.')">Auditor</button>
  </div>
  <div class="checkpoint-feedback"></div>
</div>
```

**Drag-to-order:**
```html
<div class="checkpoint checkpoint-order" data-correct-order="flag,meet,defer,vest">
  <p class="checkpoint-prompt">Drag these events into the order they occurred.</p>
  <div class="checkpoint-draggables">
    <div class="checkpoint-draggable" draggable="true" data-id="vest">Bonuses vest</div>
    <div class="checkpoint-draggable" draggable="true" data-id="flag">Auditor flags the booking</div>
    <div class="checkpoint-draggable" draggable="true" data-id="defer">Board defers review to Q1</div>
    <div class="checkpoint-draggable" draggable="true" data-id="meet">Committee chair meets CEO privately</div>
  </div>
  <div class="checkpoint-feedback"></div>
</div>
```

**Which-is-the-real-reason:**
```html
<div class="checkpoint checkpoint-tap">
  <p class="checkpoint-prompt">Which was the <em>stated</em> reason for the CEO&apos;s resignation, and which was the <em>real</em> one?</p>
  <div class="checkpoint-pair">
    <div class="checkpoint-claim" data-role="stated">"Personal reasons"</div>
    <div class="checkpoint-claim" data-role="real">Negotiated exit to avoid clawback on already-paid bonuses</div>
  </div>
</div>
```

**Rules:**
- Keep checkpoints short. 10 seconds of interaction, not 2 minutes of puzzle-solving.
- Feedback should be one sentence. Either "right, because X" or "not quite, because Y."
- No gotcha checkpoints. If a reader who followed the module would fail, the checkpoint is testing something the module didn't teach.

---

## Recap Rail

A thin persistent sidebar (desktop) or top drawer (mobile) showing three-bullet recaps of completed modules. The learner who drifts can recover without re-reading.

**HTML:**
The recap rail is injected automatically by `main.js` based on the `.module-recap` elements present in the page. You don't write markup for it — just ensure every module has a `.module-recap` block, and the rail will populate.

Trigger: click the accent-colored fin on the right edge of the screen. On mobile, it opens as a bottom sheet.

---

## Actor Cards

Profile cards for each stakeholder in the Cast module. One per actor, arranged in a grid.

**HTML:**
```html
<div class="actor-cards">
  <div class="actor-card" style="--actor-color: var(--color-actor-1)">
    <div class="actor-avatar">M</div>
    <div class="actor-name">Mira Chen</div>
    <div class="actor-role">CEO, 2019–2020</div>
    <div class="actor-row"><span class="actor-label">Wants</span><span>Q4 revenue above $250M</span></div>
    <div class="actor-row"><span class="actor-label">Constrained by</span><span>Board visibility, auditor timing</span></div>
    <div class="actor-row"><span class="actor-label">Believes</span><span>Market rewards decisive execution</span></div>
  </div>
  <div class="actor-card" style="--actor-color: var(--color-actor-2)">
    <div class="actor-avatar">B</div>
    <div class="actor-name">Board of Directors</div>
    <div class="actor-role">Seven members, six independent</div>
    <div class="actor-row"><span class="actor-label">Wants</span><span>Shareholder returns; litigation-free tenure</span></div>
    <div class="actor-row"><span class="actor-label">Constrained by</span><span>Fiduciary duty, disclosure liability</span></div>
    <div class="actor-row"><span class="actor-label">Believes</span><span>CEO&apos;s incentives are aligned by design</span></div>
  </div>
  <!-- more cards -->
</div>
```

**Rules:**
- "Wants" is the actual scoreboard, not the stated goal.
- "Believes" is what they'd sincerely say if pressed — not what they'd publish in a press release.
- Use actor colors consistently — the CEO's color in the actor card should match the CEO's node in the stakeholder network in a later module.

---

## Icon-Label Rows

For listing concepts, forces, or factors. Replaces bullet-point paragraphs.

```html
<div class="icon-rows">
  <div class="icon-row">
    <div class="icon-circle" style="background: var(--color-actor-1)">⚖️</div>
    <div>
      <strong>Regulatory drift</strong>
      <p>Rules lag reality by 3-5 years as a structural feature, not a bug.</p>
    </div>
  </div>
  <div class="icon-row">
    <div class="icon-circle" style="background: var(--color-actor-2)">💰</div>
    <div>
      <strong>Compensation clock</strong>
      <p>Quarterly triggers overweight the last ten days of every three months.</p>
    </div>
  </div>
</div>
```

---

## Numbered Step Cards

For sequences. Visual, scannable, each step stands alone.

```html
<div class="step-cards">
  <div class="step-card">
    <div class="step-num">1</div>
    <div class="step-body">
      <strong>The revenue miss sets the stage.</strong>
      <p>Q2 missed analyst expectations by $18M. Board patience begins to erode.</p>
    </div>
  </div>
  <div class="step-card">
    <div class="step-num">2</div>
    <div class="step-body">
      <strong>The compensation math becomes load-bearing.</strong>
      <p>Q4 bonus trigger is $250M. With Q3 at $231M, the CEO needs $19M from somewhere, fast.</p>
    </div>
  </div>
  <!-- more steps -->
</div>
```

---

## A note on fallback modes

If the course is being rendered in a lower-fidelity runtime (single-file HTML or structured markdown), every interactive element here has a static equivalent that must carry the same teaching job:

- **Stakeholder Network** → described as `[Stakeholder network: Board compensates CEO (strong); CEO directs Workers (strong); Workers report to Board (broken); Regulator oversees CEO (weak)]`
- **Causal Chain** → numbered list where each item explicitly names the "because"
- **Timeline Scrubber** → chronological list with dates
- **Decision Fork** → side-by-side prose: "What happened" / "What could have happened"
- **Perspective Switcher** → sequential headings, one per actor
- **Incentive X-Ray** → table (stated / actual / gap)
- **Counterfactual Slider** → list of "if X, then Y" cases
- **Pattern Match** → the pattern name + three labeled instances as prose
- **Tooltips** → parenthetical definitions on first use

Degrading the form is allowed. Degrading the function is not.
