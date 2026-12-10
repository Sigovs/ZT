# SRP / VDP: visual direction (VDP first). Art director → `designer`, 10 Dec 2026
Answers Alex's 4/10 on the VDP. Functional scope unchanged (`VDP_FIRST_SCREEN.md` = structure, the 1+4 gallery stays; this file = the look and the rhythm and overrides its §5 and §7 where they conflict). Evidence: `C:\Users\Sigoff\AppData\Local\Temp\claude\s\389204365223\scratchpad\visual-direction\` (`ann-vdp-02.png`, `ann-vdp-04.png`, `cur-*`, bar: `bar-home-globe-1440.png`).

| Alex | Decision |
|---|---|
| **01** Many UI kits | ONE language: the ink ground; one tone surface (the price card); three keys; one label/value rule; hairlines .16; one `--chapter` rhythm. Every module is restated in it (§3). |
| **02** Weak type | Model name as an object, 90px at 1440; price as an object, 48px, with a raised `$`; chapter headings 48px; body and lists 18–20px; 14px only for labels (§2). |
| **03** Rhythm and voids | Fixed sequence (§5): the card is sticky only through the "desk" span and releases before the full-width chapters. Contact is 5/7: the showroom (map WHERE layer) beside the form, with no half-width orphan. |
| **04** No art direction | Character: *a private viewing, cool and exact*. Moves: a 90→14px scale shift, ink plus one frosted desk, hairline large words, the viewfinder signature (§6), studio frames edge to edge with seams and never boxed (§4). |

## 0. Diagnosis (1440, current render)
1. **Tone on flat ink, everywhere.** Spec tiles, accordion slabs, the dealer box, the card, the SRP search and the dropdowns are five boxed surfaces. On the homepage, tone is frosted glass over the globe (bar). Here nothing is behind it, so it reads as template boxes.
2. **The type collapses under the gallery.** Section titles are 22.5px and everything else is 14–18px. H1 (48px) and price (48px) are the same size, so nothing leads. Highlights are square bullets. The finance figures show cents.
3. **Keys from five kits:** ivory fill, hairline, chevron rows, icon links, tone-square arrows. "Call (704) 248-0009" breaks after the hyphen, and the VIN breaks in its tile.
4. **Rhythm.** One 8/4 split runs the whole page. The card stays sticky beside Contact. The dealer box is boxed inside the form row. Related is clipped in the lane (third card cut). The photo grid is a 2,000px wall that repeats the gallery.
5. **Photography is downgraded after the first screen:** white rounded cards with grey bodies on ink (Related), small studio frames in a ruled grid, no second staged moment.
6. **It shares tokens, not language.** No large words on hairlines, no viewfinder, no word roll, no frosted desk. The price shows twice on one screen (Ghost). A visible breadcrumb duplicates the back link.

## 1. Idea
**A private viewing of one car: the photographs hold the room, and every fact is said once, large, on the hairline, the way the homepage's menu and map say theirs.** It continues the homepage's language: the menu viewfinder (words that turn one frame), the map's WHERE layer (city large, address as the link) and the frosted tile. These are reused, not new kits.

## 2. Typography (Inter Tight = display, Inter = text; tabular lining figures everywhere; `--u` = 1px at 1920)
| Role | 1920 | 1440 | 1024 | 390 | Setting |
|---|---|---|---|---|---|
| Model name (H1 line 2) | 120 | 90 | 64 | 48 | `clamp(48px, calc(120*var(--u)), 144px)`, IT 600, -.045em, lh .92, balance |
| Kicker (H1 line 1: "2019 McLaren") | 28 | 24 | 22 | 20 | IT 500, -.01em, `--ivory-2`; one `<h1>`, two spans |
| Price object | 64 | 48 | 40 | 32 | IT 500, -.02em; `$` at .6em, `--ivory-2`, top-aligned to cap height; no cents |
| Chapter heading (h2) | 64 | 48 | 44 | 36 | `clamp(36px, calc(64*var(--u)), 72px)`, IT 500, -.035em, lh 1, sentence case |
| Viewfinder row word | 40 | 32 | 28 | 24 | IT 500, -.02em (as the mega-menu rows) |
| WHERE city ("Charlotte, NC") | 56 | 48 | 44 | 36 | as `.split__details h4` |
| Record value, sub-head, card total lines | 24 | 24 | 22 | 20 | IT 500, -.01em; the VIN at +.02em |
| Body (About) | 20 | 20 | 18 | 18 | Inter 400, lh 1.6, max 62ch |
| Lists (equipment), fields, link rows | 18 | 18 | 18 | 17 | Inter 400; the field values IT 500 22px |
| Label, meta, back link | 14–16 | 14–16 | 14 | 14 | Inter 500, `--ivory-2` (never `--ivory-3` for text a buyer needs); the back link in caps, tracked .12em |

- **Name and price are one line:** the price stands at the right on the model name's baseline (`align-items: last baseline`), with "Total with listed fees" 14px above it. The name:price ratio is 1.875, kept at every width. A phone stacks it: name, meta, price.
- **Figures:** `font-variant-numeric: tabular-nums lining-nums`; thousands separated; no `.00` (APR keeps 8.99%); "7,826 mi" with a thin space; ranges with a spaced en dash. Phone numbers use U+2011 hyphens and `white-space: nowrap`. VIN and stock are nowrap.
- **No other sizes.** 13, 15, 17, 19 and 22.5px are removed from `main`.

