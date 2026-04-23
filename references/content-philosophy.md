# Content Philosophy

How to write and design course content that survives a distracted learner's attention. This is the operational companion to "Designed for Focus Drift" in SKILL.md — the philosophy, stated as rules with examples.

**The learner you are writing for.** Intelligent, curious, short-fused. Their eye finds filler before it finds substance. They'll skim the first half of a screen and bounce if the payoff isn't visible. They will not reward patience. Every design decision in this document exists because of this one person.

**The test that governs everything.** A reader who only looks at the headline, the bolded words, and the graphic should get 80% of the point. If they'd be lost, the screen has failed.

Everything below is downstream of that test.

---

## 1. Visual Density Rules

### The screen is the unit, not the module

A module is 4–6 screens. A **screen** is the viewport-sized block a reader sees when they stop scrolling. Every screen is self-contained, has one idea, and passes the skim test on its own.

Writers often think in "sections" — 1500-word chunks with 3–4 ideas layered together. That thinking kills this format. Break the instinct: **one idea, one screen**. If you're making two points, split the screen.

### The rules

1. **One idea per screen.** Non-negotiable. If you're tempted to add a second idea because "they're related," that's exactly when you should split. Relatedness is what makes two screens flow — not what makes them merge.

2. **TL;DR at the top of every screen.** One sentence. Larger type. Accent color or pull-quote styling. The TL;DR is the point — the rest of the screen is evidence, illustration, and nuance.

3. **Bold the load-bearing words.** In any paragraph longer than two sentences, bold the words that carry the argument. Not decorative emphasis — *structural* emphasis. Someone reading only the bolded fragments should be able to reconstruct the point.

4. **2–3 sentences per paragraph, hard cap.** If a paragraph is longer, split it. If splitting makes it awkward, rewrite.

5. **Short sentences. If you can split, split.** Comma-spliced sentences with three clauses read like a mumble to a skimmer. Periods land. Commas drift.

6. **"Miss this and you're lost" flags on load-bearing ideas.** Explicit visual marker. A flag icon, an accent border, a distinct callout labeled *this one matters*. Not subtle. Subtlety is the enemy.

7. **Margin callouts for any dense passage.** If a screen must include a long quote or a complex mechanism, a one-line callout in the margin re-states the point. The reader who bounces off the dense prose still gets the point.

8. **Scroll-triggered emphasis.** Key sentences animate into view when they hit the viewport. Motion catches a drifting eye in a way static type cannot.

9. **Three formats per load-bearing idea.** Prose, visual, interaction. Miss one, catch it in another. This is the structural reason interactive elements are mandatory.

10. **Three-bullet recap at module end.** If the learner only remembers three things from this module, these are them. Place before the transition, not buried at the bottom.

### Worked example — a screen before and after

**Before (fails the skim test):**

> This section explores the role of leverage in the 2008 financial crisis. Leverage refers to the practice of borrowing money to amplify investment returns, and investment banks had become increasingly leveraged throughout the 2000s, with some firms operating at leverage ratios of 30-to-1 or higher. This meant that a small decline in asset prices could render a firm insolvent, because the value of the firm's assets had fallen below the value of its debts. When housing prices began to decline in 2007, firms that were heavily leveraged — especially those exposed to mortgage-backed securities — found themselves unable to meet margin calls, which triggered forced selling, which drove prices down further. This dynamic, sometimes called a "leverage spiral," was one of the proximate causes of the crisis.

A skimmer reading only the first two lines gets "leverage is borrowing." They miss the spiral. They miss the why. Screen fails.

**After (passes the skim test):**

> ### Why a small price drop could kill a big bank
>
> **TL;DR — at 30-to-1 leverage, a 3% asset price drop wipes you out. Below that, you owe more than you own.**
>
> Lehman borrowed **$30 for every $1 of its own money**. That's "30-to-1 leverage."
>
> When housing prices fell 3%, Lehman's assets fell below what it owed. **It was insolvent on paper before anyone panicked.**
>
> Then the panic came. Forced selling drove prices down more. **The leverage spiral.**
>
> *[margin callout: Leverage multiplies gains AND losses. A trader at 30-to-1 is a trader with no margin for error.]*

