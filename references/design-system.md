# Design System Reference

The visual language tokens used across paper-to-course. This is documentation for what's in `styles.css` — it tells you what's available and when to use each token. **Do not redefine tokens here or inline in course HTML**; use the CSS variables. The only place per-course overrides belong is the `<style>` block in `_base.html`, where you replace the `ACCENT_*` placeholders.

> **Paper, not codebase.** This is not a codebase course. No dark code backgrounds, no syntax highlighting, no developer-mono aesthetic. Paper courses should read like thoughtfully-typeset essays — warm, unhurried, editorial. Think a New Yorker article or a Pudding.cool piece, not Stack Overflow.

## Table of Contents
1. [Color Palette](#color-palette)
2. [Typography](#typography)
3. [Spacing & Layout](#spacing--layout)
4. [Shadows & Depth](#shadows--depth)
5. [Animations & Transitions](#animations--transitions)
6. [Navigation & Progress](#navigation--progress)
7. [Module Structure](#module-structure)
8. [Quote Styling](#quote-styling)
9. [Screen TL;DR](#screen-tldr)
10. [Responsive Breakpoints](#responsive-breakpoints)
11. [Atmospheric Background & Scrollbar](#atmospheric-background--scrollbar)
12. [Reduced Motion](#reduced-motion)

---

## Color Palette

Warm off-whites and warm grays throughout. No cold whites (`#fff` body background), no flat grays (`#666`). Everything is slightly yellow-leaning to give an "aged paper" feel.

```css
/* Backgrounds & surfaces */
--color-bg:             #FAF7F2;    /* page background, even-numbered modules */
--color-bg-warm:        #F5F0E8;    /* odd-numbered modules — alternating rhythm */
--color-surface:        #FFFFFF;    /* card backgrounds (quizzes, networks, etc.) */
--color-surface-warm:   #FDF9F3;    /* warm card variant */
--color-surface-quote:  #F7F1E6;    /* quote-block surface — slightly deeper tint */

/* Text */
--color-text:           #2C2A28;    /* body — warm dark charcoal */
--color-text-secondary: #6B6560;    /* captions, secondary prose */
--color-text-muted:     #9E9790;    /* timestamps, labels, citations */

/* Borders */
--color-border:         #E5DFD6;    /* card borders, dividers */
--color-border-light:   #EEEBE5;    /* faint dividers */
```

**Alternating rhythm rule:** even-numbered `.module` elements take `--color-bg`; odd-numbered ones take `--color-bg-warm`. The CSS does this automatically via `.module:nth-child(even)`. Don't override.

### Accent (overridden per course)

Every course picks exactly one accent palette. Override values in `_base.html`'s inline `<style>`; styles.css has vermillion as the default.

```css
--color-accent:         #D94F30;   /* ACCENT_MAIN */
--color-accent-hover:   #C4432A;   /* ACCENT_HOVER */
--color-accent-light:   #FDEEE9;   /* ACCENT_LIGHT */
--color-accent-muted:   #E8836C;   /* ACCENT_MUTED */
```

**Palette menu.** Pick one. Never mix.

| Palette       | `ACCENT_MAIN` | `ACCENT_HOVER` | `ACCENT_LIGHT` | `ACCENT_MUTED` |
|---------------|---------------|----------------|----------------|----------------|
| Vermillion    | `#D94F30`     | `#C4432A`      | `#FDEEE9`      | `#E8836C`      |
| Burnt ochre   | `#C87F2C`     | `#B36E22`      | `#FAEFDC`      | `#D9A261`      |
| Deep teal     | `#1F6B87`     | `#175772`      | `#DDEEF3`      | `#4B96B2`      |
| Forest green  | `#2D7A4B`     | `#225E3A`      | `#DCEEE3`      | `#5FA27D`      |
| Muted plum    | `#8B5A9F`     | `#734685`      | `#F0E6F3`      | `#AC88BA`      |

**Pick by topic tone, not aesthetic preference:**
- **Vermillion** — rupture, crisis, high-stakes disputes, corporate scandal
- **Burnt ochre** — historical, institutional, legal interpretation, policy drift
- **Deep teal** — analytical, scientific, measured, technical
- **Forest green** — environmental, public-interest, long-horizon
- **Muted plum** — cultural, sociological, humanities

If in doubt, use vermillion. Never use purple gradients. Never use cold blues. Never use corporate default blue (`#1E6FFE` and relatives).

### Semantic colors

```css
--color-success:       #2D8B55;    --color-success-light: #E8F5EE;
--color-warning:       #C88A2C;    --color-warning-light: #FAF0DC;
--color-error:         #C93B3B;    --color-error-light:   #FDE8E8;
--color-info:          #2A7B9B;    --color-info-light:    #E4F2F7;
```

Used by quiz feedback, callout variants, counterfactual outcomes, and decision-fork consequences. Don't repurpose for prose emphasis — use `--color-accent` or bold weight instead.

### Actor colors

A fixed 5-color palette for stakeholders. Assign one per major actor; reuse that actor's color across every module (in network nodes, actor cards, chain highlights, etc.).

```css
--color-actor-1: #D94F30;    /* vermillion */
--color-actor-2: #2A7B9B;    /* teal */
--color-actor-3: #7B6DAA;    /* muted plum */
--color-actor-4: #D4A843;    /* golden */
--color-actor-5: #2D8B55;    /* forest */
```

Give the most-prominent actor `--color-actor-1`. If the course uses the vermillion accent, consider giving `--color-actor-1` to a different actor than the "protagonist" to avoid monochrome — e.g., give the antagonist actor-1 (red → tension) and the protagonist actor-2.

---

## Typography

Four typefaces. Display and section use editorial weight. Body is readable. Mono is used sparingly — only for labels, small metadata, and citations.

```css
--font-display:  'Fraunces', Georgia, serif;             /* module titles, TL;DRs, pull-quotes, pattern names */
--font-section:  'Bricolage Grotesque', 'Fraunces', serif; /* screen headings, UI chrome */
--font-body:     'DM Sans', -apple-system, sans-serif;   /* body prose */
--font-mono:     'JetBrains Mono', 'Fira Code', Consolas, monospace; /* labels, citations, small meta */
```

**Font loading.** This block is already in `_base.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500;1,9..144,600&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400;1,9..40,500&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

**Never swap to Inter, Roboto, Arial, or system fonts.** The typographic personality is what makes the course read as "essay" rather than "app."

### Type scale (1.25 ratio)

```css
--text-xs:   0.75rem;    /* 12px — labels, badges, citations */
--text-sm:   0.875rem;   /* 14px — secondary prose, card metadata */
--text-base: 1rem;       /* 16px — body text */
--text-lg:   1.125rem;   /* 18px — TL;DRs, pull quotes, lead paragraphs */
--text-xl:   1.25rem;    /* 20px — screen headings */
--text-2xl:  1.5rem;     /* 24px — sub-module titles */
--text-3xl:  1.875rem;   /* 30px — pattern-match module names */
--text-4xl:  2.25rem;    /* 36px — module titles */
--text-5xl:  3rem;       /* 48px — outro hero */
--text-6xl:  3.75rem;    /* 60px — module numbers */
```

### Line heights

```css
--leading-tight:  1.15;   /* headings */
--leading-snug:   1.3;    /* subheadings, pull-quotes, TL;DRs */
--leading-normal: 1.6;    /* body prose */
--leading-loose:  1.8;    /* reserved — rarely used */
```

### Weighting rules

Typography encodes priority. This is the single most important rule on this page.

- **Module number**: Fraunces 700, `--text-6xl`, accent at 18% opacity. Decorative, not load-bearing.
- **Module title**: Fraunces 700, `--text-4xl`, tight tracking. The anchor.
- **Module subtitle**: DM Sans 400, `--text-lg`, secondary color. Orients, doesn't announce.
- **Screen heading**: Bricolage Grotesque 600, `--text-2xl`. The section-level waymarker.
- **Screen TL;DR**: Fraunces italic, `--text-xl`. The insight — visually dominant on the screen.
- **Pattern name**: Fraunces 700, `--text-3xl`, accent color. The payload.
- **Body prose**: DM Sans 400, `--text-base`, `--leading-normal`.
- **Bolded load-bearing words in prose**: DM Sans 600 with a yellow marker-highlight behind them (styled in `styles.css`). Unmistakable.
- **Labels** (e.g., "STATED", "PLAIN ENGLISH", "SCENARIO"): JetBrains Mono, `--text-xs`, uppercase, 0.1em letter-spacing, muted color.
- **Citations** (`<cite>` inside quotes): JetBrains Mono, `--text-xs`, muted. Small, professional, out of the way.

**Uniform prose is the enemy.** If every paragraph looks the same, the reader can't see the structure. Weight the ink by importance.

---

## Spacing & Layout

```css
--space-1:  0.25rem;  --space-2:  0.5rem;   --space-3:  0.75rem;
--space-4:  1rem;     --space-5:  1.25rem;  --space-6:  1.5rem;
--space-8:  2rem;     --space-10: 2.5rem;   --space-12: 3rem;
--space-16: 4rem;     --space-20: 5rem;     --space-24: 6rem;

--content-width:      760px;   /* reading comfort for prose */
--content-width-wide: 960px;   /* for side-by-side or wide visuals */
--nav-height:         52px;

--radius-sm:   8px;
--radius-md:   12px;
--radius-lg:   16px;
--radius-full: 9999px;
```

**Why 760px (not 800).** Paper courses are prose-heavy. A narrower column is easier on the eye when the content is argument rather than code. Codebase-to-course uses 800px because code blocks are wider; paper-to-course prioritizes reading comfort.

### Module layout

```css
.module {
  min-height: 100vh;          /* fallback */
  min-height: 100dvh;         /* viewport-accurate on mobile */
  scroll-snap-align: start;
  padding: var(--space-16) var(--space-6);
  padding-top: calc(var(--nav-height) + var(--space-10));
  background: var(--color-bg);
}
.module:nth-child(even) { background: var(--color-bg-warm); }
.module-content { max-width: var(--content-width); margin: 0 auto; }
```

Do not override `min-height` or `padding` per-module. If a module needs more breathing room, add whitespace *inside* via screen spacing, not by inflating the container.

---

## Shadows & Depth

```css
--shadow-sm:  0 1px 2px rgba(44, 42, 40, 0.05);
--shadow-md:  0 4px 12px rgba(44, 42, 40, 0.08);
--shadow-lg:  0 8px 24px rgba(44, 42, 40, 0.10);
--shadow-xl:  0 16px 48px rgba(44, 42, 40, 0.12);
```

**Warm-tinted only.** The `rgba(44, 42, 40, …)` base is `--color-text` with alpha — never pure black. Pure black shadows read as cold and technical. Warm shadows feel paper-y.

Usage:
- `--shadow-sm`: card surfaces at rest, subtle lift
- `--shadow-md`: modals, hover states, active cards
- `--shadow-lg`: network detail panels, recap rail
- `--shadow-xl`: full overlays (recap rail when open)

---

## Animations & Transitions

```css
--ease-out:       cubic-bezier(0.16, 1, 0.3, 1);   /* natural, decelerating */
--ease-in-out:    cubic-bezier(0.65, 0, 0.35, 1);  /* symmetric */
--duration-fast:   150ms;     /* hover states */
--duration-normal: 300ms;     /* most transitions */
--duration-slow:   500ms;     /* scroll reveals */
--stagger-delay:   120ms;     /* spacing between staggered children */
```

### Scroll reveal

Elements with `.animate-in` start opacity 0 / translateY(18px), and transition to `.animate-in.visible`. `main.js` wires an IntersectionObserver that adds `.visible` once the element enters the viewport (threshold 0.1, rootMargin 0 0 -10% 0). **One-shot** — the observer unobserves after trigger so re-entering doesn't re-animate.

```css
.animate-in { opacity: 0; transform: translateY(18px); transition: opacity 500ms var(--ease-out), transform 500ms var(--ease-out); }
.animate-in.visible { opacity: 1; transform: none; }
```

### Stagger

Wrap a parent in `.stagger-children`. `main.js` assigns `--stagger-index` 0, 1, 2, … to each `.animate-in` child; CSS applies `transition-delay: calc(var(--stagger-index) * var(--stagger-delay))`.

```html
<div class="stagger-children">
  <div class="screen animate-in">…</div>
  <div class="screen animate-in">…</div>
  <div class="screen animate-in">…</div>
</div>
```

### Reduced motion

`styles.css` includes a `@media (prefers-reduced-motion: reduce)` block that disables all transitions and forces `.animate-in` to its visible state. Don't add new animations without wrapping them in the same guard.

---

## Navigation & Progress

**HTML structure (in `_base.html`):**
```html
<nav class="nav" aria-label="Course navigation">
  <div class="progress-bar" role="progressbar" aria-valuenow="0"></div>
  <div class="nav-inner">
    <span class="nav-title">COURSE_TITLE</span>
    <div class="nav-dots" role="tablist">
      <button class="nav-dot" data-target="module-1" data-tooltip="The Situation" aria-label="Module 1"></button>
      <!-- one per module -->
    </div>
  </div>
</nav>
```

**States (wired by `main.js`):**
- Default: `--color-text-muted` outline, empty center
- Current: accent border, light-accent background, soft glow shadow
- Visited: solid accent fill

**Tooltip.** `data-tooltip` renders on hover as a pill below the dot. Keep module names short (3-6 words) — they render on one line.

**Progress bar.** `main.js` updates `.progress-bar` width via `scroll` + `requestAnimationFrame`. A 2px accent-colored fill spans the top of the nav.

**Keyboard nav.** `ArrowDown`/`ArrowRight`/`PageDown` = next module. `ArrowUp`/`ArrowLeft`/`PageUp` = previous. Disabled inside `INPUT`, `TEXTAREA`, contentEditable.

---

## Module Structure

Every module follows this skeleton. Screens are the unit the learner sees; a module contains 4-6.

```html
<section class="module" id="module-3">
  <div class="module-content">
    <header class="module-header animate-in">
      <span class="module-number">03</span>
      <h1 class="module-title">The Forces</h1>
      <p class="module-subtitle">Why this outcome wasn't accidental — what the structure guaranteed.</p>
    </header>

    <div class="module-body">
      <section class="screen animate-in">
        <div class="screen-tldr">One-sentence insight, visually dominant.</div>
        <h2 class="screen-heading">Screen title</h2>
        <p>Prose. Two to three sentences. <strong>Bold the load-bearing words.</strong></p>
        <!-- interactive elements, quotes, callouts -->
      </section>

      <!-- more screens -->

      <div class="module-recap">
        <div class="recap-label">If you remember three things from this module</div>
        <ol class="recap-list">
          <li>…</li> <li>…</li> <li>…</li>
        </ol>
      </div>

      <details class="receipts-panel">
        <summary class="receipts-toggle">Show the receipts for this module</summary>
        <div class="receipts-body"><!-- condensed ledger --></div>
      </details>
    </div>
  </div>
</section>
```

**Never** include `<html>`, `<head>`, `<body>`, `<style>`, or `<script>` inside module files — those are in `_base.html`. Module files contain only the `<section>` block.

---

## Quote Styling

Quotes from the source paper look distinct from course prose so the learner always knows what's cited. Fraunces italic, warm surface, left accent rule.

```css
.paper-quote {
  font-family: var(--font-display);
  font-style: italic;
  font-size: var(--text-lg);
  line-height: var(--leading-snug);
  background: var(--color-surface-quote);
  border-left: 3px solid var(--color-accent-muted);
  padding: var(--space-5) var(--space-6);
  margin: var(--space-8) 0;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}
.paper-quote cite {
  display: block;
  font-family: var(--font-body);
  font-style: normal;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: var(--space-3);
}
```

**Attribution rule.** Every quote needs a `<cite>`. If you don't know the page reference, write a section name ("Section 4, Executive Summary"). Never leave a quote uncited.

---

## Screen TL;DR

The most visible element on a screen. One sentence, Fraunces italic, accent-tinted gradient background, thick accent left rule. Placed immediately after `<section class="screen">`, before the `.screen-heading`.

```css
.screen-tldr {
  font-family: var(--font-display);
  font-style: italic;
  font-size: var(--text-xl);
  line-height: var(--leading-snug);
  padding: var(--space-4) 0 var(--space-4) var(--space-5);
  border-left: 4px solid var(--color-accent);
  background: linear-gradient(90deg, var(--color-accent-light) 0%, transparent 70%);
  margin-bottom: var(--space-8);
}
```

**Rules.** One sentence — hard cap. Plain English. States the insight, not the topic. "The CEO wasn't deceived — the CEO was optimizing for the wrong scoreboard" ✓. "This screen discusses the CEO's decision-making" ✗.

### Bolded load-bearing words

```css
.screen p strong {
  background: linear-gradient(180deg, transparent 55%, rgba(217, 79, 48, 0.18) 55%);
  padding: 0 2px;
  font-weight: 600;
}
```

A yellow marker-highlight behind `<strong>` text inside `.screen p`. The skimmer's eye catches the highlighted fragments first. If the highlighted words don't reconstruct the argument, rebold.

---

## Responsive Breakpoints

**Tablet (≤ 768px):**
- Heading scales reduce one step
- Nav title hidden; nav dots right-aligned
- Decision-fork branches stack vertically
- Stakeholder network shifts to 1:1 aspect ratio, max 440px height
- Recap rail hidden (too much screen real estate)
- Quote translation + perspective switcher content reflow

**Mobile (≤ 480px):**
- Further scale reduction on headings
- Module padding reduced
- Network node labels shrink
- Pattern match card padding reduced

These are handled in `styles.css` under `@media (max-width: 768px)` and `@media (max-width: 480px)`. Do not override with per-course tweaks — the defaults are tuned.

---

## Atmospheric Background & Scrollbar

```css
body {
  background: var(--color-bg);
  background-image: radial-gradient(
    ellipse at 20% 50%,
    rgba(217, 79, 48, 0.035) 0%,
    transparent 55%
  );
}
```

A faint 3.5%-opacity accent radial glow anchored at the upper-left, fading into transparent. Adds warmth without announcing itself. **Note:** this uses the vermillion RGB (217, 79, 48) hard-coded. When a course uses a non-vermillion accent, the glow stays vermillion — this is intentional (a subtle warmth that doesn't compete with the primary accent). If that reads wrong for a specific course, override in `_base.html`'s inline style with the course's actual accent RGB.

### Scrollbar

```css
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-border); border-radius: var(--radius-full); }
::-webkit-scrollbar-thumb:hover { background: var(--color-text-muted); }
```

Thin, warm, unobtrusive. Matches paper aesthetic.

### Scroll snap

```css
html {
  scroll-snap-type: y proximity;   /* NEVER mandatory */
  scroll-behavior: smooth;
}
```

**Proximity, not mandatory.** Mandatory traps the reader mid-module when they're trying to read a dense section. Proximity gently suggests alignment at module boundaries without forcing it.

---

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
  .animate-in { opacity: 1; transform: none; }
}
```

When the OS reports reduced-motion preference, all animations effectively stop and `.animate-in` elements render in their final state immediately. Accessibility, not afterthought.

---

## A note on extending the system

When you need a new visual element:

1. **First check** if an existing interactive element in `references/interactive-elements.md` covers the need.
2. **Compose** from existing tokens — don't introduce new colors, new spacings, or new font sizes for a one-off.
3. **If truly new**, the token goes in `styles.css` under the right section, and this file gets updated. Don't inline per-course.

The point of the design system is coherence. Courses should feel like a family, not one-off websites that happen to use the same fonts.
