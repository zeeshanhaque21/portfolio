# Handoff — Zeeshan Haque, Personal Site

## Overview
A single-page personal site for Zeeshan Haque (Founder, Leka AI; ex-AMD, ex-Google).
Editorial typographic style. Five anchored sections, plus a sticky header and a tweaks panel for runtime theming.

Anchored sections, in order:
1. **Hero** (`#top`) — name, headline pills, intro copy, portrait, "Currently / Past lives / Languages" sidebar, and a Grand-Canyon banner figure
2. **§01 Selected work** (`#work`) — expandable timeline of 9 roles
3. **§02 Projects & problems** (`#projects`) — 6 cards, each with an abstract SVG mark
4. **§03 Reading room** (`#reading`) — 9 curated sources, filterable by cadence
5. **§04 Writing & portfolio** (`#writing`) — 3 publications, 4 "notes to self", and a Musings list of planned Medium posts
6. **§05 Contact** (`#contact`) — open-for-work statement + email/LinkedIn rows

---

## About the design files

The files in this bundle are **design references created in HTML** — a working prototype showing intended look, copy, and behaviour. They are **not production code to ship as-is.**

The task is to recreate these designs in the target codebase's existing environment (Next.js, Astro, plain HTML, etc.) using its established patterns. If there is no codebase yet, **Next.js (App Router) with Tailwind** is a reasonable default for a personal site of this shape — but any setup that produces a single static page is fine. The site is fully static; no backend needed.

## Fidelity

**High-fidelity (hifi).** Final colours, spacing, typography, copy, and component behaviour are all decided. Reproduce pixel-faithfully unless the target codebase's design system explicitly diverges (e.g. a different default sans-serif). Microinteractions described below should be matched.

---

## Files in this bundle

