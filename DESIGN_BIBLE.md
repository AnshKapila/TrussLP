# TRUSS Design Guideline Bible
**Reference Architecture:** End-to-End Study of `https://confarex.framer.website/` (14 full-viewport desktop captures, live DOM/CSS token audit, gradient & breakpoint extraction)  
**Target Product:** TRUSS — Built for India's Live Events Community (7-page static HTML/CSS/JS site)  
**Primary Brand Color:** Signal Red (`#ff1e10` / `#c81e1e`) anchored on Pure Obsidian (`#0a0a0a`) and Crisp Editorial White (`#ffffff`)

> **Usage Rule:** This file is the single source of truth for redesigning TRUSS. Every color, font size, tracking value, hairline, gradient, component anatomy, animation curve, and page section below must be followed strictly during the redesign. **Never change TRUSS's 7-page sitemap or URLs.**

---

## 1. Design Philosophy & Visual Posture

Confarex's power comes from **Swiss Brutalist-Editorial Event Architecture**: high-fashion poster typography colliding with razor-sharp architectural grid dividers and dramatic red-to-obsidian stage lighting.

### Core Visual Laws
1. **Monumental Medium-Weight Typography (`500`, Not Heavy Bold):** Unlike generic landing pages that shout with `700/800` weight headlines, this system achieves authority through **massive scale (`64px` to `136px`)**, **Medium weight (`500`)**, **compressed line-height (`0.90` to `1.00`)**, and **aggressive negative tracking (`-0.045em` to `-0.055em`)**.
2. **Binary Geometry (`0px` vs `100px` Only):** Every structural container, image frame, card, mosaic tile, and split panel has **strictly `0px` border-radius** (sharp architectural edges). Only interactive capsules (buttons, nav pills, metadata chips) use **`100px` pill radius**, and icon toggles (`+`, scroll-to-top) use **`50%` circles**. *(Sole exception: TRUSS phone hardware frames keep realistic `28px` device bezels.)*
3. **Zero Drop Shadows (`box-shadow: none`):** Depth never comes from muddy shadows. Hierarchy is constructed purely through:
   - Full-bleed surface polarity shifts (`#0a0a0a` Obsidian → `#ffffff` White → `#f4f4f2` Warm Stone → `#ff1e10` Signal Red).
   - Razor-thin `1px` architectural hairlines (`rgba(10, 10, 10, 0.12)` on light, `rgba(255, 255, 255, 0.18)` on dark).
   - Stage-lit red-to-obsidian directional gradients.
4. **Signature Kinetic Motifs:**
   - **Wordmark Target Rule:** `TRUSS ──── ○` (brand wordmark followed by a crisp hairline and hollow target ring).
   - **Line-to-Dot Arrow (`──●`):** Every primary and secondary pill button replaces generic chevron icons with a thin horizontal line ending in a solid dot that elongates on hover.
   - **Top-Left Red Accent Bar (`24px × 2px`):** Sits directly beneath portrait/feature media above the title.
   - **Ghost Watermark Typography (`#e9e9e9`):** Giant `104px–128px` light-gray index words and dates layered on pure white surfaces to create editorial depth without visual noise.

---

## 2. Color System (Confarex Audit → TRUSS Red-Primary Remapping)

### 2.1 Strict Palette Substitution Rule
Confarex uses **Signal Red (`#ff1e10`)** as its atmospheric identity color and Acid Yellow (`#f4e52c`) as a secondary button highlight. **Per TRUSS's brand requirement ("red as the primary color as right now"), Acid Yellow (`#f4e52c`) is completely eliminated.** Every yellow button, highlight headline, and bullet dot in Confarex is remapped to **TRUSS Signal Red (`#ff1e10`)**, **Crimson Red (`#c81e1e`)**, or **High-Contrast White/Obsidian inversion**.

### 2.2 Master CSS Custom Properties (`assets/css/tokens.css`)

| Semantic Role | Confarex Original Token | TRUSS Remapped Hex / Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| **Primary Signal Red** | `--token-LOS_XeOxj` (`#ff1e10`) | `--color-red-signal: #ff1e10` | Full-bleed red blocks, primary CTAs on dark, red accent bars, indicator dots, red washes |
| **Primary Accessible Red** | — | `--color-red-brand: #c81e1e` | Text accents on white/light surfaces (WCAG AA `5.87:1` on `#ffffff`), active tags |
| **Deep Crimson Hover** | `--token-vbJ0cLIkD` (`#b30f08`) | `--color-red-deep: #b30f08` | Hover fill for red buttons, deep gradient mid-stops |
| **Crimson Shadow Stop** | — | `--color-red-shadow: #6e0a06` | Dark gradient base washes (`#0a0a0a` → `#6e0a06` / `#960c06`) |
| **Pure Obsidian Canvas** | `--token-hLm9l962S` (`#0a0a0a`) | `--color-obsidian: #0a0a0a` | Sticky header, dark hero base, speaker/feature showcase, photo mosaic, dark buttons on light |
| **Dark Elevated Surface** | `--token-tb5Ibq54f` (`#141414`) | `--color-obsidian-elevated: #141414` | Dark cards, hover drawers, form inputs on dark |
| **Pure Editorial White** | `--token-wQra3WsuA` (`#ffffff`) | `--color-white: #ffffff` | Editorial interludes, Process/How It Works, FAQ, crisp contrast cards |
| **Warm Architectural Stone** | `--token-thAfdAfZq` (`#f4f4f2`) | `--color-stone: #f4f4f2` | Partner/Ecosystem grid, subtle light-surface alternation, Community collage canvas |
| **Ghost Display Gray** | `--token-lrVimy56n` (`#e9e9e9`) | `--color-ghost: #e9e9e9` | Giant `104px–128px` background watermark numerals/index words on white |
| **Muted Ink on Light** | `--token-DTFi_ap7y` (`#6e6e6e`) | `--color-muted-light: #595959` | Body captions & metadata on `#ffffff` / `#f4f4f2` (darkened slightly from `#6e6e6e` to ensure `7.0:1` WCAG AAA/AA readability) |
| **Muted Ink on Dark** | `--token-QWDzSL6wJ` (`#ffffff9e`) | `--color-muted-dark: rgba(255, 255, 255, 0.72)` | Secondary copy on `#0a0a0a` (boosted slightly from `0.62` for clean accessibility) |
| **Hairline on Light** | `--token-az9wdSzIy` (`#0a0a0a1f`) | `--color-hairline-light: rgba(10, 10, 10, 0.12)` | All `1px` rules, FAQ dividers, card borders on white/stone |
| **Hairline on Dark** | `--token-MKUCV8znA` (`#ffffff2e`) | `--color-hairline-dark: rgba(255, 255, 255, 0.18)` | Header nav pill borders, hero metadata dividers, footer column dividers |
| **Secondary Yellow (Removed)** | `--token-ow07HDLjN` (`#f4e52c`) | **REMOVED — NEVER USE** | Replaced by `#ff1e10` + `#ffffff` text on dark, `#0a0a0a` + `#ffffff` text on red/white |