## 3. One component language
- **Ground:** `--ink` throughout. **One tone surface on ink: the price card (the "desk")**, `rgba(239,237,232,.06)`, no border, radius 0, padding 32px. Tone is also allowed over photographs (gallery controls, `rgba(11,12,13,.58)`). Everything else is unboxed.
- **Hairline:** 1px `rgba(239,237,232,.16)`, one alpha. It marks a chapter's top and a group's top, never every row of small grey text (rejected 24 Nov).
- **Keys (three, plus photo controls), radius 0, labels never wrap (keys stack instead):** **K1 primary** 56px, ivory fill, ink text, IT 500 18px, padding 0 32px, hover = word roll · **K2 secondary** 56px, 1px ivory hairline at .4 (1.0 on hover), hover = the approved ivory fill rising from the foot · **K3 text link** IT 500 18–24px ivory, → or ↗ at 14px, 44px hit area, word roll, no underline.
- **Label/value rule:** label 14px Inter 500 `--ivory-2` above; value 24px IT 500 ivory. No tiles. Used by the record, the finance fields, the card's fee lines (value right-aligned) and the Contact fields.
- **Rhythm tokens:** `--s1…--s8` only, plus `--chapter: clamp(80px, calc(160*var(--u)), 192px)` (120 at 1440).
  - Chapter = `--chapter` gap → hairline → 48px (`--s7`) → h2 → 48px → content.
  - Groups inside a chapter are 32px (`--s6`) apart; rows are 12–16px apart.
- **Accordions (kept, Prestige function):**
  - The whole hairline+h2 row is the `<button>`. At its right: a 14px summary ("45 options", "29 photographs") and a 24px plus/minus drawn at 1.5px.
  - No fill, no leading icon, no chevron.
  - Open/close: `grid-template-rows 0fr→1fr` 450ms `--ease`; content opacity 250ms after. Reduced motion: instant.
  - Desktop: open by default. Phone: About open, the others closed.

## 4. Photography
- **Gallery 1+4 stays:** full bleed, 4px ink seams, radius 0, focal points per car. The white studio reads as one lit wall broken by seams. That is the staging; no grading.
- **Never** a white frame boxed inside a tone tile, a rounded corner, or a thumbnail strip. White frames stand edge to edge with their neighbours (seams), or alone on ink with ≥ `--s8` of air.
- **Crops:** large frame `object-position` per car, checked at the 16:9 extreme. Tiles at 50% 58%. Never cut a wheel or the nose at a tile edge (check the 5 tiles at 1440 and 1920). The viewer and the viewfinder always show frames whole (3:2, contain).
- **The white rounded card goes** on ink (Related, the SRP). Its replacement: a 3:2 photo plate with square corners, then text straight on the ink:
  - brand mark 14px high;
  - model IT 500 32px;
  - facts 16px `--ivory-2`, with the price at the right in IT 500 20px ivory.
  - The approved 34° "View Details" hover plate stays: **it is the page's one 34°**.
  - The homepage's Collection card (on `#cacaca`) changes only on Alex's word; flagged.

## 5. Sequence and rhythm, gallery to footer (1440; 12-column page grid inside `--pad`, `--wide` cap)
| # | Chapter | Width | Columns, and what the second holds |
|---|---|---|---|
| 1 | Header | grid | Back link (the breadcrumb is visually hidden, kept for a11y/SEO). Name left; price right on its baseline. Meta line 16px under the name. Top `navh+32`; the gallery starts at about 346px. |
| 2 | Gallery (peak) | bleed | `VDP_FIRST_SCREEN` §2–3 unchanged. |
| 3 | **Desk span** | grid | Lane 8 / card 4 (`clamp(360px,28vw,480px)`), 48px gutter. The lane holds: **The record** (4-column label/value grid; Engine and VIN span 2; a hairline on each grid row, not each item), **About this vehicle** (body 20px), **Options & equipment** (2 columns of groups, group titles 24px, lines 18px, no bullets, first 12 lines then K3 "Show all 45"), **Finance** (6 fields as the field rule, 2 columns; the result "$56,034 / mo" as a 40px IT figure; "Calculate payments" K2, "Clear" K3; the disclaimer 14px). The card is sticky `top: navh+16` and **releases at the end of Finance**. |
| 4 | **On the car** (signature, §6) | grid | 5/7: rows left, frame right. Then **Photographs**: full grid width, 4 columns of 3:2, 4px seams, the first 8 frames, then K2 "Show all 29" expands in place. |
| 5 | **Contact** | grid | 5/7, top edges shared. **Left:** h2 "Contact", then the WHERE block (the dealer block lives here only): "Charlotte, NC" 48px; "6010 Kenley Lane ↗" IT 24px directions link; "Listed by McLaren Charlotte" 18px; the phone 24px IT `tel:`; hours 18px on two lines. **Right:** the form: 2+2 fields, then the message, consent 16px, and K1 "Send". Both columns end within 64px of each other. |
| 6 | More from the Collection | grid | h2 left, K3 "All 11 cars →" on its baseline at right. 3 cards on the grid (4 at ≥1920). Arrows only when there are more than the visible count. |
| 7 | Footer | | Unchanged. The space above it is `--chapter`. |

