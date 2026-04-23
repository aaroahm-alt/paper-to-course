# Gotchas

Common failure modes when building paper-to-course courses, the signals that catch them, and the specific fixes. Read this during Phase 3 build and again at Phase 4 review.

Each gotcha has three parts:
1. **What it looks like** — concrete signals in the output.
2. **Why it happens** — the process failure that produces it.
3. **How to fix/prevent** — specific action, not general "try harder."

---

## 1. Pretty Nonsense

**What it looks like.** The HTML is beautiful. The typography is sharp. The stakeholder network animates cleanly. But when you read a screen aloud to a third party, they push back: "wait, the paper actually says that? Are you sure?" You check. You aren't sure. The claim was smoothed into place by the course's fluent voice, not by the source.

**Concrete signals:**
- You can't point to the specific sentence in the paper that supports a given screen's main claim.
- The précis (`ledgers/_precis.md`) is hedgy, long, or wasn't written.
- A module's ledger has an empty or perfunctory section 3 (open ambiguities).
- Screens contain specific numbers (dollar amounts, dates, percentages) that you can't trace back to a page reference.
- The module reads "well" but someone who's read the paper says "that's not quite what it says."

**Why it happens.** Execution was started before interpretation stabilized. The model pattern-matched to similar cases in training data and filled in the gaps in the source with confident-sounding inferences. The HTML skeleton rewards fluency, not accuracy — fluent output *looks* rigorous even when the underlying reading is half-cooked. This is the single most dangerous failure in this skill.

**How to fix/prevent.**
- **Return to Stage 1.** Rewrite the précis. If the précis won't come out clean — plain English, ≤300 words, every claim traceable to the ledger — interpretation hasn't stabilized. No amount of execution polish will rescue this.
- **Audit the paper-level ledger section 3.** If it's thin, spend an hour on it. What does the paper *not* say? Where did you fill in? Every filled-in gap belongs in section 3 with an inference basis in section 2.
- **Grep the HTML for load-bearing claims.** For each, trace to a source-grounded ledger entry with page reference. Any claim without a trace is either (a) an interpretation that needs inference-marking language in the prose, or (b) invented.
- **The prevention rule.** The staging discipline in SKILL.md exists for this. If you find yourself designing TL;DRs or picking accent colors before the précis is stable, stop. Go back.

---

## 2. Summary, Not Lens

**What it looks like.** The final module recaps the paper. It may do it elegantly. But when the reader tries to apply the insight elsewhere, they can't — because the module's takeaway was specific to the case. "The lesson is that Lehman took on too much leverage" is not a lens. "The lesson is that highly leveraged firms are fragile to small asset-price shocks, which shows up in insurance, shadow banking, hedge funds, and any balance-sheet-intensive business" is a lens.

**Concrete signals:**
- The final module's summary uses specific names (Lehman, the CEO, the 2008 crisis) rather than general categories (over-leveraged firms, principal-agent gaps).
- The "pattern" is stated as "X happened because Y" where both X and Y are case-specific.
- No mention of 2-3 other domains where the same dynamic appears.
- When you try to finish the sentence "this is an instance of ___," you can only put the case's own name.

**Why it happens.** The writer spent so long in the case that they stopped seeing the abstraction. Or they never extracted "the universal pattern" in Phase 1.5. Or they extracted it but then got swept back into the specifics during module-writing and forgot to zoom out.

**How to fix/prevent.**
- **Name the pattern explicitly.** It's almost always one of: principal-agent problem, information asymmetry, coordination failure, tragedy of the commons, path dependence, moral hazard, adverse selection, regulatory capture, incentive misalignment, network effects, positive feedback loop, tipping point dynamics, or a specific cousin of these. Pick the best fit. Name it in the module title.
- **Force 2-3 other-domain examples.** If the pattern is "principal-agent problem," where else does it show up? (Doctors and patients. CEOs and shareholders. Lawyers and clients. Real estate agents and sellers.) Put 2-3 of these in the closing module as pattern-match cards.
- **Test for transfer.** Ask: "If I understand this course, can I spot the same pattern in a news story tomorrow?" If no, the lens is still case-specific. Reframe.