### 2.3 Signature Confarex Gradient Formulas (Exact Extracted CSS)
These 6 verified gradients define the unmistakable stage-lit atmosphere:

```css
/* 1. Hero & Footer Full-Bleed Left-to-Right Red-to-Obsidian Wash */
--grad-hero-wash: linear-gradient(
  90deg,
  #ff1e10 0%,
  rgba(232, 24, 12, 0.92) 30%,
  rgba(140, 10, 6, 0.55) 58%,
  rgba(10, 10, 10, 0.30) 78%,
  rgba(10, 10, 10, 0.80) 100%
);

/* 2. Subpage Hero Horizontal Wash (Mobile App, Community, Contact, Legal) */
--grad-subpage-wash: linear-gradient(
  90deg,
  #ff1e10 0%,
  rgba(225, 22, 12, 0.90) 34%,
  rgba(120, 10, 6, 0.55) 64%,
  rgba(10, 10, 10, 0.85) 100%
);

/* 3. Monumental Split Statement Band (Obsidian descending into Deep Crimson) */
--grad-dark-to-crimson: linear-gradient(180deg, #0a0a0a 0%, #1a0604 55%, #6e0a06 100%);

/* 4. Comparison / Proof / Tickets Atmospheric Band */
--grad-crimson-stage: linear-gradient(180deg, #0a0a0a 0%, #2a0604 45%, #960c06 100%);

/* 5. Featured Signal-Red Card Surface */
--grad-red-card: linear-gradient(160deg, #ff1e10 0%, #cd140a 55%, #780a06 100%);

/* 6. Photo Vignettes (Portrait & Final CTA Crowd Backdrop) */
--grad-photo-bottom: linear-gradient(180deg, rgba(10, 10, 10, 0) 55%, rgba(10, 10, 10, 0.65) 100%);
--grad-cta-radial: radial-gradient(70% 80% at 50% 50%, rgba(10, 10, 10, 0.55) 0%, rgba(10, 10, 10, 0.92) 100%);
```

### 2.4 WCAG AA Contrast Verification Matrix
- `#ffffff` on `#0a0a0a` → `19.8:1` (AAA)
- `#ffffff` on `#c81e1e` (Red buttons/blocks with body text) → `5.87:1` (AA Normal & Large)
- `#ffffff` on `#ff1e10` (Large Display `>=24px` or Bold `>=19px` + red fill blocks) → `4.1:1` (AA Large; for small `<=16px` labels inside solid red buttons, use `#c81e1e` or `#d4190e` so small white text always clears `>= 4.5:1` AA!)
- `#0a0a0a` on `#ffffff` → `19.8:1` (AAA)
- `#b91c1c` / `#c81e1e` eyebrow text on `#ffffff` → `5.87:1+` (AA)

---

## 3. Typography & Editorial Scale

