# VDP first screen: 1+4 gallery after Alex's reference (build spec)

10 Dec 2026, art-director → `designer`. Locked to Alex's reference, the Vegas Auto Gallery VDP of the 2022 Acura NSX Type S ("variant foto rasstanovki"). It is redrawn in ZT's own language: ink and ivory, Inter Tight / Inter, straight keys, tone instead of frames. CARFAX and the action set are the platform's standard VDP modules (All Auto Network). Wireframes: `C:\Users\Sigoff\AppData\Local\Temp\claude\s\389204365223\scratchpad\vdp-decision\v2-wire-*.png`.

## 1. Header, above the gallery, on the ink ground
- One text edge, x = `--pad`, the page's own capped value and the nav logo's edge. The header, the spec tiles, the sections and the card's grid all start there.
- Padding-top `calc(var(--navh) + 24px)`, so the nav never cuts the title. Every anchor gets `scroll-margin-top: calc(var(--navh) + 16px)`.
- **"← BACK TO INVENTORY"**
  - 14px Inter 500, tracked .12em, `--ivory-2`, in a 44px hit row.
  - It keeps the SRP query.
- **H1** "2019 McLaren Senna" (year, make, model, trim)
  - Inter Tight 500, `clamp(36px, 3.4vw, 64px)`, line-height 1.05, tracking -.03em, 8px under the back link.
  - Long names (Black Badge Cullinan) wrap to two lines, balanced.
- **Meta** "Stock KW800382 · VIN … · 7,826 mi"
  - 16px `--ivory-2`, tabular figures, 12px under the H1.
- **The price, on the title's line, at the right** (x = `100vw − --pad`, right-aligned):
  - The total in Inter Tight 500 at 72% of the H1 size, tabular.
  - Under it, 14px `--ivory-2`: "Total with listed fees · Breakdown", where Breakdown is an anchor to the card. With no fee lines it reads "Price".
  - "Price on request" when there is no price.
  - This is the one addition to the reference (see §4).
- Padding-bottom 32px (`--s6`). The header is 250–291px from the top of the page, nav included.

## 2. The gallery: full bleed, one large frame plus a 2×2
- **Edge to edge, at every width**, as in the reference. The photographs are the one element allowed past the text edge.
- **Height:** `H = clamp(300px, min(35vw, 760px, 100svh − 300px))`. 35vw gives 504px at 1440. The cap is 760px. The `svh` term keeps the whole gallery on short screens.
- **Columns:**
  - The large frame is `M = min(50vw, 1.78·H)`. It is half the width, as in the reference, and never wider than 16:9, so a 3:2 car keeps its silhouette.
  - On its right, a 2×2 of equal tiles. Gap 4px (`--s1`) everywhere, seams only: no borders, no radius.
  - Every tile crops with `object-fit: cover`.
  - The large frame uses `object-position: var(--focal, 50% 58%)`, set per car and checked on the render at the 16:9 extreme. Small tiles use `50% 50%`.
- **At 3440, where a 2×2 tile would pass 2.2:1:** the right block gains a third column (1+6) when the car has ≥ 7 photos. With fewer photos it stays 1+4 and the tiles crop wider. This is the one judgment call; the alternative is 2.75:1 detail strips.

| viewport | header → gallery | H | large frame | small tiles |
|---|---|---|---|---|
| 1280×650 | 250 → 600 | 350 | 623 | 2 columns of 324×173 |
| 1440×900 | 260 → 764 | 504 | 720 (1.43) | 2 columns of 356×250 |
| 1920×960 | 283 → 943 | 660 | 960 | 2 columns of 476×328 |
| 2285×1262 | 289 → 1049 | 760 (cap) | 1142 (3:2) | 2 columns of 567×378 |
| 2560×1300 | 291 → 1051 | 760 | 1280 (1.68) | 2 columns of 636×378 |
| 3440×1300 | 291 → 1051 | 760 | 1353 (16:9) | 3 columns of 692×378 |

