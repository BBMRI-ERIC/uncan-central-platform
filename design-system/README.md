# UNCAN-Connect design system

Brand source of truth for the UNCAN.eu central platform, as exported from the design tool. The files here are reference material; the app consumes them through:

| What | Where in the app | How to use |
| --- | --- | --- |
| Colours, type scale, spacing | `src/assets/brand/theme.css` (Tailwind `@theme`, imported in `src/assets/main.css`) | `bg-dark-purple`, `text-bright-purple`, `border-purple-grey`, `bg-light-purple`, `text-yellow`, `text-ink`; `text-heading-1`, `text-heading-2`, `uppercase text-section-label`, `text-body`, `font-light text-body-light`, `text-disclaimer`; `mt-paragraph-after`, `px-page-margin` |
| Fonts | `@fontsource/carlito` (Regular/Bold + italics), loaded by `theme.css` | `font-sans` (default for `body`), `font-light` |
| Logos + EU texts | `src/assets/brand/logos/`, exported from `src/brand.ts` | `import { logos, euFundingStatement, euDisclaimer } from '@/brand'` |

When `tokens.json` changes, update `theme.css` to match.

Notes:
- Calibri is proprietary and not bundled; users with Calibri installed get it, everyone else gets Carlito (metric-compatible, OFL). Carlito has no Light weight, so `font-light` falls back to regular Carlito.
- The type sizes are the document point sizes converted to px (11pt = 14.67px). They may feel small for a web UI; adjust in `theme.css` if needed.
- Corners are square (radius-none): don't add `rounded-*` to brand surfaces.

The full brand rules (logo use, colour contrast, EU visibility, voice) follow below.

---

UNCAN-Connect is an EU Cancer Mission Flagship project building a decentralised, federated network for cancer research. Its identity is professional, clear and neutral: scientific and policy material first, accessible to patients and the public second. Every piece of communication carries the project logo **and** the EU funding emblem, statement and disclaimer.

## Logo

- Use `uncan-connect-logo-master.png` (purple wordmark, full-colour network globe) on `white` and `light-purple` grounds.
- Use `uncan-connect-logo-dark-bg.png` (yellow wordmark) on `dark-purple` and other dark grounds.
- Always pair the project logo with the EU emblem `funded-by-eu-emblem.png`, at the same visual weight, side by side as in `uncan-connect-eu-lockup.png`. That lockup is the page header of every deliverable.
- Do not shrink, enlarge or fade the EU emblem relative to the project logo.
- Do not change the logo's format or colours, recolour the globe, or set the wordmark in another colour. The wordmark inks are part of the artwork, not palette tokens.
- Do not redraw or stylise the EU emblem.

## Colour

The published palette is six colours, plus `ink` for running text:

| Token | Hex | Role |
| --- | --- | --- |
| `dark-purple` | #39195E | Headings, labels, emphasis, table headers, dark grounds |
| `bright-purple` | #7735C6 | Accent, links, highlights |
| `purple-grey` | #9F8EAE | Rules, quiet fills, secondary marks |
| `light-purple` | #F4EFFE | Tints, alternating table rows, panels |
| `yellow` | #FFB841 | Highlights on dark grounds, cover title line |
| `white` | #FFFFFF | Page and slide background |

- Set headings, section labels and bold emphasis in `dark-purple`; set body copy in `ink` on `white`.
- Tables: header row filled `dark-purple` with `white` bold text; body rows alternate `white` and `light-purple`.
- `yellow` reads well on `dark-purple` (8.3:1) but fails as text on `white` (1.7:1). The templates use it for the document-title line on white covers. Keep that to large display text, never body copy.
- `purple-grey` is for marks and large text only (3.0:1 on `white`).

## Typography

- One family: **Calibri** (Regular, Italic, Bold, Light, Light Italic, Light Bold). Fall back to Carlito, which is metric-compatible, then Segoe UI and Arial.
- `heading-1`: Calibri Bold 16pt, `dark-purple`, numbered ("1 Introduction").
- `heading-2`: Calibri Bold 12pt, `dark-purple`, numbered ("2.1 Communication objectives").
- `section-label`: Calibri 11–12pt, UPPERCASE, `dark-purple` ("MASTER LOGO", "COLOUR PALETTE").
- `body`: Calibri 11pt, `ink`, 1.5-line spacing, 8pt (`paragraph-after`) after each paragraph, justified in deliverables.
- `disclaimer`: Calibri 6.5pt, `dark-purple`, in every page footer.
- Bullets are round, in `dark-purple`.

## Layout

- A4 pages with 1-inch (`page-margin`) side margins. The header holds the logo + EU lockup, centred; the footer holds the EU disclaimer and page number.
- Corners are square (`radius-none`): tables, colour fields and slide panels have no rounding and no shadows.
- Slides: 16:9, `white` or `light-purple` ground, logo top right, title in `dark-purple` with the project name in bold, subtitle line in `yellow`, EU emblem bottom right.

## Templates

All templates are in the Shared Repository (Teams, EMDESK). The **Deliverable Template (Word)** is mandatory for every official deliverable. A **Presentation Template (PowerPoint)** and an Excel template are also provided. Use them rather than building layouts from scratch.

## EU visibility

Every communication output, digital or printed, carries the EU emblem and both texts below, verbatim:

> This project has received funding from the European Union's Horizon Europe research and innovation programme under Grant Agreement No. 101215206.

> "Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or European Health and Digital Executive Agency (HADEA). Neither the European Union nor the granting authority can be held responsible for them."

## Voice and writing

- Professional, clear and neutral. Accurate first, then accessible.
- UK English spelling throughout ("standardised", "colour", "organisation").
- Write the name as **UNCAN-Connect**, the platform as **UNCAN.eu**, and National Cancer Data Nodes as **NCDNs** after first use.
- For expert audiences, technical terms are fine. For patients and the public, use plain language (Cochrane Plain Language Summary principles) and explain any term you keep.
- Use inclusive, gender-sensitive language; show people of different genders, ages and backgrounds and avoid stereotypes.
- Never describe UNCAN.eu as a centralised database: it is a federated platform. Do not claim functionality or maturity the platform does not yet have.
- Share only material marked PUBLIC (PU); never content from SENSITIVE (SEN) deliverables.
- No emoji.