### 3.1 Font Family Lock (Strict Compliance)
- **Approved Family:** `"Inter Display", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- **Google Fonts Load:** Load `Inter` weights `300, 400, 500, 600` (with optical sizing `opsz,wght@14..32,300..600` so `Inter` automatically renders with `Inter Display` tight geometric proportions at display sizes `>= 32px`!).
- **STRICTLY FORBIDDEN:** Never use `Menlo`, `Plus Jakarta Sans`, `Jakarta Sans`, or any serif/monospace fallback anywhere in CSS, HTML, or SVGs.

### 3.2 Complete Responsive Type Scale (Exact Confarex Measurements)

| Token | Role | Desktop (`>=1200px`) | Tablet (`810–1199px`) | Mobile (`<=809px`) | Weight | Line-Height | Letter-Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--type-hero` | Monumental Hero `H1` / Editorial Statement | `clamp(3.25rem, 8.2vw, 8.5rem)` (`136px` max) | `92px` | `52px–58px` | `500` | `0.90` | `-0.055em` |
| `--type-ghost` | Giant Ghost Watermark (`#e9e9e9`) | `clamp(4rem, 8.8vw, 8rem)` (`128px`) | `88px` | `54px` | `500` | `0.95` | `-0.05em` |
| `--type-index` | Giant Kinetic Index Row (`Keynotes` / Steps) | `clamp(3rem, 7.2vw, 6.5rem)` (`104px`) | `72px` | `44px` | `500` | `0.95` | `-0.05em` |
| `--type-cta` | Pre-Footer CTA & Subpage `H1` / Step Header | `clamp(2.875rem, 6.4vw, 5.75rem)` (`92px`) | `68px` | `46px` | `500` | `0.95` | `-0.05em` |
| `--type-stat` | Oversized Metric / Price Numerals | `clamp(3rem, 5.5vw, 5rem)` (`80px`) | `64px` | `48px` | `300` | `1.00` | `-0.04em` |
| `--type-h2` | Standard Section Heading `H2` | `clamp(2.375rem, 4.4vw, 4rem)` (`64px`) | `50px` | `38px` | `500` | `1.00` | `-0.045em` |
| `--type-h3` | Feature Card / Row / Panel Title `H3` | `clamp(1.56rem, 2.2vw, 2rem)` (`32px`) | `28px` | `25px` | `500` | `1.08` | `-0.035em` |
| `--type-h4` | Portrait Name / FAQ Question / Subhead `H4` | `21px` | `21px` | `19px` | `500` | `1.20` | `-0.02em` |
| `--type-lead` | Hero & Section Lead Copy | `18px–19px` | `17px` | `16px` | `400` | `1.45` | `-0.01em` |
| `--type-body` | Standard Body & Card Detail | `16px` | `15px` | `15px` | `400` | `1.55` | `0em` |
| `--type-btn` | Pill Button & Nav Pill Text | `14px` | `14px` | `14px` | `500` | `1.00` | `-0.01em` |
| `--type-micro` | Eyebrow / Category / Metadata Strip | `11px–12px` | `11px` | `11px` | `500` | `1.30` | `+0.08em` (`uppercase`) |

### 3.3 Copywriting & Punctuation Rules for TRUSS
- **Zero Em Dashes (`—` / `&mdash;`):** Confarex uses `Oct 22—23` in places; TRUSS strictly bans all em dashes across every page, heading, badge, meta tag, and FAQ. Use `to`, `:`, `/`, `·` (middot), or commas instead.
- **Middot Lists:** Metadata strips and discipline tickers use ` · ` (space-middot-space) in `11px` uppercase (`ANCHORING · STAGE DESIGN · PRODUCTION · WEDDING PLANNING`).
- **Period-Terminated Editorial Headlines:** Notice how Confarex ends monumental headlines with crisp periods (`The next era of intelligence starts here.`, `Good questions start here.`, `Ideas are better when shared.`). Adopt this assertive Swiss editorial cadence for TRUSS headlines.

---

## 4. Layout Grid, Breakpoints & Surface Cadence

### 4.1 Responsive Breakpoints (Exact Confarex Thresholds)
- **Desktop:** `>= 1200px` (12-column grid, container max-width `1280px`, outer horizontal gutter `40px`, section vertical padding `120px` standard / `160px` monumental).
- **Tablet:** `810px – 1199px` (container `100%`, outer gutter `32px`, section padding `88px–96px`).
- **Mobile:** `<= 809px` (single-column stack, outer gutter `20px`, section padding `56px–64px`, sticky header height `64px`).

### 4.2 Container Width Tiers
- `--container-wide: 1280px` — Main page grid (Header, Hero, Feature Grids, Photo Mosaic, Footer inner alignment).
- `--container-editorial: 980px` — Centered comparison cards, narrow editorial highlights.
- `--container-prose: 720px` — Legal pages (`privacy.html`, `terms.html`, `delete-account.html`) and Contact form column.

### 4.3 Full-Bleed Surface Polarity Rhythm
Never stack two identically styled dark or identically styled light sections back-to-back without a dramatic surface or gradient break. Confarex alternates bands like an exhibition catalog:
1. **Announcement Bar:** Solid `#ff1e10` (`36px` tall)
2. **Sticky Header:** Solid `#0a0a0a` (`76px` tall, bottom `1px` hairline)
3. **Hero:** Full-bleed atmospheric photo + `--grad-hero-wash` (`#ff1e10` → `#0a0a0a`)
4. **Editorial Interlude:** Pure `#ffffff` with giant `#e9e9e9` ghost type
5. **Monumental Statement / Feature Showcase:** `--grad-dark-to-crimson` (`#0a0a0a` → `#6e0a06`)
6. **50/50 Color-Blocked Split:** Solid `#ff1e10` left half + full-bleed event photo right half
7. **Showcase / Portrait Cards:** Pure `#0a0a0a`
8. **Kinetic Process / Programme Index:** Pure `#ffffff`
9. **Comparison / Highlights / Proof:** `--grad-crimson-stage` (`#0a0a0a` → `#960c06`)
10. **Ecosystem / Roles Grid:** Warm Stone `#f4f4f2` with crisp `#ffffff` sharp tiles
11. **Community Photo Mosaic:** Pure `#0a0a0a`
12. **Sticky 2-Column FAQ:** Pure `#ffffff`
13. **Monumental Pre-Footer CTA:** Full-bleed crowd photography + `--grad-cta-radial`
14. **3-Column Architectural Footer:** Full-bleed `--grad-hero-wash` (`#ff1e10` left → `#0a0a0a` right)

---

## 5. Complete Component Library Anatomy

