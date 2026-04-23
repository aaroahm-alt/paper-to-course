# Module Brief Template

For complex sources (6+ modules), write a self-contained brief per module before writing HTML. Each brief is a handoff document that lets a writing subagent produce the module without re-reading the source paper. The brief bundles: the module's teaching job, its embedded evidence ledger, pre-extracted quotes and actors, interactive element checklist, and screen-by-screen plan.

**Why briefs exist.** In the parallel build path, subagents write modules in isolation. They don't re-read the paper. They don't see other briefs. They only see the brief they're handed plus the reference files they're told to read. If the brief is incomplete, the subagent either stalls (waits for info that isn't there) or invents (fills gaps with plausible-sounding material that doesn't trace to the source). The brief is the single point of failure — make it complete.

**Brief file location.** `course-name/briefs/0N-slug.md` — e.g., `briefs/03-forces.md`.

---

## The Template

Copy this template for every module brief. Fill every section. Do not leave placeholder text.

```markdown
# Module 0N — [Slug]

## Teaching job (one sentence)
What the learner now knows that they didn't before this module.

## Embedded evidence ledger

### Source-grounded claims
[Every claim the paper explicitly makes that this module relies on.
Each entry: claim + page/section reference.]

### Interpretive claims (with inference basis)
[Every claim this module makes that goes beyond what the paper directly says.
Each entry: claim + the observable evidence that supports the interpretation.
Every claim here MUST appear in the module prose with inference-marking language
("this looks like...", "the likely explanation is...", "reading between the lines...").]

### Open ambiguities
[Every place the paper is silent, contradictory, or unclear — AND this module
is making assumptions to move forward. Each entry needs to surface in the module
itself, not hide. Usually a callout or tooltip.
If this section is short, you haven't looked hard enough.]

### Counter-reading (if this module surfaces one)
[If the course's counter-reading (from the paper-level ledger) is surfaced in
this module, state it here and note which screen will present it.
At least one module in the course must carry the counter-reading visibly.]

## Teaching arc

- **Metaphor**: [ONE specific, non-cliché metaphor for this module's central concept.
  Not restaurant/factory/chess/orchestra/team. Not reused from another module.
  Must map structurally to the concept — list the 3-5 pieces that map.]
- **Opening hook**: [A question or concrete scene. Not "this module explores..."
  Should open the first screen.]
- **Central aha**: [The one insight the learner must leave with. If everything
  else fails, this is what sticks.]

## Pre-extracted quotes from the paper

[Each quote gets three fields:
- **Quote text** — the exact sentence(s) from the paper
- **Source** — section/page reference
- **Why load-bearing** — what it does in the paper's argument, and which screen of this module will use it

At minimum: one quote that will be used in the module's quote-to-plain-English translation.
Additional quotes as block-quote evidence elsewhere in the module.]

## Pre-extracted actors

[For each stakeholder appearing in this module, copy from the paper-level ledger:
- **Name** — specific person or entity
- **Role** — what they are in this system
- **Goal** — what they want (specific, not vague)
- **Constraint** — what limits them
- **Belief** — what they thought was true (at the relevant moment)
- **Appears in screens** — which screens of this module reference them]

## Interactive elements checklist

- [ ] **Primary interactive element** — [stakeholder network / causal chain / timeline
      scrubber / decision fork / perspective switcher / incentive x-ray / counterfactual
      slider / pattern-match card] — teaching job: [what misunderstanding this prevents]
- [ ] **At least one quote-to-plain-English translation** — specify which quote (from the
      pre-extracted list above)
- [ ] **At least one scenario quiz** — write the scenario, the question, and the four
      options with feedback. This is the writer's skeleton; they'll refine during write-up.
- [ ] **Attention checkpoint** — micro-interaction every 2-3 screens. Describe it.
- [ ] **Tooltipped terms** — list every domain term appearing in this module, with
      the plain-English definition (1-2 sentences) that will appear in the tooltip.

## Screen-by-screen plan

[4-6 screens. Each entry:
- **Screen N**: TL;DR sentence. Main content (1-2 sentence sketch). Interactive element
  (if any). Key visual (if any).]

## Reference files to read

- Always: `references/content-philosophy.md`, `references/gotchas.md`
- [For each interactive element type used, list the relevant section of
  `references/interactive-elements.md`]
- Always: `references/design-system.md`

## Previous / next module

- **Previous module established**: [one line describing what the learner already knows
  coming into this module]
- **Next module will establish**: [one line describing what the learner will know
  after the next module, so this module's closing can set it up]
- **Transition sentence to close this module**: [the exact sentence that ends this
  module and hands off to the next]

## Three-bullet recap

[The three things the learner must remember from this module. These appear at the
end of the module and in the course's persistent recap rail.
- Bullet 1: [concrete claim]
- Bullet 2: [concrete claim]
- Bullet 3: [concrete claim]]
```