---

## 3. Invented Motives

**What it looks like.** Screens say things like "The CEO wanted to protect his bonus" or "The regulator hesitated because they feared political blowback." These sound specific and plausible. But the paper doesn't actually say them — you inferred them because they fit the pattern, and the course presents them as fact.

**Concrete signals:**
- Motive-attributing sentences that use "wanted," "feared," "believed," "hoped," or "intended" without inference-marking.
- The ledger's section 2 (interpretive claims) is thin — you haven't separated source-grounded from inferred.
- The ambiguities section is empty or lists only trivial gaps.
- When asked "does the paper support this?", you start the sentence with "well, implicitly…" — that means section 2, not section 1.

**Why it happens.** Papers are narratives; narratives demand motivation; the model fills in motivations to complete the story. Pattern-matching is seductive. The ledger exists as the defense against this — and when the ledger is thin, the defense is missing.

**How to fix/prevent.**
- **Beef up section 3 of the ledger.** Every place the paper is silent about motives is a section-3 entry. "Paper does not say whether the CEO was motivated by the bonus. Our inference: likely, because compensation was 80% stock-linked [p. 14]." Now the motive claim is traceable.
- **Use inference-marking language in the prose.** Not "the CEO wanted to protect his bonus" — *"this looks like a case of bonus protection: 80% of the CEO's compensation was stock-linked, and the timing of his decisions aligns with quarterly earnings windows."* The reader now knows this is interpretation, not fact.
- **Audit motive attributions specifically.** Search each module for "wanted," "believed," "feared," "hoped," "intended." For each, check the ledger. Section 1 support: keep as stated. Section 2 support: add inference-marking language. No support: either find it or cut it.

---

## 4. Jargon Creep

**What it looks like.** You read the course and it feels clear. A lay reader reads it and hits a wall at the third paragraph because "aggregate demand" slipped through without a tooltip. The writer didn't notice because in context it felt obvious.

**Concrete signals:**
- Technical terms appear without the tooltipped formatting (underline dotted, accent color).
- The writer rationalized: "this term is clear from context."
- Domain-familiar words used in their technical sense: "leverage," "margin," "liquidity," "spread," "hedge," "equity," "position," "exposure" — all of these mean different things to a layperson than to a specialist.
- Acronyms defined once and then used throughout without re-definition in later modules.

**Why it happens.** The writer has been soaking in the paper for hours. Terms that felt opaque on page one feel native by page forty. The writer's calibration has drifted; they mistake their own fluency for the reader's.

**How to fix/prevent.**
- **Scan each module specifically for technical words.** Word by word, not sentence by sentence. Don't read for sense — read for vocabulary. "Aggregate." "Marginal." "Transmission." "Comorbidity." "Securitization." "Notional." "Coupon." All need tooltips on first use per module.
- **Lean toward over-tooltipping.** The cost of tooltipping a word the reader already knows is zero — they don't hover. The cost of missing one is a reader who's lost. Asymmetric cost.
- **Reset tooltips per module.** A reader may arrive at Module 5 fresh — they don't get to assume they read the earlier modules. Re-tooltip technical terms at first use per module.
- **Prevention rule.** At Phase 4 review, open each module and ask: "what's the most specialized word on this screen?" Tooltip it. Repeat until every specialized word is caught.

---

## 5. Decorative Interactivity

**What it looks like.** A stakeholder network with fifteen nodes where hovering a node shows a generic description. A timeline scrubber with eight events where each event is one sentence. A counterfactual slider where changing the variable doesn't change anything meaningful. The interaction looks impressive in the demo. It teaches nothing.

**Concrete signals:**
- You can't name the specific misunderstanding the interaction prevents.
- The interaction's teaching content is the same content as the surrounding prose, just in a different format.
- Hovering or clicking reveals generic descriptions, not insight.
- Multiple interactions on the same screen with no clear differentiation of what each teaches.
- You added the interaction because "it looked cool."