One idea (the spiral). Bolded fragments reconstruct the argument. TL;DR carries the punch line. Margin callout for the one technical concept. The skimmer gets the whole thing in six seconds.

### What to cut, specifically

- **Transitional throat-clearing.** "In this section…", "As we saw earlier…", "Building on the previous module…". The reader is still here. They don't need a map.
- **Framing sentences that don't contain the frame.** "This is an important point." "There's a lot going on here." Empty pointers.
- **Hedges that don't add precision.** "Sort of." "Kind of." "Roughly speaking." Delete. If you actually mean "approximately" because precision matters, say "approximately 30-to-1" and move on.
- **Restating the obvious.** "As we just saw, leverage was 30-to-1." They just saw it. Don't re-narrate.
- **Adverb padding.** "Interestingly," "Notably," "Importantly." If it's interesting, the content will convey that. If you have to label it interesting, it isn't.

### The "delete without loss" test

Read each sentence and ask: if I delete this, does the argument still work? If yes, delete. Run the test on every sentence of every screen. This one rule will halve your word count and double your skim-survival rate.

### Visual weighting — typography encodes priority

Uniform prose is the enemy. A screen where all type is the same weight tells the reader nothing about what matters. The eye needs hierarchy to land.

Three weights, minimum, on every screen:

- **Dominant**: TL;DR, headline. Largest, most visually distinct.
- **Load-bearing**: Bolded fragments inside paragraphs. Unmistakable — don't use a half-bold; use the real thing.
- **Supporting**: Regular body prose. Reads as "context" at a glance.

Optional fourth:

- **Whisper**: Tooltips, source attributions, margin glosses. Smaller, muted. Present but not competing.

---

## 2. Metaphor Guidelines

Every module needs ONE metaphor that grounds the abstract dynamic in something tangible. A metaphor is not decoration — it's the cognitive scaffolding that lets the learner hold the concept. Without a metaphor, a learner who understands the idea today forgets it next week. With one, they can still retrieve it a year later by remembering the image.

### The rules

1. **One metaphor per module.** Not zero, not two.
2. **Never reuse across modules.** A different module is a different concept. A different concept demands a different metaphor.
3. **Never default to clichés.** The banned list: **restaurant, factory, chess, orchestra, team, family, war, game of telephone, house of cards.** These are so overused the reader's brain pattern-matches them to "generic metaphor" and the cognitive work doesn't happen.
4. **The metaphor must feel specific to this concept.** If the same metaphor could describe five other things, it's too generic. The best metaphors make the reader stop and say, "oh — *that's* the shape of this."
5. **The metaphor must do teaching work.** It must reveal a structural feature of the concept the reader might otherwise miss. If the metaphor is purely ornamental ("the market was like a stormy sea"), cut it.

### What makes a good metaphor

A good metaphor shares **structural features** with the concept, not just surface vibes. The test: can you map the pieces? If "A is like B," can you point to what element of A corresponds to what element of B? If not, it's a vibe-metaphor and won't teach.

**Good metaphor: "A banking crisis is like a crowded theater with one exit."**

- *Crowded theater* = lots of depositors, all with claims on the same pool.
- *One exit* = the bank can only liquidate assets at a limited rate.
- *Fire* = bad news that triggers withdrawals.
- *Stampede* = the bank run. Everyone's individually rational — get out first — but collectively they destroy the thing they're fleeing.
- *The theater would have been fine if nobody panicked* = the bank was solvent in the absence of the run.

Every piece maps. The metaphor teaches the structural dynamic: a bank run is a coordination failure, not a solvency failure. The reader leaves with a model they can apply.

**Good metaphor: "A patent thicket is like a garden where every flower is claimed by a different owner."**

- *Flowers* = individual inventions.
- *Garden* = the product you want to ship.
- *Different owners* = patent holders.
- *You need permission from all of them* = licensing every patent to ship the product.
- *Any one can block you* = holdout problem.
- *Nobody planted a coordinated garden — it emerged* = the thicket is not designed; it's accreted.

This metaphor teaches that patent thickets aren't intentional; they're emergent coordination traps.

**Good metaphor: "The regulator's information problem is like trying to referee a soccer match while only seeing the scoreboard."**