---

## Fully Worked Example

Below is a fully-filled brief for a hypothetical Module 2 of a course on the 2008 financial crisis, covering "the cast of actors." Every section is filled with realistic content a writing subagent could actually use.

---

```markdown
# Module 02 — The Cast

## Teaching job (one sentence)
The learner can name the five decision-makers whose choices determined the crisis's shape, distinguish the goals each was actually optimizing for, and explain why the five incentives didn't align.

## Embedded evidence ledger

### Source-grounded claims
- Richard Fuld was CEO of Lehman Brothers from 1994 to 2008. [paper p. 12]
- Fuld received $484M in total compensation from 2000-2008, 85% in Lehman stock or stock-linked instruments. [paper p. 14, footnote 3]
- Henry Paulson was U.S. Treasury Secretary from July 2006 to January 2009. [paper p. 18]
- Paulson was previously CEO of Goldman Sachs (1999-2006). [paper p. 18]
- Timothy Geithner was president of the New York Federal Reserve Bank from 2003 to 2009. [paper p. 20]
- Christopher Cox was SEC chairman from August 2005 to January 2009. [paper p. 23]
- Ben Bernanke became Fed chair in February 2006. [paper p. 21]
- In March 2008, the Fed and Treasury orchestrated JPMorgan's acquisition of Bear Stearns, backed by $29B in Fed lending. [paper p. 31]
- In September 2008, Treasury and the Fed declined to provide equivalent support to Lehman Brothers; Lehman filed Chapter 11 on September 15. [paper p. 45]

### Interpretive claims (with inference basis)
- Fuld prioritized Lehman's stock price over long-term balance-sheet safety. *Basis: 85% of compensation was stock-linked [p. 14]; he personally held ~$1B in Lehman stock at peak [p. 14]; Lehman's leverage ratio grew from 24:1 in 2003 to 31:1 in 2007 [p. 28].*
- Paulson's Goldman background shaped his sense of which banks were "systemic." *Basis: The paper notes unusual access granted to Goldman executives during the crisis weekend [p. 52]; Paulson's own memoir (cited p. 53) describes his mental model of the financial system as largely "Goldman and peers."* This is interpretation, not accusation — surface with care.
- Geithner operated under a structural information disadvantage relative to the bank CEOs he was regulating. *Basis: The paper documents that the NY Fed had to request data from Lehman that Fuld provided selectively [p. 38]; Fed examiners on-site at Lehman had more junior access than Lehman's own risk committee [p. 39].*
- The decision NOT to bail out Lehman was driven in part by political signaling — "we can't keep rescuing them all" — not purely by the legal or economic merits. *Basis: Statements from Paulson and Bernanke to the press in the week of Lehman's failure [p. 44] reference "moral hazard" as a key concern; the legal authority question was raised only later [p. 46].*

### Open ambiguities
- Did Fuld know Lehman was insolvent in the summer of 2008? The paper does not directly answer. It cites Fuld's own statements that he believed the firm was sound [p. 42], but internal risk memos from July-August 2008 (cited p. 41) indicate multiple senior staff had flagged concerns. The paper does not resolve the gap.
- Was there a legal authority to extend Fed lending to Lehman specifically? Bernanke later claimed no (p. 46); critics (cited p. 48) argue the same legal structure used for Bear Stearns could have applied. The paper doesn't take a definitive position.
- Paulson's motives on the Lehman decision — how much was economic philosophy versus political calculation versus personal relationships? The paper leaves this genuinely ambiguous. Surface this in the module; don't paper over.

### Counter-reading
- (Paper-level counter-reading appears in Module 5, not this module.) This module does not surface the counter-reading.

## Teaching arc

- **Metaphor**: *"The decision-makers were like five airplane pilots, each with a different cockpit, flying the same plane and each thinking they could see it clearly."*
  - *Pilots* = decision-makers (Fuld, Paulson, Geithner, Cox, Bernanke)
  - *Different cockpits* = each had access to different information, and none saw the whole system
  - *Same plane* = the U.S. financial system, shared but not commonly visible
  - *Each thought they could see it clearly* = each believed their vantage point was sufficient
  - *The plane crashes when no cockpit has the full picture* = the crisis as a function of fragmented oversight
  
  (Not restaurant, factory, chess, team. Specific to the information-fragmentation dynamic.)

- **Opening hook**: *"Who was actually in the room when Lehman's fate was decided? Five people. You haven't heard half their names."*

- **Central aha**: *"The crisis wasn't a story of villains or fools. It was a story of five competent people, each optimizing for their own scoreboard, with no one optimizing for the system they collectively controlled."*

## Pre-extracted quotes from the paper

- **Quote**: *"Mr. Fuld remained convinced, in the summer of 2008, that the firm's position was fundamentally sound — a conviction that senior risk officers had privately ceased to share by late July."* [paper p. 42]
  - **Why load-bearing**: Shows the gap between the CEO's stated belief and his own organization's internal assessment. Use for the quote-to-plain-English translation on Screen 3. Teaches: information asymmetry can exist inside a single firm, not just between firms and regulators.

- **Quote**: *"Secretary Paulson's engagement with Lehman during the final week was mediated, to an unusual degree, by his prior relationships and by the informal network of large-bank CEOs with whom he had worked during his Goldman tenure."* [paper p. 52]
  - **Why load-bearing**: Surfaces the informal-network dynamic. Use as block-quote evidence on Screen 4. Teaches: formal authority is not the same as the actual channels through which decisions get shaped.

- **Quote**: *"The New York Fed's oversight of Lehman Brothers relied heavily on data submitted by Lehman itself, reviewed by examiners whose access to internal risk metrics was, at most, partial."* [paper p. 38]
  - **Why load-bearing**: Directly supports the Geithner information-disadvantage interpretive claim. Use on Screen 4 in a margin callout.

## Pre-extracted actors

- **Richard Fuld**
  - **Role**: CEO, Lehman Brothers (1994-2008)
  - **Goal**: Grow Lehman's size and stock price; defend the firm's independence.
  - **Constraint**: Personal wealth concentrated in Lehman stock (~$1B at peak); public commitment to aggressive leverage strategy made retreat reputationally costly.
  - **Belief**: The firm was fundamentally sound through summer 2008.
  - **Appears in screens**: 1, 2, 3, 4, 6

- **Henry Paulson**
  - **Role**: U.S. Treasury Secretary (July 2006 - January 2009); prior: CEO, Goldman Sachs (1999-2006)
  - **Goal**: Stabilize the financial system; avoid the political cost of "bailing everyone out"; maintain credibility with Congress and international counterparts.
  - **Constraint**: Political optics after Bear Stearns; existing legal authority contested; personal reputation tied to Goldman-era worldview.
  - **Belief**: Some moral-hazard signal was needed; Lehman's failure would be "contained."
  - **Appears in screens**: 2, 4, 5, 6

- **Timothy Geithner**
  - **Role**: President, New York Federal Reserve Bank (2003-2009)
  - **Goal**: Prevent systemic collapse; preserve the Fed's operational authority.
  - **Constraint**: Imperfect information from regulated banks; limited formal authority over investment banks (as opposed to commercial banks).
  - **Belief**: The system was more fragile than publicly acknowledged; bank CEOs were under-reporting risk.
  - **Appears in screens**: 2, 4, 5, 6

- **Ben Bernanke**
  - **Role**: Chair, Federal Reserve (February 2006 - February 2014)
  - **Goal**: Stabilize markets; avoid a 1930s-style deflationary collapse (his academic specialty).
  - **Constraint**: Fed's traditional tools (interest rates, discount window) inadequate for investment-bank liquidity crises; legal authority for direct lending to non-banks contested.
  - **Belief**: The contagion risk was real and large; moral-hazard arguments should not override stability.
  - **Appears in screens**: 2, 5, 6

- **Christopher Cox**
  - **Role**: Chair, SEC (August 2005 - January 2009)
  - **Goal**: Maintain SEC's formal oversight of investment banks; avoid being blamed.
  - **Constraint**: SEC's oversight program (Consolidated Supervised Entities) relied on voluntary bank compliance; small staff relative to banks' complexity.
  - **Belief**: Varied through 2008; largely deferential to Fed/Treasury.
  - **Appears in screens**: 2, 5

## Interactive elements checklist

- [x] **Primary interactive element — Stakeholder Network Diagram.** Teaching job: make visible that the five decision-makers were linked by *informal* relationships (Paulson-Fuld prior business ties, Paulson-Goldman alumni, Geithner-Bernanke institutional) at least as much as formal ones (Treasury-SEC, Fed-Treasury). A reader who assumes the formal org chart describes how decisions got made will mis-explain the crisis. Node hover shows: name, role, goal, constraint, belief. Edge labels distinguish *formal* from *informal* relationships.

- [x] **Quote-to-plain-English translation.** Use the Fuld quote (p. 42) on Screen 3.
  - Original: *"Mr. Fuld remained convinced, in the summer of 2008, that the firm's position was fundamentally sound — a conviction that senior risk officers had privately ceased to share by late July."*
  - Plain-English rewrite: "Fuld still thought Lehman was fine in summer 2008. The people inside Lehman whose job was to spot trouble had already stopped thinking that. They hadn't told him, or he hadn't listened."
  - What they actually mean: "The paper is pointing at something subtle — the information breakdown was *inside* Lehman, not between Lehman and the regulators. The CEO and the risk officers were looking at the same firm and reaching different conclusions. When the paper says Fuld 'remained convinced,' it's marking that his conviction had moved from a defensible reading of evidence to a belief held against his own organization's internal signal. This is how a CEO becomes the last person to know."

- [x] **Scenario quiz.** Screen 5.
  - Scenario: "It's September 14, 2008, the Sunday before Lehman files. Paulson and Bernanke must decide whether to support a Fed-backed acquisition of Lehman, similar to what was done for Bear Stearns in March. They decline. Which of the following is most consistent with the decision-making dynamic this module has described?"
  - Options:
    - (a) They believed Lehman's failure would be economically contained — their best economic judgment is the primary driver.
    - (b) Political pressure made the optics of another bailout untenable, and the moral-hazard signal overrode the stability concern.
    - (c) They lacked the legal authority to act, and so the economic judgment was secondary.
    - (d) Paulson's Goldman-era relationships with Fuld's rivals made him unwilling to rescue Lehman specifically.
  - Correct: (b), with nuance. Feedback:
    - (a) *Partially true but incomplete. The paper's quotes from Paulson and Bernanke that week focus heavily on "moral hazard" and political optics, not purely on economic containment. The economic judgment was contested even among Fed staff.*
    - (b) **Closest.** *The paper documents political signaling as central to the decision. The module has argued that the actors were each optimizing for different scoreboards, and Paulson's scoreboard that weekend included "don't look like a serial bailer."*
    - (c) *This became the official explanation later, but the paper's evidence (p. 46) shows the legal argument was raised after the decision, not before it.*
    - (d) *Unsupported. The paper doesn't argue Paulson had anti-Lehman bias — it argues his mental model was Goldman-centered, which is different from hostility.*

- [x] **Attention checkpoint.** Screen 4. "Drag each person to their primary scoreboard: Fuld / Paulson / Geithner / Cox / Bernanke → Stock price / Political standing / System stability / Not-being-blamed / Avoiding 1930s."

- [x] **Tooltipped terms** (first use in this module):
  - **Leverage ratio**: A firm's total assets divided by its own capital. At 31-to-1, Lehman owned $31 of assets for every $1 of its own money — the other $30 was borrowed.
  - **Moral hazard**: The risk that, once a party is protected from consequences, they take bigger risks. Why bailouts are controversial: saving one bank today can encourage riskier behavior tomorrow.
  - **Systemic**: Affecting the whole financial system, not just one firm. A "systemic" bank is one whose failure would drag others down with it.
  - **Consolidated Supervised Entities**: An SEC program that oversaw investment banks' firm-wide risk. Voluntary compliance — the banks signed up, and the SEC could de-list them but had limited teeth.
  - **Discount window**: The Fed's traditional tool for lending to banks facing short-term cash crunches. Historically only available to commercial banks, not investment banks.

## Screen-by-screen plan

- **Screen 1**: TL;DR: *"Five people decided the shape of the 2008 crisis. Four of them you probably haven't named."* Content: introduce the five actors with 1-line descriptors. Visual: five portraits / name cards with role labels. Interactive: none (opening).

- **Screen 2**: TL;DR: *"None of them were optimizing for 'stabilize the system.' Each had a different scoreboard."* Content: the incentive x-ray — for each actor, the actual objective function they were optimizing. Visual: the five actors as a row, with their "scoreboard" underneath each. Interactive: hover each to expand goal/constraint/belief.

- **Screen 3**: TL;DR: *"Fuld believed Lehman was sound in July 2008. His own risk officers didn't — and didn't tell him."* Content: the internal-information-breakdown dynamic at Lehman. Interactive: the quote-to-plain-English translation using the Fuld quote. Visual: a simple diagram — CEO on top, risk officers below, with a broken arrow between.

- **Screen 4**: TL;DR: *"The five people weren't a formal org chart. They were an informal network with formal roles."* Content: the stakeholder network. Interactive: **Stakeholder Network Diagram** — nodes for the five actors, edges labeled formal or informal. Margin callout with Geithner/information-disadvantage quote (p. 38). Block quote with Paulson/informal-network quote (p. 52).

- **Screen 5**: TL;DR: *"On September 14, they made a decision that surprised the market — and was driven by politics as much as economics."* Content: the Lehman weekend scenario. Interactive: scenario quiz. Margin: the "moral hazard" moment. Tooltip: moral hazard.

- **Screen 6**: TL;DR: *"Five competent people, five different scoreboards, no one optimizing for the system."* Content: the central aha; the pilot-cockpit metaphor deployed. Recap bullets. Transition to Module 3 (the forces).

## Reference files to read

- Always: `references/content-philosophy.md`, `references/gotchas.md`
- For the stakeholder network (Screen 4): `references/interactive-elements.md` §Stakeholder Network
- For the scenario quiz (Screen 5): `references/interactive-elements.md` §Scenario Quiz
- For the incentive x-ray (Screen 2): `references/interactive-elements.md` §Incentive X-Ray
- For the quote-to-plain-English translation (Screen 3): `references/interactive-elements.md` §Quote-to-Plain-English
- Always: `references/design-system.md`

## Previous / next module

- **Previous module established**: The learner already knows what the 2008 crisis was at a bird's-eye level — that it involved a housing bubble, leveraged banks, and a cascading loss of trust in the financial system.
- **Next module will establish**: The structural forces — housing prices, shadow banking, repo markets, rating agencies — that shaped what the actors could and couldn't do. Module 3 zooms out from people to the field.
- **Transition sentence to close this module**: *"Five people, five scoreboards — but none of them played on an empty field. Next, the forces that shaped what was even possible for them to choose."*

## Three-bullet recap

- Five decision-makers shaped the crisis: **Fuld, Paulson, Geithner, Bernanke, Cox** — each competent, each looking at a different cockpit.
- Each was optimizing for a **different scoreboard**: stock price, political standing, system stability, not-being-blamed, and avoiding a 1930s-style collapse. None had "stabilize the system" as their primary goal.
- The breakdown happened **inside** organizations too: Fuld and his own risk officers reached different conclusions about Lehman's soundness using the same data.
```