**Why it happens.** Interactive elements are visibly impressive, so there's a strong pull to pack them in. But unless each one is doing specific cognitive work, they're decoration — and decoration fails the "no interaction is decorative only" release criterion.

**How to fix/prevent.**
- **For every interactive element, write down the misunderstanding it prevents.** One sentence. "This stakeholder network shows that the shareholders had no direct line to the audit committee — a reader who assumed they did would mis-explain the failure of oversight." "This counterfactual slider demonstrates that at 15-to-1 leverage the same price drop would have been survivable — teaching that the leverage ratio, not the price drop, was the proximate cause."
- **If you can't name the misunderstanding, cut the interaction.** No exceptions. "It makes the module more engaging" is not a teaching job.
- **Minimize count; maximize weight.** One interaction that does heavy teaching work beats three that are decorative. A module with two meaningful interactions is better than one with five shallow ones.

---

## 6. Propaganda in Prettier Clothes

**What it looks like.** The course teaches the paper. But it teaches *only* the paper — the author's framing, the author's causal story, the author's implicit value judgments — as if those were the final word. A reader who only sees the course walks away with one view, fluently presented, confidently stated.

**Concrete signals:**
- No counter-reading appears anywhere in the course.
- The paper-level ledger's section 4 (best counter-reading) exists but isn't reflected in any module.
- The course's "final module / pattern" repeats the paper's own framing of what the case means.
- Interpretation is presented without inference-marking (see gotcha #3), so the reader can't tell "the paper says" from "we infer."
- A skeptic reading the course would have no way in.

**Why it happens.** The writer spent hours absorbing the paper. By the time they built the course, they'd internalized its framing — not as one reading among several, but as "what the paper is about." The counter-reading from the paper-level ledger was treated as a box to check in Stage 1 and then forgotten.

**How to fix/prevent.**
- **The counter-reading must appear visibly in at least one module.** A callout, a dedicated screen, a "here's how a skeptic reads this" sidebar. Labeled explicitly as the alternative view. This is mandatory — check the release criteria.
- **Use inference-marking language throughout.** "This looks like…," "the likely explanation is…," "reading between the lines…" — these signals let the reader distinguish source from interpretation. Without them, interpretation masquerades as fact.
- **Test the course against a skeptic.** Imagine a reader who disagrees with the paper's thesis. Does the course give them any handholds? Any moment where the alternative view is represented? If no, the course is propaganda.
- **The faithfulness move.** A learner who understands the paper *and* can argue with it is what you're aiming for. If the course produces only the first, you've failed on faithfulness — the underlying value the ledger is protecting.

---

## 7. Metaphor Reuse / Cliché

**What it looks like.** Module 2 uses a restaurant metaphor. Module 4 also uses a restaurant metaphor, or a kitchen metaphor — close enough that it blurs. Or every module defaults to "it's like a team" / "it's like a game of chess" / "it's like an orchestra." The reader's brain stops landing the metaphors because they're all generic.

**Concrete signals:**
- Two modules use variants of the same metaphor family.
- A metaphor from the banned list appears: restaurant, factory, chess, orchestra, team, family, war, game of telephone, house of cards.
- A metaphor is purely ornamental ("the market is a stormy sea") — it doesn't map structurally to the concept.
- A metaphor appears as decoration in one screen but isn't carried through the module's teaching.
- You can't name the structural features of the concept that the metaphor encodes.

**Why it happens.** Picking a good metaphor is hard. Defaulting to a cliché is easy. Without deliberate brainstorming (content-philosophy.md §2 Step 2), the first metaphor the writer thinks of — which is usually the most overused — wins by default.

**How to fix/prevent.**
- **Ban list.** Restaurant, factory, chess, orchestra, team, family, war, game of telephone, house of cards. If you catch yourself writing any of these, skip.
- **Cross-module check.** Before finalizing, list the metaphor used in each module. Any repeats or close cousins? Rewrite one.
- **The 3-step process.** Name the dynamic in 4-6 words. Brainstorm 5-8 candidates from varied domains. Stress-test the top 2 by mapping pieces. See content-philosophy.md §2.
- **Specificity test.** Can the metaphor describe five other concepts? Too generic. The best metaphors are unique to one idea.

---

## 8. Timeline Without Causation

**What it looks like.** "In 2006, subprime lending peaked. In 2007, home prices began falling. In March 2008, Bear Stearns collapsed. In September 2008, Lehman filed for bankruptcy." Events in order. No arrows of causation. The reader gets a chronology, not a mechanism.

**Concrete signals:**
- Causal chain screens use "and then" or simply list events.
- Arrows between events are unlabeled or labeled with vague phrases like "led to" or "resulted in."
- The reader can't answer "why did X cause Y" from the course — only "when did X and Y happen."
- The paper has an implicit causal chain that the course presents as a timeline.

**Why it happens.** Papers often narrate events in sequence and skip the causal link because the author treats it as obvious. The writer copies the narrative structure without restoring the missing "because." This is the "implicit causality" failure mode the course exists to fix — and it's easy to repeat if the writer isn't careful.

**How to fix/prevent.**
- **Every arrow gets a labeled mechanism.** Not "led to" or "resulted in" — the actual causal link. "Subprime lending peaked → home prices fell, because the marginal buyer stopped qualifying, which removed demand support." "Home prices fell → Bear Stearns' MBS portfolio marked down, because its assets were directly indexed to home values." "Bear's markdown → funding pulled, because lenders saw the mark and lost confidence."
- **The "because" test.** For every transition in the causal chain, write the sentence "X caused Y because Z." If you can't fill in Z, the chain is a timeline.
- **Step-by-step arrows, one at a time.** Use the causal-chain animation (one node at a time on scroll) rather than a static full timeline. This forces the writer to articulate each transition.

---

## 9. Overcompression

**What it looks like.** You tried to fit seven modules of content into three. Each module runs long. Screens have multiple ideas. TL;DRs describe broad themes rather than specific points. The reader bounces off module 2 because it's a wall.

**Concrete signals:**
- A single module has more than 6-7 screens.
- Screens have two or more TL;DRs' worth of ideas.
- Module teaching jobs overlap because there's too much crammed into each.
- Writer says "I want to keep it concise" — and concise means "few modules," not "few words per screen."
- 30-second skim test fails — the module's argument doesn't survive.

**Why it happens.** "Fewer modules = tighter course" is intuitive but wrong for this format. This course is designed for a distracted learner; more short screens outperform fewer dense ones. The compression instinct is adaptive for 20-minute lectures and catastrophic for 30-second skims.

**How to fix/prevent.**
- **Scale module count to source complexity.** A 10-page op-ed: 4 modules. A 40-page case study: 5-6 modules. A 100-page academic paper: 6-7 modules. Fewer modules for simple sources, more for complex ones. The rule is *not* "always aim for 4."
- **One idea per screen, always.** If a screen is making two points, split. Two screens is cheaper than one crowded screen.
- **If a module has >6 screens, split it.** The module is trying to do two teaching jobs. Separate them.
- **If a module has <4 screens, merge or cut.** It's too thin to justify a module boundary.

---

## 10. Single-Quote-in-Data-Steps JSON Bug

**What it looks like.** You used `data-steps='[{"label":"the user's..."}]'`. The apostrophe in `user's` terminates the HTML attribute early. The remaining JSON becomes malformed. `JSON.parse` fails silently. The causal chain animation doesn't run — or worse, runs partially with stale data.

**Concrete signals:**
- An interactive element that's supposed to animate doesn't.
- Browser console shows "Unexpected end of JSON input" or similar parse errors.
- The HTML source looks truncated mid-attribute when you view it.
- Apostrophes or single quotes in any step label, title, or description.

**Why it happens.** The `data-steps` attribute is JSON-encoded and HTML-attribute-delimited. Using single quotes for the outer attribute and having any single quote inside the JSON string breaks the encoding. Writers naturally produce English prose with apostrophes — "the user's," "he's," "it's" — and don't think about the HTML-encoding consequence.

**How to fix/prevent.**
- **Option A — encode inner apostrophes.** Use `&apos;` for every apostrophe inside the JSON: `data-steps='[{"label":"the user&apos;s..."}]'`.
- **Option B — use double-quote delimiters with escaped inner quotes.** `data-steps="[{&quot;label&quot;:&quot;the user's...&quot;}]"`. More HTML noise, but apostrophe-safe.
- **Option C (cleanest) — generate the JSON programmatically.** If the course's `main.js` supports it, render the data structure from a JS object rather than a data attribute.
- **Prevention rule.** Every time you write `data-steps`, scan the JSON for apostrophes. If any, encode or switch delimiters. Don't rely on the HTML to "just work" — it won't, and the failure is silent.

---

## 11. Scroll-Snap Mandatory

**What it looks like.** The CSS uses `scroll-snap-type: y mandatory`. The reader scrolls, and the page jerks to the next screen mid-gesture. They get trapped on a screen they wanted to scroll past. They bounce.

**Concrete signals:**
- The page feels like it's "fighting" the user's scroll.
- Scrolling past a long screen suddenly snaps back to the top.
- Mobile scroll feels laggy or stuck.
- The `.module` CSS uses `scroll-snap-type: y mandatory`.

**Why it happens.** Scroll-snap is a clean-looking feature in demos. Writers use `mandatory` because it enforces the one-screen-at-a-time discipline. But `mandatory` strips reader agency — they can't skim fast, can't go back to the middle of a screen, can't escape a screen they're stuck on. The UX becomes prison-like.

**How to fix/prevent.**
- **Use `scroll-snap-type: y proximity` instead.** `proximity` snaps to screen boundaries when the scroll lands near one, but lets the reader scroll freely through the middle. You get the visual rhythm without the trap.
- **Test on mobile.** Scroll-snap behaviors differ between desktop and mobile. If it feels laggy on a phone, relax the constraint.
- **Prevention rule.** Never use `mandatory` in this skill. Ever. The reference CSS in `references/styles.css` uses `proximity` — don't change it.

---

## 12. Failing the 30-Second Skim Test

**What it looks like.** You scroll through a module at the pace a real reader would — fast, without stopping to read — and at the end you can't state the main argument. The screens passed individually but didn't accumulate.

**Concrete signals:**
- Skimming reveals generic headlines ("Background," "Analysis," "Context") that don't carry content.
- TL;DRs are framing statements, not payoffs.
- Bolded words are decorative — adjectives and connectives rather than load-bearing terms.
- The visuals are generic or missing, so the skimmer has nothing to anchor on.
- You read the module carefully and it's fine; you scroll it fast and it's fog.

**Why it happens.** The writer read each screen carefully while drafting. They lost the skim perspective. They didn't open the module at the end and scroll fast to test — or they did, but excused weak skim-survival as "they'll read more carefully when it matters." (The learner won't.)

**How to fix/prevent.**
- **Run the 30-second test on every module.** Open, scroll through in 30 seconds, reading only TL;DRs, bolded words, and visuals. Did the main argument survive? Yes: pass. No: rebuild the visible-weight layer.
- **Rewrite the TL;DR first.** If the skim fails, the TL;DR is usually the fastest fix — it's the single highest-weight element.
- **Rebold.** Pick the 3-5 words that carry the argument in each paragraph. Bold those. Unbold anything that's just emphasis.
- **Headlines as claims.** "Why X" or "How Y" or "What Z did" — never labels like "Background" or "Analysis."
- **Prevention rule.** Run the 30-second test yourself before inviting the user to review. If any module fails, fix before showing. This is a non-negotiable release criterion.

---

## 13. The Counter-Reading That's a Straw-Man

**What it looks like.** Section 4 of the ledger exists and says something like: "A skeptic might argue the paper is wrong." Then no actual argument. Or: "Some would say the opposite, but they'd be missing the main point." The counter-reading exists as a checkbox, not as a real alternative.

**Concrete signals:**
- The counter-reading is a single sentence with no specifics.
- It doesn't engage with any actual evidence.
- It's dismissed in the same breath that it's raised.
- A careful reader of the paper wouldn't recognize this as "the strongest alternative interpretation."

**Why it happens.** Writing a real counter-reading is hard — it requires genuinely understanding the paper well enough to see where a careful skeptic would push. Straw-man counter-readings are easy and feel like they satisfy the rigor requirement without the work.

**How to fix/prevent.**
- **Ask: what would a careful skeptic who's read the paper say?** Not a dismissive critic. Someone who's engaged and disagrees on specifics. What are their strongest three points?
- **Ground the counter-reading in the paper's own evidence.** The same facts, a different frame. "The paper frames this as strategic pivot; a skeptic reads the same timeline — internal documents dated after the competitor's move — as reactive scramble." Now it's real.
- **If you can't write a strong counter-reading, your primary reading is also weak.** Sharpen both. The counter-reading is a diagnostic of how well you understand the paper.

---

## 14. The "Show The Receipts" Panel Is Hidden

**What it looks like.** The ledger exists. It's well-done. But the reader never sees it. The course's rigor is invisible to the reader; it looks like every other confident-sounding explainer.

**Concrete signals:**
- Ledger files are in `ledgers/` but not surfaced anywhere in the course HTML.
- The reader has no way to distinguish source-grounded claims from interpretations.
- The reader has no way to see where the evidence thins.
- A trust-building opportunity is buried in a metadata folder.

**Why it happens.** The ledger was built for the writer's discipline, not the reader's benefit. The writer didn't think to surface it.

**How to fix/prevent.**
- **Consider a condensed "Show the receipts" panel** on each module. A collapsed sidebar or expandable section that shows the source-grounded claims, the interpretations, and the open ambiguities for that module.
- **Why it helps.** Turning epistemic rigor into a visible feature is one of the most trust-building moves the course can make. The reader sees "this course knows where it's guessing" and trusts the rest more.
- **Optional, not required** — but strongly recommended for any module where section 2 (interpretation) is heavy.

---

## 15. Module Teaching Jobs Overlap

**What it looks like.** Module 3 covers "the key actors." Module 4 covers "who wanted what." They overlap by 70%. The reader reads Module 4 and thinks "didn't I just read this?" They skim.

**Concrete signals:**
- You can't state each module's teaching job in one distinct sentence.
- Two module briefs have similar headlines.
- The same stakeholders, same dynamics, same quotes appear in two consecutive modules with minor variation.
- A release-criteria check fails the "each module has a clear teaching job" test.

**Why it happens.** The curriculum wasn't tightened enough in Phase 2. The writer split one topic across two modules because it felt "big" rather than consolidating into one tight module or separating into two genuinely distinct modules.

**How to fix/prevent.**
- **State each module's teaching job in one sentence.** If two sentences overlap, two modules overlap. Merge them or refocus one.
- **Write the next-module transition explicitly.** Each module should end with "next: [specific new thing]." If "next" isn't specific, the next module isn't adding enough.
- **Audit at Stage 2 gate.** Before writing any HTML, list the teaching jobs. Overlap now, before you've written prose. It's cheaper.

---

## 16. The TL;DR That Describes the Screen Instead of Stating the Point

**What it looks like.** TL;DR reads: "This screen walks through the key events in the Lehman collapse." That's a description, not a point. The reader gets no value from it.

**Concrete signals:**
- TL;DR sentences start with "This screen…" or "In this section…"
- TL;DR describes what the reader will encounter, not what they'll know.
- The reader could skip the screen and lose nothing from having read the TL;DR.
- TL;DR is longer than the headline — often twice as long — and less informative.

**Why it happens.** "Summary of the screen" and "the point of the screen" are easy to conflate. The writer defaulted to the former because it's mechanically simple.

**How to fix/prevent.**
- **TL;DR is a *claim*, not a description.** "At 30-to-1 leverage, a 3% loss is a total loss" — not "This screen explains the leverage math."
- **Rewrite any TL;DR that starts with a pronoun of the screen.** "This screen…" "In this screen…" Cut the pronoun; state the claim.
- **Test: can the TL;DR stand alone?** A reader who only sees the TL;DR should get the core insight. A descriptive TL;DR fails this.

---

## 17. Silent Failure on Interactive Element Initialization

**What it looks like.** The HTML looks right. The JS is loaded. But a stakeholder network, causal chain, or scrubber doesn't render. No error in the console — or a cryptic one you glossed over.

**Concrete signals:**
- An element on the page is blank where an interaction should be.
- Browser console has warnings about missing `id` attributes, missing `data-*` attributes, or failed JSON parses.
- The element works in isolation but fails when concatenated into the full `index.html`.
- Other interactions on the same page work; this one doesn't.

**Why it happens.** The interactive elements rely on specific data attributes and element IDs. A missing `id`, a typo, an un-escaped quote in a JSON data attribute, or a concatenation mistake in `build.sh` silently breaks initialization. The failure doesn't raise a user-visible error; the element just doesn't appear.

**How to fix/prevent.**
- **Check IDs and data attributes against `references/interactive-elements.md` spec.** Every stakeholder network needs an `id`. Every causal-chain animation needs `data-steps='[...]'`. Missing either = silent failure.
- **Check browser console after build.** Any warning, any error, investigate. Don't gloss "it's probably fine."
- **Test per-module before assembly.** Open each module's HTML in isolation if possible. Catches errors before they hide inside the concatenated `index.html`.
- **Apostrophe audit.** See gotcha #10. Every `data-steps` needs apostrophe-safe encoding.

---

## 18. Modules Stop Making Sense at Transitions

**What it looks like.** Module 3 ends well. Module 4 opens with "Now that we've established the regulatory environment…" — but Module 3 was about actors, not regulation. The transition references something that didn't happen.

**Concrete signals:**
- A module's opening assumes prior content that the previous module didn't cover.
- Recap bullets from Module N don't match the opening assumptions of Module N+1.
- Terms or actors get introduced in a module that treat them as already-familiar, but the reader is seeing them for the first time.
- Parallel-path failure: subagents wrote modules in isolation and didn't coordinate on what each other covered.

**Why it happens.** In the parallel path, subagents write modules in parallel without visibility into neighbors. In the sequential path, the writer lost track of what each module established. Either way, the consistency check at the end of Phase 3 wasn't done.

**How to fix/prevent.**
- **Consistency check at the end of Phase 3.** Read the module briefs in order. Does each module's opening match the previous module's closing? Does each module introduce only the actors/concepts the previous modules haven't already covered?
- **Transition sentences in briefs.** The module-brief-template's "previous / next" section exists for this. Populate it. "Previous module established: actors. Next module will establish: forces. Transition sentence: now that we know who the players are, let's look at the field they're playing on."
- **Audit at Phase 4.** Before inviting the user to review, read through all modules in sequence. Any jolt at a transition = fix.

---

## 19. The "Cast" Module Without Actual People

**What it looks like.** Module 2 ("the cast") lists abstract entities — "the banks," "the regulators," "the market" — rather than specific named actors with goals, constraints, and beliefs. The reader doesn't meet anyone.

**Concrete signals:**
- Stakeholder network nodes are labeled by category ("Banks," "Regulators") rather than by specific entity ("Lehman Brothers," "Richard Fuld," "the SEC," "Christopher Cox").
- No one actor's goals or constraints are spelled out specifically.
- The course treats institutions as monolithic actors without naming the individuals who actually made decisions.
- The drama of the paper — specific people making specific calls — is flattened into abstractions.

**Why it happens.** Abstract-entity thinking is easier than people thinking. Papers often use institutional language ("the bank decided"); writers copy that language without de-aggregating to the actual decision-makers.

**How to fix/prevent.**
- **Name specific people whenever the paper does.** "Richard Fuld, Lehman's CEO." "Henry Paulson, Treasury Secretary." "Timothy Geithner, president of the NY Fed." Individuals drive cases; abstractions don't.
- **For each specific actor, fill four fields: name, role, goal, constraint, belief.** (If you don't know the constraint or belief, it goes in the ledger's section 3 — open ambiguity — and flags the gap.)
- **The incentive x-ray.** For each actor, show the scoreboard they were optimizing for. CEO: stock price, career longevity, reputation. Regulator: stability, political cover, institutional mandate. This turns abstract "goals" into concrete incentives.

---

## 20. No Recap Rail / Lost-Context Problem

**What it looks like.** Reader pauses mid-course, comes back three hours later, and has no way to re-anchor. They re-read previous modules, which takes time, or they give up. Either way, they churn.

**Concrete signals:**
- No persistent sidebar or top bar showing module progress.
- No "what matters so far" summary visible from any screen.
- No way to jump back to module recaps without scrolling or re-navigating.
- The reader's only state is their current scroll position, which tells them where they are but not what they've learned.

**Why it happens.** The writer designed for continuous reading. Real readers pause — for five minutes, for a day. Without persistent context, the cost of resumption is high, and readers drop.

**How to fix/prevent.**
- **Recap rail.** A thin persistent sidebar (or top bar, or floating chip) showing three bullets from each completed module. Visible throughout. The reader can re-anchor whenever they drift or resume.
- **Module dots with state.** The nav dots at the top/side should show which modules are done, which is current, which is upcoming. Visual progress matters.
- **End-of-module recap before transition.** Three bullets, always. Don't skip this — it's the canonical summary that feeds the recap rail.

---

## 21. The Paper Disagrees With Itself And The Course Pretends It Doesn't

**What it looks like.** The paper has internal contradictions — page 12 says one thing, page 34 says something incompatible. The course picks one and moves on. The reader never learns about the tension.

**Concrete signals:**
- Section 3 of the paper-level ledger lists a contradiction that never surfaces in the course.
- The précis hedges on a central question that the course states confidently.
- The writer chose "the stronger side" of a paper-internal disagreement without flagging the choice.
- A careful reader of the paper would say "but the paper also says the opposite."

**Why it happens.** The course wants to teach, and teaching feels cleaner with a single claim. Internal contradictions get smoothed over. But this is a faithfulness failure — the reader learns a simplified version of the paper, not the paper itself.

**How to fix/prevent.**
- **Surface paper-internal contradictions explicitly.** A callout: "The paper's argument on this point is not fully consistent. On page 12, it says X; on page 34, it says Y." Let the reader see.
- **When forced to pick a side, flag it.** "We'll work with the framing on page 34 for the rest of this module because it aligns with the paper's overall thesis — but the reader should note that page 12 presents a different claim."
- **Never just quietly pick one.** That's where propaganda creeps in.

---

## 22. "It's Clear From Context" Is Always a Lie

**What it looks like.** The writer rationalizes a missing tooltip, a missing explanation, or a missing transition by saying "it's clear from context." It isn't. That's why the reader is here — they lack the context.

**Concrete signals:**
- Any writer justification that starts with "it's clear from…"
- Technical terms left unexplained with the rationale that "the surrounding paragraph makes it obvious."
- Causal links treated as self-evident because "any reader would see."
- The writer assumes the reader shares their own (now-fluent) understanding.

**Why it happens.** Writer drift, same as jargon creep. After hours in the material, everything feels obvious. "Clear from context" is the rationalization that lets the writer skip work.

**How to fix/prevent.**
- **Ban the phrase as a reasoning move.** If you catch yourself thinking "it's clear from context," that's a signal to add the tooltip / explanation / transition.
- **Test with a non-expert.** If the writer doesn't have access to one, test yourself: reread the screen pretending you've never heard of the topic. Can you parse it? If not, context isn't enough.
- **Rule of thumb.** If you're wondering whether to add an explanation, add it. The cost of over-explanation is small; the cost of under-explanation is a lost reader.

---

## The Meta-Gotcha: Treating These As Aesthetic Preferences

Every item in this list is a failure mode — something that actively breaks the course's core job. Not a style preference.

"Pretty nonsense" isn't "a bit too confident." It's fundamentally misleading the learner about what the paper says.

"Summary, not lens" isn't "could be punchier." It's failing the final release criterion — the reusable insight the course exists to deliver.

"Invented motives" isn't "a bit speculative." It's the failure mode that turns a course into propaganda.

Treat this list as a gate, not a wish list. Any of these in the final output means the course isn't ready.