| File | Role |
|---|---|
| `index.html` | Shell. Loads fonts, React 18 + Babel standalone, all JSX bundles. |
| `bundle.jsx` | Concatenation of `data.jsx`, `marks.jsx`, `sections.jsx`, `app.jsx` (Babel-standalone can't reliably parallel-load four separate `text/babel src=` files, so they were merged at build time). |
| `data.jsx` | Source content: `ROLES`, `PROJECTS`, `READING`, `PUBLICATIONS`, `NOTES`, `MUSINGS`. **Single source of truth — port these arrays first.** |
| `sections.jsx` | All section components: `Header`, `Hero`, `Work`, `Projects`, `Reading`, `Writing`, `Musings`, `Contact`. |
| `marks.jsx` | Six hand-drawn abstract SVG marks for the project cards (`attn`, `pose`, `stack`, `seams`, `points`, `polygon`). |
| `app.jsx` | App shell + palette / typeset application + Tweaks-panel wiring. |
| `tweaks-panel.jsx` | Author-time theming UI (not user-facing — strip in production unless you want a theme picker). |
| `image-slot.js` | Drag-and-drop portrait component (prototype-only — replace with a normal `<img>` in production). |
| `portrait.jpg` | Profile photo (400×400). |
| `banner.jpg` | Grand-Canyon hero figure (~800×~180). |

---

## Design tokens

Tokens are CSS custom properties, defined in `index.html` (`:root`) and overwritten at runtime by the palette switcher in `app.jsx`. **Port the "Paper" palette as the canonical default.**

### Colour palettes

#### Paper (default)
```
--paper:   #f1ebdd   /* page background */
--ink:     #1a1612   /* primary text */
--ink-2:   #3d352c   /* secondary text / body paragraphs */
--ink-3:   #6e6356   /* tertiary text / mono kickers */
--rule:    rgba(26,22,18,0.15)  /* hairlines */
--accent:  #c2533a   /* burnt orange — links, accent dot, active nav */
--tint:    #e8dfca   /* warm fill for chips / pills */
--tint-2:  #dccfb3   /* darker tint, unused at the moment */
```

#### Carbon (dark)
```
--paper:#0f0d0b  --ink:#ece4d4  --ink-2:#c4bba8  --ink-3:#8a8170
--rule:rgba(236,228,212,0.15)  --accent:#e07a5f
--tint:#1c1814  --tint-2:#2a241d
```

#### Linen (cream + crimson)
```
--paper:#f7f2e8  --ink:#231d1d  --ink-2:#4a3c3c  --ink-3:#7a6968
--rule:rgba(35,29,29,0.15)  --accent:#8a2727
--tint:#ece2d0  --tint-2:#d8c9b3
```

#### Slate (cool grey + teal)
```
--paper:#eef0ee  --ink:#152025  --ink-2:#37454c  --ink-3:#6a7780
--rule:rgba(21,32,37,0.15)  --accent:#2e6f6a
--tint:#dde2e0  --tint-2:#c5cdca
```

### Typography

Three Google Fonts, three roles:
- `--serif: "Newsreader", ui-serif, Georgia, serif` — display, headlines, blockquotes
- `--sans:  "Geist", ui-sans-serif, system-ui, sans-serif` — body, UI
- `--mono:  "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — kickers, labels, meta

Body sets `font-size: 15px; line-height: 1.55; font-weight: 400; letter-spacing: -0.005em` on `body`.

### Spacing & rhythm

- Container: `max-width: 1080px; padding: 0 32px; margin: 0 auto`
- Section vertical padding: `96px 0 80px`
- Sections separated by `1px solid var(--rule)` (top border per section)
- Section header pattern: 2-column grid `120px 1fr`, 32px gap, baseline-aligned — left column is a mono kicker (e.g. `§ 01 · SELECTED WORK`), right column is a serif h2

### Type sizes (in use)

| Use | Size | Family | Weight |
|---|---|---|---|
| Hero name | `clamp(60px, 9.6vw, 132px)`, lh 0.94, ls -0.035em | serif | 350 |
| Section h2 | `clamp(34px, 4.6vw, 56px)`, lh 1.04, ls -0.02em | serif | 400 |
| Subsection h3 ("Musings", hero italic) | `clamp(22px, 2.4vw, 30px)` to `clamp(28px, 3.4vw, 40px)` | serif | 400–500 |
| Project / reading card title | 24–28px | serif | 500 |
| Body | 14.5–17px, lh 1.55–1.65 | sans | 400 |
| Mono kicker | 10.5–12px, ls 0.04–0.14em, uppercase | mono | 400–500 |

### Other tokens

- Hairline: `1px solid var(--rule)`
- Dashed hairline (contact rows, reading-card "saved" divider): `1px dashed var(--rule)`
- Pill / chip: `padding: 3px 8px; border: 1px solid var(--rule); border-radius: 999px`
- Accent dot (header logo): 8px circle, background `var(--accent)`, with a 3px halo via `box-shadow: 0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent)`
- Tweaks-panel transparency uses `color-mix(in oklab, var(--tint) 60%, var(--paper))` for soft fills — replicate the pattern when adding new surfaces.

---

## Screen-by-screen spec

### Sticky header
- **Markup**: full-width, height 52px, `position: sticky; top: 0; z-index: 50`
- **Background**: `color-mix(in oklab, var(--paper) 88%, transparent)` with `backdrop-filter: blur(10px)`
- **Bottom border**: hairline
- **Left**: accent dot + mono wordmark `zeeshan.haque`, 12px, weight 500
- **Right**: nav links — `work / projects / reading / writing / contact`, mono 11.5px, ls 0.04em, lowercase
- **Active state**: text colour `var(--ink)` and 1px bottom border `var(--accent)`. Detected via `IntersectionObserver` with `rootMargin: "-45% 0px -50% 0px"` — fires when ~45% from top is the section the user is "on".
- **Hover**: same colour transition (0.15s).

### Hero (`#top`)
- Padding: `72px 0`
- Top kicker: mono pill list with `/` separators (in `var(--rule)` colour): **Founder / Computer Vision / Cloud Infrastructure / Ex-AMD / Ex-Google**, 11px, 0.14em letter-spacing, uppercase, `var(--ink-3)`.
- **Name**: "Zeeshan Haque" + a period in `var(--accent)`. Serif, weight 350.
- **Subtitle**: italic serif, `clamp(22px, 2.4vw, 30px)`, lh 1.3, `var(--ink-2)`, max-width 820px.
- **Two-column grid** below subtitle: `minmax(0,1.4fr) minmax(0,1fr)`, 56px gap, start-aligned.
  - **Left**: two body paragraphs, 17px / lh 1.65, max-width ~56ch.
  - **Right (`<aside>`)**: 1px left border, 28px left padding. Contains in order:
    1. **Portrait** — `<image-slot>` filled with `portrait.jpg`, wrapped in `position: relative; width: 100%; max-width: 260px; aspect-ratio: 1 / 1` so it stays a perfect circle at any width. **In production** replace with `<img src="portrait.jpg" alt="Zeeshan Haque" class="rounded-full aspect-square w-full max-w-[260px] mx-auto" />`.
    2. Hairline.
    3. **"Currently"** block — mono uppercase label + 3-row list with `→` arrows in accent.
    4. Hairline.
    5. **"Past lives"** — mono label + two-line mono caption.
    6. Hairline.
    7. **"Languages"** — mono label + mono caption.