- **Content of the tiles.**
  - The large frame is the listing's lead frame: the SRP card's frame, never one with baked-in text (Senna frame 1).
  - Tiles 2–5 (or 2–7) come from `mosaic: [...]` in the data, in this order by default: rear three-quarter, profile, interior, detail.
  - 4:3 lot photos (Acura) use the same geometry: cover trims about 7% at 1440.
  - The viewer always shows every frame whole.

## 3. Gallery controls (the platform set, redrawn)
- **‹ ›:** straight 48px square keys on a `rgba(11,12,13,.58)` tone.
  - Placed **16px from the far left and far right edges of the viewport, centred on the whole mosaic**, as in the reference.
  - They **page the whole set**: photo i+1 becomes the large frame and the tiles shift by one. The set wraps at the ends.
  - All five frames crossfade, exit before enter, 500ms. The ← and → keys do the same while the gallery has focus.
  - The keys are always visible: the platform shows them, and touch needs them.
- **Counter:** "1 / 29" at the large frame's lower left, inset 16px, on the same tone. Padding 8px 16px, 15px type. Text never touches its plate (I6).
- **"Full screen":** a word key at the large frame's upper right, inset 16px.
- **The last tile:** a .58 ink veil, a 20px grid glyph and "SEE ALL 29 PHOTOS". 14px Inter 500, tracked .12em, centred, with at least 24px of air to the tile's edges. The veil lightens to .42 on hover.
- **Hover on any tile:** the image scales to 1.025 over 1.1s and the cursor is `zoom-in`.
- **Focus and click:**
  - Tiles are `<button>`s with an inset 2px ivory ring.
  - A click opens the viewer at that frame.
  - "See all" opens the viewer's grid mode: all N frames at 3:2 in 3–4 columns.
- **Viewer:**
  - A full-screen ink layer with the frame contained and whole.
  - Controls: ‹ ›, swipe, the arrow keys, Esc, and the counter.
  - Focus is trapped while it is open and returns to the tile that opened it. `data-lenis-prevent`.
  - The next frame is prefetched. Reduced motion: cuts instead of crossfades.

## 4. Price and Inquire reachable together: the decision
- **At load, the price is on the title's line and the action is the nav's Inquire.** The nav is sticky and always on screen. On the VDP it opens the Inquire panel prefilled with this car (direction §4.8).
- At 1440×900 the first screen therefore holds the identity, the price, the action and the whole gallery, at zero extra height.
- **Rejected: a bar appearing once the gallery is passed.** At load, the moment that matters, it is absent. Once it appears, it covers the card that has just risen into view.
- **Rejected: lowering the gallery so the card's row starts on the first screen.** It would break the reference's 35vw proportion for a strip of card.
- **After scrolling,** the card below takes over (§5). The header price and the card's total are never on screen together.

## 5. Below the gallery: spec tiles on the left, the sticky price card on the right (first-screen fit)
- The row starts at gallery bottom + 32px.
- **Card:**
  - Width `clamp(360px, 28vw, 480px)`. At ≥ 2400 it is `min(960px, 30% of W)` and splits into two inner columns.
  - Right edge at `100vw − --pad`.
  - Tone `rgba(239,237,232,.07)`, no border, padding 24px.
  - `position: sticky; top: calc(var(--navh) + 16px)`. It releases where Contact ends. If it is taller than `100svh − navh − 32`, it does not stick.
