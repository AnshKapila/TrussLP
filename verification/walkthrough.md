# TRUSS Launch Website — Browser Verification Walkthrough

Verified in headless Chromium against the local Vite server (`http://localhost:3000`) at **390×844** (mobile) and **1280×800** (desktop) across all five launch pages: `index.html`, `privacy.html`, `terms.html`, `delete-account.html`, and `contact.html`.

## Key Verification Results

| Check | 390px (Mobile) | 1280px (Desktop) | Status |
| :--- | :--- | :--- | :--- |
| Horizontal overflow (all 5 pages) | `scrollWidth: 390 / 390` | `scrollWidth: 1280 / 1280` | Pass |
| Sticky header height (`<= 15%` VH) | `60px` (`7.1%`) | `72px` (`9.0%`) | Pass |
| Primary Google Play CTA above the fold | Visible (`bottomY: 400px`) | Visible (`bottomY: 580px`) | Pass |
| Desktop QR code visibility | Hidden (mobile) | Visible beside Play badge | Pass |
| Broken images & console errors | `0` broken / `0` errors | `0` broken / `0` errors | Pass |

## Contrast Audit (WCAG AA `>= 4.5:1`)
- Hero H1 (`#F7F7F8` on `#0B0B0C`): **18.38:1**
- Hero subhead (`#B4B4BC` on `#0B0B0C`): **9.55:1**
- Primary Google Play CTA (`#FFFFFF` on `#C81E1E`): **5.74:1**
- Problem strip (`#F7F7F8` on `#141417`): **17.17:1**
- Light section title (`#0B0B0C` on `#FFFFFF`): **19.67:1**
- Light section body (`#4A4A52` on `#F4F4F6`): **7.99:1**
- Light red kicker (`#B91C1C` on `#FFFFFF`): **6.47:1**
- Dark red kicker (`#F25C5C` on `#0B0B0C`): **6.05:1**
- Footer links (`#B4B4BC` on `#0B0B0C`): **9.55:1**

## Interactive & Compliance Checks
- **FAQ Accordion**: All 6 FAQ items start collapsed (`aria-expanded="false"`, `hidden`), and clicking expands/collapses cleanly.
- **Placeholder Play Links**: Clicking `#` Google Play links prevents dead scroll-to-top jumps and displays an accessible status toast noting campaign-tagged URLs will be connected at launch.
- **Delete Account & Contact Forms**: Empty submissions highlight missing required fields and display inline error guidance; valid submissions display a clear placeholder confirmation notice.
- **SEO & Discovery**: Verified HTTP `200` on `/robots.txt` and `/sitemap.xml`, exact `<title>` (`Truss: portfolio and Crew app for event professionals`), Open Graph/Twitter tags, Schema.org JSON-LD, semantic headings, and `alt` attributes.

## Saved Screenshots
- `verification/home-390-above-fold.png`
- `verification/home-390-full.png`
- `verification/home-1280-above-fold.png`
- `verification/home-1280-full.png`
- `verification/delete-account-390.png`
- `verification/delete-account-1280.png`