---

## How the Template Gets Used

**Who writes the brief.** The curriculum-designing agent at Phase 2.5. They've read the paper, built the paper-level ledger, and now decompose into modules. For each module, they produce this brief.

**Who reads the brief.** A writing subagent at Phase 3. They have the brief + the references they're told to read. They do *not* have the paper. They do *not* have other briefs.

**What the writing subagent produces.** The `course-name/modules/0N-slug.html` file — only the `<section class="module">` content, no shell HTML.

**What the brief is NOT.** It's not a substitute for the ledger. The `ledgers/` files live separately and are the canonical record. The brief *embeds* the ledger for this module, but the source of truth is `ledgers/_paper.md` + `ledgers/0N-slug.md`.

---

## Common Mistakes in Brief-Writing

1. **Skimping on section 3 (open ambiguities).** If you write "none" or one trivial entry, the subagent will fill gaps with invention. Look harder. Every paper has silences.

2. **Generic metaphor.** If you write "a team" or "a factory" in the metaphor line, the subagent will default to cliché. Do the 3-step brainstorm (content-philosophy.md §2) and write a specific metaphor with piece-mapping.

3. **Vague teaching job.** "The learner understands the actors" is not a teaching job. "The learner can name five decision-makers, distinguish the goals each was optimizing for, and explain why the five incentives didn't align" is a teaching job. The difference: the second one is testable.