- **Banner figure** below grid, 84px margin-top: `banner.jpg`, full width, `height: clamp(180px, 24vw, 320px)`, `object-fit: cover`, `filter: saturate(0.92) contrast(1.02)`. Caption is a mono row, justified: left `"Fig. 01 · The Grand Canyon, South Rim"`, right `"Where I think best."`.

### §01 Work (`#work`)
- Each role is a button: full width, grid `120px 1fr auto`, 32px gap, baseline-aligned, 22px vertical padding, top hairline.
- **Year column**: mono, 12px, `var(--ink-3)` — e.g. `2025 — 2026`.
- **Centre**: company (serif 26px, 500, ls -0.015em) + role (sans 14px, `var(--ink-3)`) + location (mono 11px, `var(--ink-3)`) on a single baseline row with 14px gap, wrap-friendly.
- **Right**: a `+` glyph in mono 18px. Rotates 45° (i.e. becomes ×) when row is expanded.
- **Expanded body**: animated grid-rows trick (`gridTemplateRows: isOpen ? "1fr" : "0fr"`, `transition: grid-template-rows .35s ease, opacity .25s`). Body contains:
  - Bulleted notes (custom em-dash bullets in accent), 15.5px / lh 1.55 / max-width 62ch.
  - Stack chips (mono pill row).
- **Initial open state**: first three rows open by default (`new Set([0,1,2])`).
- **Bottom rule**: closing hairline after the last row.