- *Scoreboard* = outcome data (prices, violations, market share).
- *The game* = real-time firm behavior the regulator can't see.
- *Referee* = regulator with authority to act.
- *Can only act after goals are scored* = can only regulate ex post.
- *Fouls that don't score are invisible* = harmful conduct that doesn't register in outcomes.

### What makes a bad metaphor

1. **It's a cliché.** "The market is a chessboard." The reader hears this and hears nothing.
2. **It's vague.** "The economy is like a body." Mapping what? Blood? Organs? What does this teach?
3. **It's one-to-one with no structural insight.** "The CEO is like the quarterback." Teaches nothing — just renames the role.
4. **Pieces don't map.** "It's like a team." What team? What position? What game? What's the score? Nothing anchors.
5. **It misleads.** "The financial system is like a Jenga tower." Implies random collapse. A Jenga tower falls from perturbation, not from structural rot. The metaphor obscures the actual dynamic.
6. **It's more complex than the concept.** Don't explain a simple idea by comparing it to quantum entanglement.

### The 3-step process for picking a metaphor

**Step 1 — Name the dynamic in 4–6 words.** What exactly does the reader need to understand? Not "the 2008 crisis" (too broad) but "how panic turns solvency into insolvency" (specific, teachable).

**Step 2 — Brainstorm 5–8 candidate images** from domains the reader already knows (everyday physical situations, biology, weather, traffic, childhood games, cooking, construction, nature). Don't filter yet. Cast wide.

**Step 3 — Stress-test the top 2 candidates.** For each, try to map four or five structural elements of the concept to four or five elements of the metaphor. If the mapping is clean, you have a metaphor. If you're forcing it, discard. If both candidates work, pick the one that's more *surprising* — the reader who's a little startled by the comparison will pay more attention.

**Shortcut:** if your first instinct was restaurant/factory/chess/team, skip it automatically. Your second or third instinct is usually the real one.

### More good examples

- **Adverse selection in insurance** → *"It's like running a gym where only the people who already go to the gym buy memberships."* (Teaches: the people who self-select into your pool are systematically different from the general population.)

- **Regulatory capture** → *"It's like the foxes being asked to draft the rules for the henhouse, because the farmers all have day jobs and the foxes show up to the meeting."* (Teaches: capture isn't corruption; it's attention asymmetry.)