### 5.1 Top Announcement Utility Strip
- **Geometry:** Full-bleed `100%` width, height `36px` (`padding: 9px 16px`), background `#c81e1e` / `#ff1e10`.
- **Content:** Single centered line (`12px` Medium, `#ffffff`), e.g. `TRUSS Mobile App is live across India · Download for Android & iOS` with an underlined inline link (`text-underline-offset: 3px`).

### 5.2 Sticky 3-Zone Header (`76px` Desktop / `64px` Mobile)
- **Surface:** `background: rgba(10, 10, 10, 0.94); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255, 255, 255, 0.14); position: sticky; top: 0; z-index: 40;`
- **Left Zone (Brand Signature):** Bold `TRUSS` wordmark (`18px`, `600`, tracking `0.06em`, `#ffffff`) + `28px` horizontal `1px` white line (`rgba(255,255,255,0.65)`) + `8px` hollow ring with `2px` red center dot (`TRUSS ──── ○`).
- **Center Zone (Pill Navigation Cluster):** Inline flex row (`gap: 6px`). Each link (`Home`, `Mobile App`, `Community`, `Contact`) is a sleek pill:
  - `padding: 9px 16px`, `border-radius: 100px`, `border: 1px solid rgba(255, 255, 255, 0.18)`, `font-size: 13px`, `color: rgba(255, 255, 255, 0.86)`.
  - Hover / Active (`aria-current="page"`): `border-color: #ff1e10; background: rgba(255, 30, 16, 0.14); color: #ffffff`.
- **Right Zone (Primary Pill CTA):** Solid red pill (`Download App ──●`) or white pill on red surfaces.
- **Mobile (`<= 809px`):** Collapses center links into a crisp `40px` circular menu toggle (`border: 1px solid rgba(255,255,255,0.22)`) opening a full-height obsidian drawer with `32px` stacked hairline-separated links and bottom store download CTAs.

### 5.3 Signature `──●` Kinetic Pill Buttons
Every CTA across the entire website uses this unified capsule system (`border-radius: 100px`, `padding: 15px 20px 15px 24px`, `gap: 14px`, `font-size: 14px`, `font-weight: 500`):

- **Trailing Line-Dot Icon (`.btn-arrow-dot`):**
  - A `16px × 1.5px` horizontal bar ending in a `6px × 6px` solid circle.
  - **Hover Animation:** The bar smoothly elongates from `16px` to `26px` (`width` / `transform: scaleX()`), translating the dot right by `6px` with `cubic-bezier(0.16, 1, 0.3, 1)` over `280ms`.
- **4 Button Variants (Zero Yellow!):**
  1. **Primary Red (on Dark / Photo):** `bg: #d9190e` (`hover: #ff1e10`), `color: #ffffff`, line `#ffffff`, dot `#ffffff` (shifts to `scale(1.2)` on hover).
  2. **Primary Obsidian (on White / Stone / Red Card):** `bg: #0a0a0a` (`hover: #1f1f1f`), `color: #ffffff`, line `rgba(255,255,255,0.7)`, dot `#ff1e10` (signature crimson dot!).
  3. **Ghost Outlined on Dark:** `bg: rgba(255,255,255,0.04)`, `backdrop-filter: blur(8px)`, `border: 1px solid rgba(255,255,255,0.28)`, `color: #ffffff`, line `#ffffff`, dot `#ff1e10`. Hover: `border-color: #ffffff; bg: rgba(255,255,255,0.12)`.
  4. **Ghost Outlined on Light:** `bg: transparent`, `border: 1px solid rgba(10,10,10,0.20)`, `color: #0a0a0a`, line `#0a0a0a`, dot `#ff1e10`. Hover: `border-color: #0a0a0a; bg: #0a0a0a; color: #ffffff`.
- **Dual Store Badges (Google Play + Apple App Store):** Restyled as dark-obsidian or frosted-glass `100px` pills (`border: 1px solid rgba(255,255,255,0.24)`) housing the real `/assets/img/google-play-mark.svg` and `/assets/img/apple-store-mark.svg` icons alongside `Get it on Google Play` / `Download on the App Store` text, inheriting the same subtle lift and red-border hover highlight.

### 5.4 Full-Bleed Editorial Hero + Top & Bottom Hairline Metadata Strips
- **Canvas:** `min-height: min(92vh, 880px)`, full-bleed background event photography overlaid with `--grad-hero-wash` + cursor-led glassmorphic crimson glow layer.
- **Top Metadata Strip:** `border-bottom: 1px solid rgba(255,255,255,0.18)`, 3-column grid (`padding: 20px 0`):
  - Left: Region / Live Event Context (`INDIA'S LIVE EVENTS NETWORK · PAN-INDIA`)
  - Center: Red live indicator dot (`6px` solid `#ff1e10`) + core discipline count / tagline
  - Right: 2–3 compact `11px` uppercase tag pills (`PORTFOLIO` / `VERIFIED` / `CREW`)
- **Center Hero Stage:** 12-column asymmetric split:
  - Left (Cols 1–7): Massive `H1` (`clamp(3.25rem, 6.4vw, 6.25rem)`, `500`, `-0.05em`), concise 2-line lead copy (`rgba(255,255,255,0.82)`), primary pill CTA + Google Play & Apple App Store pills + Connect With Us ghost pill.
  - Right (Cols 8–12): Sleek interactive TRUSS Phone Mockup Frame displaying `/assets/img/app-mockup-portfolio.png` inside a subtle glassmorphic stage card (`border: 1px solid rgba(255,255,255,0.18)`, zero heavy shadow).
- **Bottom Hero Hairline Bar:** `border-top: 1px solid rgba(255,255,255,0.18)`, 3 equal columns separated by vertical `1px` hairlines showcasing TRUSS's core value pillars (never fabricated metrics; clean editorial specs or `[PLACEHOLDER]` where stats belong).