- **Card order:**
  1. **Price block.**
     - The listing's own price lines (`priceLines`), as label and amount rows, 15px, amounts tabular and right-aligned.
     - Then a hairline, then "Total" (14px) and the figure in display 40–48px.
     - With no lines: "Price" and the figure only. "Price on request" at 32px.
     - Never an invented fee.
  2. **Primary key:** "Inquire about this car". Full width, 56px, ivory fill and ink type.
  3. **Two secondary keys:** "Call (704) 248-0009" (`tel:`) and "Schedule a test drive". 48px straight hairline keys, side by side when the inner width is ≥ 360, otherwise stacked.
  4. **CARFAX badge.**
     - CARFAX's official "Show me the CARFAX" artwork, unaltered. Use the white-plate variant: on ink it stands as its own object, so do not recolour it.
     - Use 1-Owner only when the listing's CARFAX data says so.
     - Height 40px, at its native ratio, with 16px clear space.
     - It links to the platform's CARFAX partner URL by VIN, as a PLACEHOLDER until confirmed. It is hidden when there is no VIN.
  5. **Quiet text keys** (16px, 44px rows, a › that moves 4px on hover):
     - Value your trade · Apply for financing · Window sticker (only if the listing has one).
     - Each opens the platform's standard form or page as a marked PLACEHOLDER.
  6. **Save · Share · Text to phone:** a 20px glyph plus the word, 15px.
- **Left lane:** from `--pad` to the card minus 48px.
  - Spec tiles, up to 10: tone, `auto-fill minmax(200px, 1fr)`, label 14px `--ivory-3`, value 18px.
  - Then the sections (§7).
- **At 1024–1279** the card stands full width under the spec tiles, not sticky, in two inner columns.

## 6. Fewer photos, and the phone
- **1–4 photos** (Ghost, Phantom): the same header, then no mosaic and no empty tiles.
  - The one photo shows whole at its source ratio, at x = `--pad`.
  - Height `min((W − card − 48px)/r, 100svh − 300px)`.
  - The card stands beside the photo, top-aligned with it (C25), so price and Inquire sit on the first screen.
  - At ultra-wide the photo may widen toward 16:9 by focal crop, and the card lane takes what is left, so there is no void.
  - 2–4 photos page with ‹ › and the counter on that photo.
- **Phone (< 768):**
  - The header first, at `--pad` 24px: the back link, the H1 at 32px on two lines, the meta line, and the price at 24px.
  - Then the gallery, full bleed: one frame at its source ratio (390×260 for 3:2), `scroll-snap` swipe, the next frame peeking 16px.
  - The counter at lower right and "Full screen" at upper right, on plates. No arrows.
  - Then the card's content, unboxed:
    - Inquire, full width.
    - Call | Test drive, side by side (accessible name "Schedule a test drive").
    - CARFAX.
    - The text keys.
    - Save · Share · Text.
  - **The foot bar:** ink, with the price, a call glyph that has an accessible name, and "Inquire".
    - It shows on phones and at 768–1023 only, while the card's Inquire is off screen, the panel is closed and the footer is out of view.
    - The page reserves its height. Reduced motion: no slide.
  - **Persistent layers:** at most two, the nav plus either the sticky card or the bar (U10).
- **768–1023:** the phone order. The gallery is a 3:2 swipe stage, full bleed.

## 7. Below the first screen
- **Stacked sections (the Prestige model),** with an in-flow anchor row under the spec tiles: Overview · Equipment · Finance · Photos · Contact.
  - **No tabs (the Vegas model):** tabs hide content from scanning and from find-in-page, and their height jumps on every switch (Alex, 28 Nov: "ne dolzhna skakatj").
  - **No sticky section nav:** it would be a third persistent layer.
- **Sections, in order:**
  1. Overview (68ch).
  2. Options & Equipment: only when the listing has them.
  3. Finance calculator: a platform PLACEHOLDER; custom listboxes, never a native `<select>` (I6).
  4. Photos grid: all N at 3:2, 3 columns.
  5. Contact, inline: the Inquire fields, prefilled.
- **Then, full width:**
  - Related vehicles: homepage cards in a scroll-snap row with ‹ ›.
  - The dealer block, with the listing's hours (CP8).
  - The footer.

## 8. Rejected
- **Round arrow buttons:** they are not our system.
- **Price, title or CTA on a scrim over the photo:** it fails over white studio frames and covers the car.
- **A large frame wider than 16:9:** it cuts the car.
- **A thumbnail strip:** postage stamps, already rejected.
- **A 1-photo mosaic,** or a photo boxed in a void.
- **A repeated price card,** or a bar shown together with the card.
- **A native select.**