- **Network effects** → *"A phone is useless. Two phones are a novelty. A thousand phones are infrastructure."* (Teaches: value scales non-linearly with adoption, and the first users pay a cost that later users don't.)

- **Path dependence** → *"Your keyboard has QWERTY because a 19th-century typewriter had mechanical levers that jammed. The jamming problem is gone. The keyboard isn't."* (Teaches: current state can be locked in by forces that no longer exist.)

- **Moral hazard** → *"A rental car gets driven harder than a car you own. Not because renters are worse drivers — because they won't pay the cost of the wear."* (Teaches: shifting risk changes behavior, even for honest actors.)

### More bad examples — and why they fail

- "The Fed is like the captain of a ship." (Vague. Captain of what ship, steering through what, using what instruments? Zero teaching.)
- "The merger was a marriage." (Overused to the point of invisibility. And marriage-metaphors usually hide the actual dynamic — incentive alignment, info asymmetry — behind sentiment.)
- "The startup is like David fighting Goliath." (Tells the reader who to root for; teaches nothing about competitive dynamics.)
- "The pandemic response was like an orchestra missing its conductor." (Banned cliché. Also misleading — pandemic response wasn't about a missing leader, it was about federated decision-making under uncertainty.)

---

## 3. Quiz Design

Quizzes are not trivia. A quiz is a **pedagogical tool** — it forces the reader to apply the concept before moving on, and the options reveal common misreadings. A well-designed quiz catches exactly the misunderstandings the module is trying to prevent.

### Prefer scenario-based over recall

**Recall quiz (weak):**
> What was Lehman Brothers' leverage ratio in 2007?
> (a) 10-to-1 (b) 20-to-1 (c) 30-to-1 (d) 40-to-1

This tests whether the reader remembered a number. It doesn't test whether they understand the concept. A reader who got this right can still be completely lost about what leverage *does*.

**Scenario quiz (strong):**
> A hedge fund is leveraged 20-to-1. Its portfolio falls 6% in a day. What happens next, most likely?
> (a) The fund loses 6% of its capital.
> (b) The fund receives margin calls it can't meet and is forced to liquidate.
> (c) The fund's investors lose 6% but the fund continues operating normally.
> (d) The fund gains 6% because leverage amplifies gains in both directions.

Now we're testing whether the reader understands the *mechanism*. Each wrong answer reveals a specific misreading:

- (a) — didn't grasp that leverage multiplies losses.
- (c) — confused the fund's investors with the fund itself.
- (d) — grasped "leverage amplifies" but not "which direction."
- (b) — correct, and understands the cascade.

### The scenario-quiz format

1. **Situation.** Specific, concrete, not hypothetical-in-the-abstract. Name a thing, give it numbers.
2. **Question.** "What would X likely do?" or "What happens next?" or "Which of these is most consistent with the framework we just covered?"
3. **Options — each a plausible-looking wrong answer that reveals a distinct misreading**, plus one correct.
4. **Feedback on selection.** Each wrong answer gets a one-sentence explanation of what the reader got wrong. The correct answer gets a one-sentence confirmation of the mechanism.

Quizzes without per-option feedback are half-useful. The learning happens in the "oh, I see why I was wrong" moment.

### Worked example — a full scenario quiz

**Module context: adverse selection in insurance.**

**Question:** An insurance company offers flood insurance at a flat $500/year premium, available to anyone. After one year, the company is losing money. What's the most likely explanation?

(a) The company under-priced the risk across the board; $500 is just too low for average flood risk.
(b) Too many high-risk homeowners bought the policy; low-risk ones didn't see the value at $500.
(c) A major flood occurred and unusual losses bled the pool.
(d) Administrative costs exceeded the premium income.

**Feedback:**
- (a) *Plausible, but unlikely. Actuaries set prices based on average risk. The problem is usually not that the price is wrong for the average customer — it's that the customer pool isn't average.*
- (b) **Correct.** *This is adverse selection. High-risk buyers find $500 a bargain; low-risk buyers pass. The pool ends up riskier than the price assumed. The price becomes wrong because of who it attracts.*
- (c) *A bad year can happen, but sustained losses after one year suggest a structural problem, not a one-off event.*
- (d) *Admin costs are real but rarely the dominant factor in a failing insurance line; the pool's composition is.*

Notice what each wrong answer does: (a) tests whether the reader can distinguish mispricing from selection; (c) tests whether they confuse structural dynamics with idiosyncratic events; (d) is a decoy that rewards careful reading. (b) wins only if you've understood the mechanism.

### Rules for writing options

1. **Every wrong answer should be plausible.** If one option is obviously silly, strike it and rewrite. The quiz's value is in the near-misses.
2. **Each wrong answer should correspond to a specific misreading.** If you can't name what misunderstanding an option represents, cut it.
3. **Don't make the correct answer the longest option.** Test-taking heuristics will let the reader skip the thinking.
4. **Avoid "all of the above" / "none of the above."** These reward pattern-matching, not understanding.
5. **Three or four options, not five.** Too many options fatigue the reader; too few don't differentiate misreadings.

### When to use a quiz

- After a concept is introduced, to check understanding.
- Before a concept is extended, to anchor it.
- At a module transition, to consolidate.
- Never as a final-exam gauntlet — this isn't a test, it's a teaching tool.

One per module, minimum. Two if the module is concept-dense.

### Attention checkpoints vs. scenario quizzes

A **scenario quiz** tests understanding. An **attention checkpoint** is a micro-interaction to pull a drifting reader back. Both are valuable; they're different tools.

Examples of attention checkpoints (lighter):
- "Tap the actor who gained most from this."
- "Drag the three events into the order they happened."
- "Which of these is the *stated* reason — and which is the *real* reason?"

Every 2–3 screens. Not scored. The goal is engagement, not assessment.

---

## 4. Tooltip Rules

Tooltips are the course's defense against jargon. Every domain term gets one, every first use per module. The reader never has to guess what a word means.

### The rules

1. **Every domain term, first use per module.** Module boundaries reset. If "moral hazard" appears in Module 2 and again in Module 5, it gets a tooltip both times. The reader may have come back after a break; don't make them scroll.

2. **1–2 sentences. Plain English.** A tooltip is not a textbook entry. If you can't define the term in 25 words, the tooltip isn't doing its job — the reader needs the short version, and if they want more, the paragraph around the term can elaborate.

3. **Include a metaphor or concrete example when it helps.** Abstract definitions slide off. "The value that could have been generated by the next-best use of the resource" is a textbook definition of opportunity cost — it doesn't stick. "If you spend an hour on this, you can't spend it on anything else — the opportunity cost is the best thing you gave up" sticks.

4. **Don't mark the same term twice in one screen.** One tooltip per term per screen. If "leverage" shows up three times on one screen, only the first instance is tooltipped.

5. **Mark aggressively — err on the side of over-tooltipping.** The cost of a tooltip on a term the reader already knows is zero (they don't hover). The cost of missing a tooltip on a term they don't know is a reader who's suddenly lost. Asymmetric — lean into tooltips.

6. **Tooltip "obvious" technical words.** "Leverage," "margin," "liquidity," "insolvent," "spread," "portfolio," "hedge," "equity" — every one of these sounds plain but has a technical meaning the lay reader will get wrong. Tooltip them.

### Good tooltips

- **Leverage** → *Borrowing money to make a bigger bet than your own capital allows. A firm with $1M that borrows $9M more has 10-to-1 leverage: a 10% gain doubles your money; a 10% loss wipes you out.*
- **Moral hazard** → *When one party can take risks because another party bears the cost. Like driving a rental car harder than one you own — the cost of wear isn't yours.*
- **Regulatory capture** → *When the agency regulating an industry starts serving the industry's interests instead of the public's. Often not corruption — just the result of the industry showing up to every meeting and the public showing up to none.*
- **Path dependence** → *When today's options are constrained by yesterday's choices, even when yesterday's reasons no longer apply. Your QWERTY keyboard is a classic case.*
- **Principal-agent problem** → *The tension that arises when one person (the agent) acts on behalf of another (the principal) but has different incentives. Your real estate agent wants to close a deal; you want the highest price. Not always aligned.*

### Bad tooltips

- **Leverage** → *The use of financial instruments or borrowed capital to increase an investment's potential return.* (Textbook. No concrete image. Reader still doesn't know.)
- **Moral hazard** → *A situation in which one party has an incentive to take on risk.* (True but abstract. Missing the "because someone else bears the cost" piece that makes it teachable.)
- **Regulatory capture** → *When regulators are influenced by the industries they regulate.* (Vague. "Influenced" could mean anything from a lunch to outright bribery. The mechanism is lost.)

### Where tooltips go in prose

Don't interrupt the flow. The reader is skimming; a parenthetical mid-sentence breaks that. Instead, mark the term (underline dotted, accent color) and put the definition in a hover/tap-to-expand tooltip. The visual marker is the signal; the definition is the reward.

Good: "Lehman was running at 30-to-1 **leverage** — the highest in its history."
Bad: "Lehman was running at 30-to-1 leverage (meaning it had borrowed money to amplify its investment positions, with total assets roughly 30 times its own capital), the highest in its history."

### Tooltip coverage check

Before shipping a module, scan it specifically for technical words. Don't read for sense — read word by word, looking for terms that feel native to the domain but opaque to a lay reader. "Transmission mechanism." "Comorbidity." "Marginal cost." "Coupon rate." "Class action." "Writ of certiorari." All of these sound plain in context. All of them need tooltips.

If you find a term without a tooltip, add one. Don't rationalize that "it's clear from context" — that's the jargon-creep failure mode (see gotchas.md).

---

## 5. Quote-to-Plain-English Translation

This is one of the most load-bearing interactions in the course. A single dense quote from the paper, translated into plain English, then *decoded* — the hidden dynamic surfaced. Done well, this is the move that transforms a reader from "I read the paper" to "I understand the paper."

Every module needs at least one.

### The three-part structure

Every quote-translation block has exactly three parts:

**(a) The original sentence** from the paper. Formatted as a block quote, serif, italic, with the source attribution. The reader sees this is real source material.

**(b) A plain-English literal rewrite.** What does this sentence say, stripped of jargon, hedge, and compression? The same claim, in language a middle schooler could understand. *This is not what they meant — this is what they said.*

**(c) "What they actually mean" — the hidden dynamic.** The real force the sentence is describing, or the assumption it's smuggling in, or the event it's pointing at without naming. This is the interpretive layer — the thing the author *didn't* say but is the reason the sentence is in the paper.

Three parts. Not two. The two-part version (original → rewrite) is just a dictionary exercise. The third part is where the teaching happens.

### Worked example #1

**Original:**
> *"Liquidity stresses in short-term funding markets during the late summer of 2008 forced Lehman to undertake increasingly aggressive asset-liability management, ultimately culminating in the bank's September filing."* — [paper, p. 47]

**Plain-English rewrite:**
> Lehman couldn't find anyone willing to lend it money overnight anymore. To stay alive, it had to sell off its best assets quickly — which only made lenders more nervous. By September, nobody would lend to it at all, so it filed for bankruptcy.

**What they actually mean:**
> Lehman had been financing long-term bets with overnight loans. When lenders stopped rolling those loans over, the mismatch became fatal. The bank didn't fail because its assets were worthless — it failed because its funding structure required trust that had evaporated. *This was a liquidity crisis, not an insolvency crisis — and the author is quietly telling you that with "liquidity stresses" rather than "Lehman was broke."* The word choice is a judgment about cause.

The reader now knows not just what the sentence says, but *what the author is arguing by writing it that way*. That's comprehension.

### Worked example #2

**Original:**
> *"The merger produced significant operational synergies, though integration costs were higher than initially anticipated."* — [case study, p. 12]

**Plain-English rewrite:**
> After the merger, the combined company did save money by combining operations. But merging the two companies was a lot more expensive than they thought it would be.

**What they actually mean:**
> "Integration costs higher than anticipated" is corporate-speak for "we spent way more than we said we would, and the savings we projected didn't show up on time." When a case uses "though" to bridge synergies and costs, it's quietly acknowledging that the merger rationale — the story told to the board — was at minimum over-sold. *The sentence is a retrospective admission dressed as a progress report.*

### Worked example #3 — a short quote

**Original:**
> *"The CDC issued updated guidance in light of evolving scientific understanding."* — [report, p. 34]

**Plain-English rewrite:**
> The CDC changed what it was telling people.

**What they actually mean:**
> "Evolving scientific understanding" frames a reversal as a natural part of inquiry. It isn't always. Sometimes the underlying science hadn't changed — what changed was political pressure, or a loud constituency, or a new administrator. *Watch this phrase closely: it's often deployed to smooth over a reversal that had non-scientific causes.*

### Failure mode: translation without decoding

The most common way this block fails is when the writer does (a) and (b) but not (c). They restate the quote in plain English and stop. This produces a translation exercise, not a teaching moment.

**Failure example:**

**Original:**
> *"The bank's capital adequacy ratio fell below regulatory thresholds, necessitating emergency capital injections."*

**Plain-English rewrite (good):**
> The bank didn't have enough of its own money compared to what it owed. Regulators required it to find more money fast.

**"What they actually mean" (missing or weak):**
> This describes the bank's financial situation becoming precarious. — This is useless. It says nothing that the rewrite didn't already say.

**What the third part should have been:**
> "Capital adequacy ratio fell below regulatory thresholds" doesn't happen overnight. It's the end of a months-long slide that regulators saw coming. "Necessitating emergency capital injections" means the regulators decided, between Friday and Monday, to prop up a bank rather than let it fail. The quote treats the intervention as automatic — "necessitating" — but it was a choice. The paper is quietly endorsing that choice by describing it as inevitable.

Rule: **if the third part doesn't reveal anything the second part didn't**, you haven't finished translating. Go back and ask: *why did the author write this sentence this way? What's it doing in the argument?*

### Picking quotes to translate

Not every quote is worth translating. Pick quotes that:

1. **Use domain-specific language** that hides a concrete event. ("Reflexive hedging activity" = panic selling.)
2. **Use passive voice** to obscure agency. ("Mistakes were made" = named people made specific mistakes.)
3. **Pack multiple claims** into a single sentence, where one claim is doing real work and the others are hedges.
4. **Describe a judgment call as an inevitability.** ("The board had no choice but to…" — they always had a choice.)
5. **Are load-bearing for the paper's thesis.** If the paper's argument depends on this sentence, translate it.

Skip quotes that are purely descriptive and clear. The translation block is expensive screen real estate — spend it where the payoff is highest.

---

## 6. The Skimmer-Safe Rule

Every screen must be comprehensible to someone reading only:
- The headline,
- The TL;DR,
- The bolded words in the body,
- And the visual.

If that person gets 80% of the point, the screen passes. If they'd be lost, it fails.

This is the most important rule in the entire skill. It overrides other design instincts. When a writer has to choose between elegance and skim-safety, choose skim-safety.

### How to test

1. **Zoom out or scroll fast.** Look at the screen for 3 seconds.
2. **Read only the dominant type** — headline, TL;DR, any pull-quotes or margin callouts.
3. **Scan the bolded words** in the paragraphs, without reading the non-bolded text.
4. **Look at the visual.** What does it show?
5. **Can you state the main point** of this screen in one sentence?

If yes: pass. If no: the screen is failing the rule, and you need to either re-bold, re-headline, rewrite the TL;DR, or push some content from the prose up into visible weight.

### Common failure modes

- **Buried punch line.** The point is in the third paragraph. The skimmer leaves before they reach it. Fix: lift the point into the TL;DR.
- **Bold is decorative, not structural.** The bolded words are adjectives or emphatic phrases, not the load-bearing terms. Fix: re-bold the nouns and verbs that carry the claim.
- **Visual is generic.** A stock-photo abstraction of "finance" or "medicine" that doesn't teach anything. Fix: make the visual do work — show the mechanism, not the mood.
- **Headline is a label, not a claim.** "The Lehman Collapse" tells the reader what the screen is about. "Why a 3% price drop killed a 30-to-1 bank" tells them the point. Headlines should be claims.
- **TL;DR is a promise, not a payoff.** "In this section, we'll examine the mechanics of leverage." That's a promise. The reader doesn't care. Rewrite as the actual answer: "At 30-to-1 leverage, a 3% loss is a total loss."

### Headlines as claims, not labels

A screen's headline is its most expensive type. Don't spend it on a label.

- Bad: "The Situation" / Good: "Why a profitable company would take on this much risk"
- Bad: "Interactive Diagram" / Good: "Drag the slider: watch the whole system flip at 12% delinquency"
- Bad: "Key Actors" / Good: "Four people held the real decision power — none of them were the CEO"
- Bad: "Conclusion" / Good: "The pattern that shows up every time a regulator waits too long"

---

## 7. Writing Voice

The course has a voice. It is not neutral textbook prose. It has a point of view, a rhythm, a tolerance for opinion. Get this right and the reader stays. Get it wrong and you produce something that reads like a corporate training module.

### Questions beat declarations at screen openings

**The rule:** every screen that can start with a question, should.

Questions pull the reader in. Their brain tries to answer. They've leaned forward before they've read the next sentence.

Declarations push the reader away — especially generic, throat-clearing declarations that don't carry content.

- Bad: "This section explores the role of leverage in the 2008 crisis."
- Good: "Why would a profitable bank take on 30-to-1 leverage?"

- Bad: "We will now examine the decision to approve the merger."
- Good: "What was the regulator actually optimizing for when they approved this?"

- Bad: "The following paragraphs discuss the causal chain."
- Good: "How does a housing-price drop of 3% take down a century-old investment bank?"

- Bad: "This module covers the aftermath of the decision."
- Good: "Who lost, who gained, and who walked away clean?"

Not every screen has to start with a question — but every screen that starts with a throat-clearing declaration is a screen failing its opening.

### Concrete beats abstract. Always.

- Bad: "Unilateral capital allocation decisions were made."
- Good: "The CEO approved $40M without a board vote."

- Bad: "The stakeholders exhibited risk-averse behavior."
- Good: "Everyone at the table wanted someone else to sign."

- Bad: "The regulatory response was delayed due to coordination challenges."
- Good: "The three agencies each thought another one would act first. Nobody did."

- Bad: "Public health messaging evolved over time."
- Good: "In March the CDC said masks didn't help. In April they said masks were essential. Nothing changed about the virus."

Abstractions hide the content. Concrete language shows it. When in doubt, name names, cite numbers, describe actions in active voice.

### Short sentences

If you can split, split. Multiple short sentences read as pace. Long sentences with three clauses read as fog.

- Bad: "The firm, which had been struggling with margin compression and rising funding costs for the better part of eighteen months, finally decided, after a meeting of the executive committee, to pursue a more aggressive posture in its credit products division."
- Good: "The firm had been struggling for eighteen months. Margins were tight. Funding was expensive. At a late-night executive meeting, they decided to push harder into credit products."

### Active voice over passive

Passive voice hides agency. That's sometimes useful in bureaucratic writing. It's always bad here.

- Bad: "Mistakes were made."
- Good: "The CFO signed off on the transaction against the auditor's warning."

- Bad: "The warning signs were not acted upon."
- Good: "Three compliance officers filed memos. None of them got a response."

### Blacklisted filler phrases

Cut these on sight:

- "In this section, we will…"
- "It's worth noting that…"
- "As we saw previously…"
- "Interestingly,"
- "It should be clear that…"
- "Needless to say,"
- "At the end of the day,"
- "Let's dive in"
- "Building on the previous…"
- "Without further ado,"
- "Suffice it to say,"
- "One thing to keep in mind is…"
- "The takeaway here is…"
- "It's important to understand that…"
- "It goes without saying,"
- "In many ways,"
- "To put it simply,"
- "Generally speaking,"
- "Broadly,"
- "Roughly,"
- "Sort of,"
- "Kind of,"

When any of these appears in a draft, delete the phrase and read the sentence. It will always be better. Then decide whether anything was lost — usually nothing was, because these phrases were transitional throat-clearing, not content.

### Opinion is allowed. Soft opinion is not.

The course can argue. It can take a position. That's different from hedging.

- Bad: "Arguably, some might say that the CEO's decision was perhaps suboptimal in certain respects."
- Good: "The CEO made the wrong call. Here's why."

- Bad: "There are various perspectives on whether the regulator acted appropriately."
- Good: "The regulator acted too late. Two of the three warning signs had been visible for a year."

Hedging is not rigor. Rigor is backing up an opinion with evidence. Hedging is refusing to have one. When you have evidence, state the claim plainly.

### Contractions are fine

Formal prose without contractions reads as stiff. "It is" and "do not" slow the sentence. "It's" and "don't" move. Use contractions freely.

### Direct address is fine

"You" is allowed. "You" pulls the reader in. "The reader" pushes them away.

- Bad: "The reader should consider the implications of this decision."
- Good: "Think about what this decision actually cost."

### When to break these rules

Only one situation: quoting source material. When the course shows a paper's own sentence (as in quote-to-plain-English translations), it quotes faithfully. The course doesn't rewrite the paper — it *surrounds* the paper's language with commentary in the course's voice.

---

## 8. Putting It All Together

A screen that passes every rule in this document:

- Has a TL;DR at the top, visually dominant, stating the point.
- Has a headline that's a claim, not a label.
- Opens with a question or a concrete scene, not a framing declaration.
- Has 2–3 sentence paragraphs with load-bearing words bolded.
- Contains one idea.
- Uses active voice. Short sentences. Concrete language.
- Has one metaphor per module (not per screen) that does teaching work.
- Tooltips every domain term on first use per module.
- Includes one quote-to-plain-English block per module with all three parts.
- Contains one scenario-based quiz per module with plausible wrong answers that reveal distinct misreadings.
- Passes the skimmer-safe rule — a reader who only looks at headline + TL;DR + bolded words + visual gets 80% of the point.

When you finish a module, test it. Open it. Scroll through in 30 seconds, reading nothing. Did the argument survive? If not, the module isn't done — and no amount of careful prose will save it. Rewrite the visible-weight layer until a skimmer can follow.

That's the bar. Nothing below it ships.