### 5.5 Monumental Editorial Interlude (White Canvas)
- **Top Hairline Caption Row:** `border-top: 1px solid rgba(10,10,10,0.12)`, left `21px` caption (`One profile`) and right `21px` caption (`Every live stage`).
- **Staggered Giant Headline:** Massive `104px–136px` black `500` two-line statement offset slightly right on line 2, paired with a `#e9e9e9` ghost watermark line + solid `14px` `#ff1e10` circle accent.
- **Asymmetric 2-Column Split Below:**
  - Left (`45%`): Row of crisp outlined tag pills (first pill solid `#ff1e10` with white text) + sharp editorial paragraph explaining the problem TRUSS solves + section CTA pill.
  - Right (`55%`): Two sharp-cornered (`0px`) square event photos side-by-side (`gap: 16px`), treated with subtle dark-red duotone contrast overlay that reveals full natural color on hover.

### 5.6 Sharp Portrait Cards with Hover-to-Open Details (Benefits: Portfolio / Verified / Crew)
Combines Confarex's 3-column dark portrait architecture with TRUSS's existing **hover-to-open card requirement**:
- **Section Canvas:** `#0a0a0a` Obsidian. Split header row: Left red micro eyebrow + `64px` white heading; Right brief subtitle + ghost pill CTA (`Download App ──●`).
- **3-Column Grid:** `grid-template-columns: repeat(3, 1fr); gap: 20px;` (1 column on mobile).
- **Card Anatomy (`0px` border-radius, full-bleed photo backdrop):**
  - Uses TRUSS's exact assigned images:
    - **Portfolio:** `/assets/aistudio/image_6222028b.png`
    - **Verified:** `/assets/aistudio/image_8d3ef895.png`
    - **Crew:** `/assets/aistudio/image_c15b45c0.png`
  - Tall `4:5` architectural frame (`min-height: 460px`), image scales `1.0 → 1.05` on hover (`520ms cubic-bezier(0.16, 1, 0.3, 1)`).
  - Bottom glassmorphic obsidian gradient veil (`linear-gradient(180deg, rgba(10,10,10,0.08) 0%, rgba(10,10,10,0.86) 62%, #0a0a0a 100%)`).
  - **Signature Confarex Accent Bar:** `24px × 2px` solid `#ff1e10` line sitting directly above the card title.
  - **Collapsed Default State (Rest):** Shows ONLY the `24px × 2px` red bar, card title (`32px`, `500`, `#ffffff`), and a single concise 1-line summary (`15px`, `rgba(255,255,255,0.75)`).
  - **Expanded Hover / Focus / Tap State:** Smooth CSS `grid-template-rows: 0fr → 1fr` + opacity reveal (`360ms`) opens the full detail copy, SEO-rich role tags (`ANCHORING · PRODUCTION · DESIGN`), and inline CTA without jarring layout shifts. Keyboard (`:focus-within`) and mobile tap-toggle remain 100% accessible.

### 5.7 Sticky Scroll-Progress Kinetic Process Index (How It Works — 3 Steps)
Merges Confarex's white-canvas `PROGRAMME INDEX` + `Day 01` editorial row layout with TRUSS's sticky scroll-driven loading bar:
- **Section Canvas:** Pure `#ffffff` with `border-top: 1px solid rgba(10,10,10,0.12)`.
- **Left Sticky Column (`40%`, `position: sticky; top: 108px`):**
  - Red micro eyebrow (`HOW IT WORKS`), `64px` black `500` heading, brief description, red-outlined step pills (`01 Profile` · `02 Verify` · `03 Connect`), **horizontal scroll-driven progress bar** (`height: 3px`, track `#e9e9e9`, active fill `#ff1e10` smoothly progressing `0% → 33% → 66% → 100%` through Steps 01, 02, 03 as the user scrolls), and solid obsidian CTA pill (`Download the App ──●`).
- **Right Kinetic Column (`60%`):**
  - Oversized `#e9e9e9` ghost index typography (`01`, `02`, `03` at `104px`) transitioning to `#0a0a0a` with a solid `12px` `#ff1e10` circle dot as each step activates during scroll!
  - Each of the 3 steps renders as a distinct, hairline-bordered (`1px solid rgba(10,10,10,0.12)`) architectural block below the progress indicator:
    - **Step 01:** Build your verified live-event portfolio (roles, shows, credits).
    - **Step 02:** Get discovered & book crews across cities and categories.
    - **Step 03:** Connect at the events you attend, share your work with the community, showcase your creative craft, find common ground for collaboration, and appreciate each other's work.
  - Interactive replaceable phone screen preview paired alongside or switching per active step (`/assets/img/app-mockup-portfolio.png`, `/assets/img/app-mockup-crew.png`, `/assets/img/app-mockup-connect.png`).

### 5.8 50/50 Full-Bleed Signal Red Split Band + Hover-Photo Roles Grid (Who It Is For)
- **Top 50/50 Split Banner (Confarex Signature):**
  - Left 50%: Solid `#ff1e10` full-bleed block (`padding: 72px 48px`), uppercase white micro kicker (`BUILT FOR EVERY ROLE`), middot discipline ticker (`ANCHORING · VISUAL DESIGN · EVENT MANAGEMENT · WEDDING PLANNING · MODELING · CATERING · PRODUCTION`), bold `64px` white heading, and obsidian pill CTA.
  - Right 50%: Full-bleed authentic Indian live-event photograph (`0px` corners).