4. **Pre-extracted quotes without "why load-bearing."** A list of quotes is a research dump. Each quote needs a specific job in the module — which screen, what claim, what teaching work.

5. **Missing inference-marking on interpretive claims.** Every claim in section 2 of the ledger must appear in the prose with hedging language. The brief should note this; the subagent should execute it. If the brief doesn't flag it, the subagent will write interpretations as facts.

6. **Screen-by-screen plan too vague.** "Screen 3: more about the actors" gives the subagent nothing. Screen-by-screen needs the TL;DR sentence, the content sketch, and the interactive element (if any). If the brief-writer can't specify this level, they don't yet know what the module is doing.

7. **Transition sentence missing.** Without a specific transition sentence, Module N ends awkwardly and Module N+1 opens cold. Write the transition; don't leave it to the subagent.

8. **Forgetting the counter-reading placement.** The paper-level counter-reading must appear visibly in at least one module. During curriculum design, decide which module carries it. Every other brief should note that the counter-reading appears elsewhere.

---

## A Checklist for Brief Completeness

Before handing a brief to a writing subagent, every box should be checked:

- [ ] Teaching job stated in one sentence, with testable specificity.
- [ ] Ledger section 1 (source-grounded): every claim has a page reference.
- [ ] Ledger section 2 (interpretive): every claim has an inference basis.
- [ ] Ledger section 3 (ambiguities): non-trivial, multiple entries.
- [ ] Ledger section 4 (counter-reading): stated OR explicitly noted as appearing elsewhere.
- [ ] Metaphor is specific, not on the ban list, not reused from another module, with piece-mapping.
- [ ] Opening hook is a question or concrete scene, not a framing declaration.
- [ ] Central aha is one specific insight.
- [ ] Quotes pre-extracted with page references and "why load-bearing."
- [ ] Actors pre-extracted with name/role/goal/constraint/belief filled.
- [ ] At least one interactive element with named teaching job.
- [ ] At least one quote-to-plain-English translation identified.
- [ ] At least one scenario quiz drafted (situation + options + feedback).
- [ ] Attention checkpoint described.
- [ ] Tooltipped terms listed with plain-English definitions.
- [ ] Screen-by-screen plan with TL;DR, content, interactive per screen.
- [ ] Reference files to read listed.
- [ ] Previous module / next module / transition sentence filled.
- [ ] Three-bullet recap written.

If any box is unchecked, the brief is incomplete. The subagent will either stall or invent. Finish the brief before dispatching.