Data — see `ROLES` in `data.jsx`. Nine entries, Leka AI → Samsung. (Note: AMD's date range overlaps Mynatek; both are listed because they did, in fact, overlap.)

### §02 Projects (`#projects`)
- 2-column grid, `1px` gap, with outer `1px solid var(--rule)` border — the gap itself shows the background `var(--rule)` to create a hairline grid.
- Each card: `var(--paper)` background, 32px padding, min-height 360px, flex column 18px gap.
- **Top row**: kicker `P/01 · WHERE · YEAR` (mono 11px uppercase) on the left; accent-coloured SVG mark on the right (64px). Marks live in `marks.jsx`.
- **Title**: serif 28px, weight 500.
- **Blurb**: sans 14.5px, `var(--ink-2)`.
- **Tag row** at the bottom (auto margin-top): mono hashtags in `var(--ink-3)`, 10.5px.

Marks reproduce as small inline SVGs (96×96, `viewBox="0 0 96 96"`, `fill="none"`, stroke = currentColor). They are decorative — feel free to reimplement in your icon system, but preserve the asymmetry (each project has its own).

Data — see `PROJECTS` in `data.jsx`. Six entries.

### §03 Reading (`#reading`)
- **Header** (same 2-col pattern): mono "FILTER" + a pill-group of four filters (`all`, `daily`, `weekly`, `deep-dives`). The active pill is solid `var(--ink)` background, `var(--paper)` text; inactive is transparent with `var(--ink-2)` text. Container has a tinted background `color-mix(in oklab, var(--tint) 60%, var(--paper))`, 1px rule border, fully rounded, 4px inner padding.
- **Filter logic** (see `buckets` in `Reading`):
  - `daily` → Hacker News, GitHub feed, Deep Research
  - `weekly` → Indie Hackers, HackerNoon, InterviewBit
  - `deep-dives` → Algomaster, System Design One, Hello Interview
- **Card grid**: 2 columns, hairlines between cells (right border on left column, bottom border everywhere). Each card is an `<a>` to the source URL (new tab), 26px / 28px padding, flex column 12px gap.
  - Source name (serif 24px, 500) + `↗` glyph (mono 11px) on right
  - Host string in mono 11px, `var(--ink-3)`
  - "Why" paragraph (sans 14px, lh 1.55, `var(--ink-2)`)
  - "CADENCE · …" footer pushed to bottom (mt-auto), mono 10.5px uppercase
  - If `saved.length > 0`, a dashed-rule list below with `[KIND]` mono prefix + title — these are illustrative bookmarks, swap when real ones exist.
  - Hover: card background `color-mix(in oklab, var(--tint) 40%, transparent)`.
- **Bottom credit**: italic mono note crediting Sahirullah's article ("7 Websites I Visit Every Day as a 9–5 Software Engineer", Nov 2025) — this is the article that seeded the list.

Data — see `READING` in `data.jsx`. Nine sources.

### §04 Writing & portfolio (`#writing`)

#### Top half — two columns, 56px gap
**Publications (left)**: mono kicker, then an ordered list of three. Each row is a 3-col grid `48px 1fr 64px`, 12px gap, with a top hairline. Index in mono (`01`, `02`, `03`), title in serif 18px, venue in mono 11px under it, year right-aligned.

**Notes to self (right)**: mono kicker, then four serif italic 19px quotes. Each quote prefixed with its index in mono accent. Top hairline between each. Quotes are first-person engineering aphorisms — see `NOTES`.

#### Bottom half — Musings (88px margin-top)
- **Header row**: same 2-col `1fr 1.2fr` baseline grid.
  - Left: mono kicker `MUSINGS · COMING TO MEDIUM` + serif h3 (`clamp(28px, 3.4vw, 40px)`): "Pieces I've been sketching at the edges of notebooks."
  - Right: 15.5px sans paragraph explaining the list is a working set of essays he intends to publish.
- **List**: ordered, full-bleed hairlines top and bottom of each row.
  - Row grid: `56px minmax(0,1.4fr) minmax(0,1fr) 90px 32px`, 24px gap, baseline aligned, 22px vertical padding.
  - Column 1: `M/01` mono index, 11px.
  - Column 2: serif title (21px, 500) + mono hashtag chips beneath.
  - Column 3: blurb (sans 13.5px, lh 1.55, `var(--ink-2)`).
  - Column 4: status pill (status colour + 6px dot) on top, "12 min read" beneath, both mono 10.5px uppercase 0.08em ls.
  - Column 5: `↗` glyph, right-aligned.
  - **Hover**: row background `color-mix(in oklab, var(--tint) 35%, transparent)`, AND row gets 12px horizontal padding so the content inset gracefully. (Transition 0.15s background, 0.2s padding.)
  - **Status colours**: drafting = `var(--accent)`, outlining = `var(--ink-2)`, planned = `var(--ink-3)`.
- **Footer**: mono 11px line on the right with mailto link styled as `a.link`.

Data — see `PUBLICATIONS`, `NOTES`, `MUSINGS` in `data.jsx`. Three / four / six entries.

### §05 Contact (`#contact`)
- Standard section header.
- **Body**: 2-col grid `1.2fr 1fr`, 56px gap.
  - Left: serif 22px / lh 1.45 paragraph, `var(--ink-2)`, 44ch max, "open-for-work" framing.
  - Right: a stack of 4 mono rows (`Row` component): each is a 2-col grid `80px 1fr`, 16px gap, 10px vertical padding, dashed-rule bottom. Label is uppercase mono 10.5px / 0.08em ls; value is 13px ink. `email` and `linkedin` rows have anchors with the `.link` underline class.
- **Footer band**: 84px margin-top, top hairline, 24px top padding, mono row justified — left: `© Zeeshan Haque · MMXXVI`, right: `Hand-built · No template · No tracker`.

### Tweaks panel (prototype-only)
A bottom-right floating panel with three controls. **Drop this in production** unless you intend to ship a user-facing theme picker. The palette/typeset/accent state can persist via `localStorage` if you keep it.

---

## Interactions & behaviour

- **Nav scroll-spy** — `IntersectionObserver` on the five section IDs; rootMargin `-45% 0px -50% 0px`. The intersecting section is "active".
- **Work timeline accordion** — click a row to toggle. `+` rotates 45° via CSS transform. Expansion animates via `grid-template-rows: 0fr → 1fr` + opacity 0 → 1.
- **Reading filter** — pure React state; renders the visible subset based on `buckets`.
- **Musings row hover** — background fade + horizontal padding inset.
- **Reading card hover** — background tint.
- **Portrait** — drag-and-drop replace via `<image-slot>` web component (prototype convenience). In production, render a normal `<img>`.
- **Smooth scroll** — relies on `scroll-behavior: smooth` on the document; add `html { scroll-behavior: smooth; }` if your reset removes it.

---

## State management

The site is essentially static. Only three pieces of UI state exist:

| Component | State | Notes |
|---|---|---|
| `Header` | `active: string` | The currently intersecting section ID. Set by the observer. |
| `Work` | `open: Set<number>` | Indices of expanded role rows. Init `{0, 1, 2}`. |
| `Reading` | `filter: "all"\|"daily"\|"weekly"\|"deep-dives"` | Init `"all"`. |

No data fetching. No backend.

---

## Assets

- `portrait.jpg` (uploaded by Zeeshan — 400×400 cropped headshot).
- `banner.jpg` (uploaded by Zeeshan — South Rim of the Grand Canyon, ~800×200 panorama).
- All other visuals (project marks, accent dot, hairlines, pills) are inline SVG / CSS.
- Fonts: **Newsreader**, **Geist**, **JetBrains Mono** — all from Google Fonts. Pinned import string is at the top of `index.html`.

---

## Implementation notes for a production rewrite

- **Framework**: Next.js App Router or Astro both work. Astro is the lighter choice for a static personal site (zero React runtime on the client). If you keep the work-row accordion and reading filter, use an Astro Island or a tiny React/Preact island just for those two; the rest is static.
- **Replace `bundle.jsx`** with proper module imports. The bundling-as-concatenation was a workaround for `babel-standalone` not handling parallel `text/babel src=` loads — irrelevant once you have a real build step.
- **Replace `<image-slot>`** with `<img src="/portrait.jpg" alt="Zeeshan Haque" />`. The component is a prototype affordance only.
- **Strip the Tweaks panel** unless you want a public theme switcher. If you keep it, persist choice in `localStorage` and read it before first paint to avoid theme flash.
- **Section anchors** must keep their IDs (`top`, `work`, `projects`, `reading`, `writing`, `contact`) — the header navigation depends on them.
- **Accessibility**: add `aria-current="true"` to the active nav link; the role-row buttons should keep `<button>` semantics (they already do); the figure caption is inside `<figcaption>` already; image-slot replacement should have descriptive alt text.
- **SEO**: add `<meta name="description">`, OG tags, and a JSON-LD `Person` schema with sameAs to LinkedIn. None of these are in the prototype.