- **9-Discipline Interactive Grid (Warm Stone `#f4f4f2` Canvas):**
  - 3×3 sharp-cornered (`0px`) architectural grid separated by crisp `1px` `#0a0a0a1f` hairlines (referencing Confarex's 4-column Partners grid structure).
  - Each card has a `#ffffff` default surface with micro uppercase category index (`01 / STAGE`), bold `28px–32px` role name (`Anchors & Emcees`, `Wedding Planners & Designers`, `Visual & Stage Designers`, `Event Management Crews`, `Production Units & AV Techs`, `Hospitality & Catering Teams`, `Fashion Models & Talent`, `Artists & Performers`, `Agencies & Event Organisers`), and concise description.
  - **Hover State (TRUSS Signature Retained):** On hover/focus, each card smoothly reveals a full-bleed relevant Indian event background photograph under a rich dark-crimson glassmorphic overlay (`linear-gradient(160deg, rgba(10,10,10,0.78), rgba(179,15,8,0.68))`), inverting typography to crisp `#ffffff` with a `24px × 2px` red accent bar.

### 5.9 High-Contrast Split Comparison / Showcase Cards (Proof & Mobile App Feature Split)
Directly modeled on Confarex's `In-Person Pass` / `Online Pass` band:
- **Canvas:** `--grad-crimson-stage` (`linear-gradient(180deg, #0a0a0a 0%, #2a0604 45%, #960c06 100%)`).
- **Layout:** Centered `max-width: 980px` 2-column grid (`gap: 24px`, `0px` corners):
  - **Left Featured Card:** `--grad-red-card` (`#ff1e10` → `#780a06`), `#ffffff` text, `80px` light-weight focal headline/number (strictly `[PLACEHOLDER]` for unverified TRUSS metrics; real feature labels for App comparison), `1px` `rgba(255,255,255,0.22)` divider, `6px` white bullet dots, solid `#0a0a0a` pill CTA (`──●`).
  - **Right Crisp Contrast Card:** Pure `#ffffff` background, `#0a0a0a` text, `1px` `rgba(10,10,10,0.12)` divider, `6px` `#ff1e10` red bullet dots, solid `#0a0a0a` pill CTA (`──●`).

### 5.10 Asymmetric Photo Mosaic & Student Stacked Photo Collages (Community Page)
- **Confarex Photo Mosaic Pattern (`#0a0a0a` Canvas):**
  - Split header (`64px` white heading left + `24px` white rule and 2-line caption right).
  - Sharp `0px` photo grid (`gap: 14px`): Left `50%` tall feature photo + Right `50%` 2×2 square sub-grid + Bottom `50%/50%` wide landscape duo.
- **TRUSS Student Stacked Photo Collages (`community.html` Warm Stone `#f4f4f2` Canvas):**
  - Retains the user's beloved student-oriented stacked photo aesthetic while upgrading it to Confarex's crisp gallery discipline: each top photo (`0px` or `2px` crisp white gallery border) sits over two offset rotated back-cards (`-4deg` crimson-tinted matte and `+3.5deg` obsidian-tinted matte) that fan apart subtly on hover (`±7deg` + `translateY(-4px)`), creating tactile physical print-stack energy on a vibrant red-accented student canvas.

### 5.11 Sticky 2-Column Hairline FAQ Accordion (Pure `#ffffff`)
- **Left Column (`38%`, `position: sticky; top: 108px`):** Red uppercase `FAQ` eyebrow, `64px` black heading (`Good questions start here.`), muted contact prompt linking to `contact.html`, and outlined pill CTA (`Connect With Us ──●`).
- **Right Column (`58%`):** Zero box borders or card backgrounds — pure list of rows separated by `1px solid rgba(10,10,10,0.12)` hairlines (`padding: 26px 0`).
  - Question: `21px` `500` `#0a0a0a`, `-0.02em`.
  - Toggle Button: `36px × 36px` solid `#0a0a0a` circle (`border-radius: 50%`) with crisp `#ffffff` `+` icon.
  - Open State: Circle shifts to `#ff1e10`, `+` smoothly rotates `45deg` into `×`, answer panel glides open via smooth height/opacity transition (`300ms cubic-bezier(0.16, 1, 0.3, 1)`).

### 5.12 Monumental Pre-Footer CTA Band
- **Canvas:** Full-bleed dark-crimson Indian live-concert/event crowd backdrop + `--grad-cta-radial`.
- **Centered Stack (`padding: 136px 24px`):**
  - 3 inline metadata pills (`TRUSS India` solid `#ff1e10`, `Android & iOS` dark glass outlined, `Free to Join` crisp `#ffffff` — noting `[Free to join: confirm with client]` where applicable).
  - Giant `92px` centered white `500` headline (`-0.05em`, `0.95` line-height).
  - Concise 2-line muted white lead copy.
  - Primary Signal Red pill CTA (`Download TRUSS ──●`) + Google Play & Apple App Store pills + QR placeholder card.

### 5.13 3-Column Architectural Full-Bleed Footer
- **Canvas:** Full-bleed `--grad-hero-wash` (`#ff1e10` bright red left → `#8c0a06` crimson middle → `#0a0a0a` obsidian right), zero vertical padding loss, crisp `1px solid rgba(255,255,255,0.18)` vertical column dividers.
- **Column 1 (Signal Red Zone):** `TRUSS ──── ○` wordmark, 3-line platform mission copy, pinned bottom uppercase metadata (`BUILT FOR INDIA'S LIVE EVENTS INDUSTRY · ANCHORING · PRODUCTION · DESIGN`).
- **Column 2 (Deep Crimson Zone):** Bold `56px–64px` crisp `#ffffff` editorial statement (`Built for every stage ahead.`) + translucent `52px` circular scroll-to-top (`↑` / `+`) button (`bg: rgba(255,255,255,0.14)`, hover `#ff1e10`).
- **Column 3 (Pure Obsidian Zone):** Two balanced link lists (`PLATFORM`: Home, Mobile App, Community, Contact; `LEGAL & SUPPORT`: Privacy Policy, Terms of Service, Delete Account) + bottom inline pill chips (`Pan-India` solid `#ff1e10`, `iOS & Android` dark outlined, `Events Crew` crisp white).
- **Bottom Legal Strip:** Full-width `1px` top hairline (`rgba(255,255,255,0.18)`), left `© TRUSS. All rights reserved.`, right `Connect With Us` direct link.

### 5.14 Architectural Forms & Inputs (`contact.html` & `delete-account.html`)
- **Geometry:** Sharp `0px` input boxes (or clean `2px` hairline frames) with `1px solid rgba(10,10,10,0.18)` on light surfaces, `padding: 16px 18px`, `font-size: 15px`, `#ffffff` background, zero drop shadows.
- **Focus State:** `border-color: #ff1e10; outline: 2px solid rgba(255, 30, 16, 0.16); outline-offset: 0px`.
- **Labels:** `11px` uppercase `500` tracking `+0.08em` `#595959` above each field.
- **Submit Button:** Full-width or crisp-fit solid `#0a0a0a` pill (`Send Message ──●` with red dot) shifting to `#c81e1e` on hover.

---

## 6. Motion, Scroll & Cursor-Led Glassmorphism Choreography

### 6.1 Easing & Timing System
- **Primary Architectural Ease:** `cubic-bezier(0.16, 1, 0.3, 1)` (swift exit, authoritative deceleration).
- **Micro-Interaction Ease (Confarex Native):** `cubic-bezier(0.44, 0, 0.56, 1)` (`200ms`) for text/border color shifts.
- **Durations:** Micro hover `180ms–220ms`, button `──●` elongation `280ms`, card reveal / accordion `360ms`, scroll entrance `640ms`.

### 6.2 Required Signature Interactions
1. **Cursor-Led Brand Ambient Gradient + Glassmorphism (Home & Community):**
   - Smooth `requestAnimationFrame`-lerped radial glow (`--cursor-x`, `--cursor-y`, easing `0.08`) casting a subtle crimson luminescence (`radial-gradient(640px circle at var(--cursor-x) var(--cursor-y), rgba(255, 30, 16, 0.18), rgba(179, 15, 8, 0.06) 42%, transparent 72%)`) across dark hero/ambient canvases and paired with `backdrop-filter: blur(14px)` glassmorphic cards/badges (`rgba(20, 20, 20, 0.56)` on dark, `rgba(255, 255, 255, 0.74)` on light).
2. **Kinetic `──●` Button Elongation:** Line extends + dot slides right on `:hover` and `:focus-visible`.
3. **Scroll-Linked Entrance Choreography:** Elements tagged `[data-reveal]` glide upward (`translateY(24px) → 0`, `opacity: 0 → 1`) via `IntersectionObserver` (`threshold: 0.12`) with `80ms` stagger across grid siblings.
4. **Sticky Scroll-Progress Bar (`#how-it-works`):** Continuous scroll listener maps section viewport progress (`0..1`) to the `#ff1e10` progress bar width and activates Step `01` → `02` → `03` cards + ghost numerals + phone preview pane seamlessly.
5. **Hover-to-Open Benefit Cards (`#benefits`):** Default shows red indicator bar + title + 1-line summary; `:hover` / `:focus-within` / tap smoothly unfolds full copy, role keywords, and CTA while zooming the backdrop photo `1.0 → 1.05`.
6. **Hover-Photo Discipline Grid (`#who-it-is-for`):** Hovering any of the 9 role tiles fades in its curated Indian event photo behind a dark-crimson veil and flips typography to white.
7. **Reduced Motion Respect:** Inside `@media (prefers-reduced-motion: reduce)`, disable smooth transforms, cursor-lerp loops, hover image zooms, and parallax; preserve instant opacity/color state clarity.

---

## 7. Exact TRUSS 7-Page Sitemap Mapping (Zero Sitemap Changes)

Every existing HTML page, URL, SEO focus, real asset path, and `[PLACEHOLDER]` compliance rule is preserved 1-to-1 while completely transforming visual structure to this Confarex-derived system:

| Page URL | Role in Nav | Confarex-Derived Section Blueprint | Preserved TRUSS Assets & Rules |
| :--- | :--- | :--- | :--- |
| **`index.html`** | Home | 1. Top Red Announcement Strip<br>2. Sticky 3-Zone Pill Header (`TRUSS ── ○`)<br>3. Full-Bleed Red-to-Obsidian Hero + Top/Bottom Hairline Metadata + Dual Store Pills + Phone Mockup<br>4. White Monumental Editorial Interlude (`#problem-strip` — One platform, every live stage + `#e9e9e9` ghost text)<br>5. Obsidian 3-Column Hover-to-Open Portrait Cards (`#benefits`: Portfolio / Verified / Crew)<br>6. White Sticky Scroll-Progress Kinetic Process (`#how-it-works`: Steps 01, 02, 03 Connect/Share/Appreciate)<br>7. 50/50 Solid Red Split Banner + Warm Stone 9-Card Hover-Photo Discipline Grid (`#who-it-is-for`)<br>8. Crimson-Stage High-Contrast Split Proof Band (`#proof`, strictly `[PLACEHOLDER]` metrics/quotes)<br>9. Sticky 2-Column Hairline FAQ (`#faq`)<br>10. Monumental Full-Bleed Pre-Footer CTA + QR<br>11. 3-Column Red-to-Obsidian Architectural Footer | Keeps `/assets/aistudio/image_6222028b.png` (Portfolio), `/assets/aistudio/image_8d3ef895.png` (Verified), `/assets/aistudio/image_c15b45c0.png` (Crew), all `/assets/img/app-mockup-*.png` phone screens, Google Play & App Store SVGs, per-section CTAs, Connect With Us CTA, cursor-led gradient, zero em dashes, zero fabricated stats. |
| **`mobile-app.html`** | Mobile App | 1. Full-Bleed Red-to-Obsidian Subpage Hero with Interactive 4-Tab Phone Mockup Showcase (`Portfolio`, `Verified`, `Crew`, `Connect`) + Google Play & App Store Pills<br>2. White Kinetic Feature Breakdown (left sticky summary + right hairline-divided rows)<br>3. Obsidian 4-Screen Replaceable Phone Mockup Gallery (`0px` architectural stage frames housing crisp phone mockups with real `<img>` placeholders)<br>4. Crimson-Stage 2-Card Split (`For Crew & Talent` red card vs `For Agencies & Planners` crisp white card)<br>5. Monumental Pre-Footer Download CTA + 3-Column Footer | Uses all 4 replaceable mockup images (`/assets/img/app-mockup-portfolio.png`, `verified`, `crew`, `connect`), `/assets/img/truss-qr-placeholder.svg`, per-section download/connect CTAs. |
| **`community.html`** | Community | 1. Vibrant Red-to-Obsidian Student & Campus Hero with Cursor-Led Gradient + Glassmorphism + Inline Campus Chips<br>2. Warm Stone (`#f4f4f2`) Stacked Print-Collage Showcase (fanned physical print stacks of Indian college fests, concerts, anchoring, backstage life)<br>3. Obsidian Asymmetric Confarex Photo Mosaic (`Ideas & stages are better shared.`)<br>4. White 3-Track Campus & Entry-Level Pathways (hairline editorial rows for Event Management Students, Aspiring Anchors & Designers, Campus Fest Crews)<br>5. Monumental Campus Community Pre-Footer CTA + 3-Column Footer | Preserves energetic, student-oriented colorful red-and-warm-stone identity, stacked photo collage effect, Indian college/concert/anchoring stock imagery, cursor-led gradient, per-section CTAs. |
| **`contact.html`** | Contact | 1. Compact Red-to-Obsidian Architectural Subpage Hero (`Connect with TRUSS.`)<br>2. White 2-Column Split (`38%` left direct info, categories, response guidance, `1px` hairlines; `58%` right sharp-cornered contact form with red focus borders & `Send Message ──●` pill CTA)<br>3. Warm Stone Quick-Link Strip (Download App / Explore Community / Account Support)<br>4. 3-Column Architectural Footer | Primary destination for every "Connect With Us" button site-wide; real accessible validation & feedback states; no fabricated addresses/phones (`[PLACEHOLDER]` where needed). |
| **`privacy.html`** | Footer Legal | 1. Compact Red-to-Obsidian Legal Subpage Hero (`Privacy Policy`)<br>2. White 2-Column Editorial Prose Layout (left sticky hairline Table of Contents, right `720px` clean Inter typography with `1px` section dividers)<br>3. 3-Column Architectural Footer | Preserves every legal `[PLACEHOLDER]` disclosure cleanly. |
| **`terms.html`** | Footer Legal | Same Legal Editorial System (`Terms of Service`) | Preserves every legal `[PLACEHOLDER]` clause cleanly. |
| **`delete-account.html`** | Footer Legal (Google Play Required) | 1. Compact Red-to-Obsidian Legal Subpage Hero (`Delete Account`)<br>2. White 2-Column Split (left clear retention/deletion timeline with red indicator steps; right sharp-cornered deletion request form)<br>3. 3-Column Architectural Footer | Preserves Google Play Data Deletion compliance flow and clear accessible confirmation UI. |

---

## 8. Pre-Redesign Implementation Checklist (For Next Turn)

Before editing code in the redesign phase, verify every item against this Bible:
- [ ] Zero Acid Yellow (`#f4e52c`) anywhere in CSS or HTML — Red (`#ff1e10` / `#c81e1e` / `#b30f08`) is the sole accent.
- [ ] Zero `Menlo` and zero `Jakarta Sans` anywhere in CSS/HTML — `Inter` optical display weights `300/400/500/600` only.
- [ ] Zero em dashes (`—` / `&mdash;`) anywhere in visible copy, `<title>`, `<meta>`, or `aria-label`.
- [ ] `0px` sharp corners on all cards, image tiles, and split panels; `100px` pills exclusively on buttons, nav links, and chips; `box-shadow: none` everywhere.
- [ ] All 7 URLs intact (`index.html`, `mobile-app.html`, `community.html`, `contact.html`, `privacy.html`, `terms.html`, `delete-account.html`).
- [ ] Every section includes a clear individual CTA (`Download App` / `Explore` / `Connect With Us`).
- [ ] Every existing TRUSS image asset, hover-to-open Benefit card, 3-step scroll-progress How It Works, 9 hover-photo Who It Is For cards, phone image mockups, student stacked photo collages, cursor-led gradient, and `[PLACEHOLDER]` compliance tag is preserved.