- **Price once per screen:** if the card's top is under `100svh` at load (1–4 photo cars, Ghost/Phantom), the header carries no price.
- **Card order:** fee lines 16px; hairline; "Total" 14px over the price at 48px → K1 "Inquire about this car" full width → K2 "Schedule a test drive" full width → "Call McLaren Charlotte" 14px over "(704) 248‑0009" IT 24px `tel:` → hairline → K3 rows 18px, 48px high: Value your trade, Apply for financing, Window sticker → CARFAX artwork 36px high, unaltered → Save · Share · Text to phone, 16px with 20px glyphs, `--ivory-2`.
- **1024–1279:** the card stands full width under the record, not sticky, in 2 inner columns. Chapters 4–6 keep 5/7 down to 1024.
- **< 1024:** one column, in the same order; the foot bar as in `VDP_FIRST_SCREEN` §6. Contact: WHERE block, then the form.

## 6. Signature moment: "On the car" (VDP)
- **What it is:** the listing's own highlights as large words on hairlines, the mega-menu viewfinder at page scale.
  - The left 5 columns hold rows 72px high, word 32px `--ivory-3`. The active row is ivory and the word rolls, with the frame number 14px tabular at its right.
  - Hover, focus or tap on a row turns the right-hand 3:2 frame (about 760×507 at 1440, whole) to the photograph that shows that feature: crossfade, exit before enter, 700ms.
  - K3 "See all 29 photographs →" under the rows opens the viewer.
- **Why it belongs here:** a buyer reads a dealer's claim ("Solar Yellow brake calipers") and wants to see it on this car. That is the inspection a showroom gives and a listing doesn't.
- **Its data:** highlights carry a `frame` (direction §4.2).
  - No highlights: the rows are the gallery chapters (Exterior · Doors · Cockpit · Details).
  - Fewer than 5 photographs: the chapter is omitted.
- **Reduced motion:** the frame cuts; the rows change colour only. Keyboard: arrow keys move between rows (roving tabindex); the frame has `aria-live="polite"` alt text.
- **SRP → VDP (technique offer, build last):** cross-document View Transition. The card's photo and the gallery's large frame share a `view-transition-name`; 450ms `--ease`; text is not morphed. Off under reduced motion; Firefox navigates plainly.

## 7. SRP, only what consistency needs
- **The heading** "Current Inventory" uses the model-name size (90px at 1440); "Showing 11 of 240" 20px.
- **Condition keys:** K2 joined. The chosen one is K1-filled.
- **Search:** one unboxed field, IT 500 32px value on a hairline.
- **Dropdowns** follow the label/value rule (14 over 20px) on one hairline row with the sliders (1px track, 16px square ivory thumbs).
- **No tone tiles.** The cards follow §4.
- **Tags:** IT 16px words with ×, no pills.

## 8. Do not
- No tone tiles, slabs or boxes on ink except the desk. No icon before a heading, no square bullets, no chevron accordions, no visible breadcrumb beside the back link.
- No rounded corners or white card bodies on ink. No text below 14px, no 22px section titles, no `.00` amounts, no wrapped phone number or VIN.
- The price never twice on one screen. No sticky card beside Contact or Related. No carousel clipped in a half-width lane. No 2,000px photo wall.
- No second 34° (the card hover is the only one). Never the small red tick. No pills.

## 9. Acceptance (design-critic; measured on the render at 1920 / 1440 / 1024 / 768 / 390)
1. In `main`, elements with a non-transparent background (excluding the gallery controls and photos) = 1, the desk. Border-radius > 0 = 0.
2. Rendered font sizes in `main` ⊂ the §2 table. Min 14px. Body ≥ 18px. h2 ≥ 44px at 1440. Model name ≥ 88px at 1440. Name/price 1.8–1.95.
3. Key styles counted = 3 (+ photo controls). No key label wraps. The phone, VIN and price `scrollHeight` equal one line.
4. Price on screen ≤ 1 time per viewport while scrolling (Senna, Ghost, Phantom, Acura).
5. Scrolling from the gallery to the footer at 1440: no viewport has a column that is empty for > 400px while its neighbour holds content. The card releases before "On the car".
6. Spacing in `main` uses only `--s1…--s8` and `--chapter`. Chapter gaps are equal (±2px).
7. "On the car": hover, focus, arrow keys and tap each turn the frame. Reduced motion cuts. Omitted for < 5 photos.
8. **Bar test:** the VDP at 1440 beside the homepage map screen and the mega menu reads as one site (same heading family, hairline alpha, word roll). Beside a brand site (ferrari.com / mclaren.com model page), the name and price scale and the air must not look like a dealer widget. The critic scores this /10, and below 8 fails.
9. No horizontal overflow. No console errors. Reduced-motion and phone states are designed, not shrunk.
