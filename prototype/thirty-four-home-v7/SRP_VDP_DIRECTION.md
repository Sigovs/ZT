# ZT Automotive Collection — SRP and VDP direction

10 Dec 2026 · art direction for `inventory.html` (SRP) and `vehicle.html?car=<id>` (VDP), both inside `prototype/thirty-four-home-v7/`. The SRP is built first, then the VDP, with the McLaren Senna as the first car. Written for the `designer` agent. Alex reviews this before anything is built.

Read first: `../../CLAUDE.md` (the feedback log is binding), `CREATIVE_MEDIA_PLAN.md` round 4 (the 11 cars), and Design DNA (`design-dna` skill).

---

## 0. What the evidence decided before any idea

- **All 11 listing photographs come from one studio.** McLaren Charlotte and Rolls-Royce Motor Cars Charlotte shoot every car on the same white cyclorama and light tile floor. The card frame is always the front three-quarter view, nose to the right, from a low camera. The set is already registered: one floor, one light, one angle. Few dealers have that, and both pages are built on it.
- **The listings are uneven, and the pages must hold that.** Read 10 Dec 2026:
  - **Senna (c-5340):**
    - 32 frames, plus a lead frame that has a logo and text overlay.
    - Fields: price, year, make, model, body style, mileage, condition, drivetrain, engine, exterior, interior, stock, VIN.
    - No option list. Its highlights are printed on the lead frame: "Visual carbon fiber body · Solar Yellow ext detail · Bespoke front fenders & end plates · Solar Yellow brake calipers · MSO Defined CF satin sills".
  - **Black Badge Ghost (c-4623):** the same fields plus about 45 option lines, grouped, with option prices.
  - **Shape:** a VDP shows 0, 5 or 45 equipment lines depending on the car.
- **Nobody marks "Certified".** Neither showroom site has a certified section, and no listing has a certified flag. The menu promises Certified anyway.
- **Each listing is published by a showroom, not by a brand.** The Czinger 21C, the Koenigsegg Regera and all three Ferraris are listed on charlottemclaren.com, at 6010 Kenley Lane. We know who lists a car, not where it is parked.
- **"240 in stock."** This is the 24 Nov feed count (FACETS). Only 11 cars have been read. Per brand, from FACETS (24 Nov): McLaren 29, Rolls-Royce 64, Ferrari 35, Koenigsegg 1, Czinger 1.

---

## 1. The idea, and how both pages belong to the homepage

**SRP — One floor of real cars.** The Collection's cars were photographed in the same studio from the same corner. They stand side by side, so the buyer compares the actual cars at one scale with one set of facts, and the page says plainly that these are 11 of 240.

**VDP — The walk-around.** The buyer circles this one car through the showroom's own photographs. Every feature the listing names is shown on the car, not listed beside it.

**One system, not two microsites.** Everything below is reused from v7 as it is. Nothing gets a second version.

- **Chrome.** The nav arrives in its stuck state (the dark bar with the short ZT A logo), because both pages open on a light ground. The mega menu, the Inquire panel and the footer are reused unchanged.
- **Ground.** Both pages use the Collection section's paper grey `#cacaca`. Ink and ivory are used as on the homepage, with no new colors.
- **The car card** is the homepage Collection card: the same component, the same hover, and the same save / share / text tools. Whatever Alex decides on the open question "white cards: keep or redo" applies to all three places at once.
- **Type:** Inter Tight display and Inter text, at the homepage sizes. Keys are straight rectangles.
- **Two approved mechanics are reused, once each:**
  - The city switch's **joined straight keys** become the SRP's condition filter.
  - The mega menu's **large words on hairlines that change the frame beside them** become the VDP gallery.
- **The map's WHERE layer** (city large, then the address in the display face as the directions link) becomes the VDP's showroom block.
- **The 34° line** appears only where it already lives: the card's hover plate. No other slant appears on either page.
- **Not reused:** the drawn word "The Collection". It is the homepage's arrival. The SRP is the room itself, and repeating the drawing would weaken it.

---

## 2. Semler Premium: what is taken, what is not

- **Taken:** the SRP still behaves as an SRP (count, filters, sort, cards) and gets its quality from scale and subtraction, not from disguise. https://semlerpremium.dk/showroom/?leasingTypes=Flexleasing
  - **Not taken:** the left filter rail that takes 30% of the width, pill chips, location badges and logos on the photographs, the "Quick View" step, and the floating round Filter button.
- **Taken:** the order desire → inspection → facts → equipment → related cars, with the data broken into deliberate groups instead of one table. https://semlerpremium.dk/brands/porsche/911-gt3-11cec851-9b66-4905-a234-005f24fb800a/
  - **Not taken:** the portrait video set into the first screen, the pill spec bar, the floating Kontakt button, the ambient curtain film, the brand-marketing paragraph, and leasing of any kind.
- **Taken:** the click from SRP to VDP feels like one system. Collection scale opens into product scale, so ours carries the same photograph across the click.
- **Corrected from Semler's own weaknesses:**
  - Price and data are not repeated in several places. The first-screen band and the record hold different facts.
  - The sticky bar never hides a heading at rest; room is reserved for it.
  - The related cars are the same card as the SRP, so the page does not fall back to a stock grid at its foot.
- **Kept from neither site:** their palette (the lime accent), typefaces, rounded pills, or any component taken one to one (U27).
- **Anti-reference (RM Sotheby's):** the page must not fall into a metronomic CMS grid after the first screen. The VDP holds its standard down to the related cars and the footer (C19).

---

## 3. SRP — `inventory.html`, top to bottom

**Masses (1440):**

1. The stock sentence and the filter row.
2. The floor: the grid of cards.
3. The route to the rest of the stock.
4. The footer.

The first screen shows the sentence, the filters and the first row of three real cars (C18).

### 3.1 Header and stock line

- **H1** (visually prefixed "Inventory:" for screen readers): the honest sentence in Inter Tight, at the size of the homepage "240 in stock." line.
  - Default: **"Showing 11 of 240."**
  - Under it, Inter 16px in ink-soft: **"240 in stock as of 24 Nov 2026 · listings read 9–10 Dec 2026."** (CP5).
- **The sentence rewrites itself with the filters:**
  - "Showing 3 McLarens of 29." The 29 is the FACETS count, dated.
  - "Showing 4 new cars." There is no "of": no dated source counts the conditions.
  - The "of N" appears only where a dated source count exists.
  - **Never subtract** a 24 Nov number from a 9 Dec one.
- No eyebrow, no hero photograph and no drawn word. The cars are the image.

### 3.2 Filters

One row under the sentence at 1024 and up. The order follows the menu.

- **Condition.**
  - Four joined straight keys: **All · New · Pre-owned · Certified**, each with its count as a superscript (All 11 · New 4 · Pre-owned 7 · Certified 0).
  - It uses the city switch's construction:
    - 48px high, Inter 500.
    - The chosen key is filled ink, with its fill rising from the foot, as Inquire does.
    - The others carry an ink hairline, and their word rolls over under the pointer.
  - Built as aria-pressed buttons in a group; the arrow keys move between them.
- **Brand.**
  - Names in type, not logos (the menu and map rejected logos in lists): **All brands · McLaren 3 · Rolls-Royce 3 · Ferrari 3 · Koenigsegg 1 · Czinger 1**, in the hero's order.
  - Counts are of what a click returns. Single choice.
  - Hover: the word rolls over and the others dim (the approved main-nav hover). The chosen one is full ink and the others ink-soft. A second carrier marks the selected state: weight 500 against 400.
- **Not now.** Year, price, miles, body and showroom ranges exist in the data layer but stay hidden until the feed has more than 24 cars. Range filters over 11 cars are content invented to fill a form (CP7).
  - When the feed arrives, use the approved feed-proof dropdown pattern: TECHNIQUES.md §7, "SRP dropdown filters", options built from the stock with counts.
- **Behavior.**
  - Instant, with no Apply key and no reload.
  - Results swap by crossfade, exit before enter (`base` 250ms).
  - The grid area keeps its height until the new set is in, then settles. Nothing above the grid moves (U14).
  - A filter change is announced in the existing `aria-live` status.
- **URL state.**
  - `inventory.html?condition=new|pre-owned|certified&brand=mclaren|rolls-royce|ferrari|koenigsegg|czinger&sort=…&compare=<id>,<id>`
  - Defaults are left out of the URL. Changes use `history.replaceState`, so Back leaves the page instead of undoing clicks.
  - Every state can be shared as a link.
- **Menu landings** (the homepage menu links change to these):

  | Menu link | Lands on |
  |---|---|
  | All inventory | `inventory.html` |
  | New | `inventory.html?condition=new` |
  | Pre-owned | `inventory.html?condition=pre-owned` |
  | Certified | `inventory.html?condition=certified` |

  "Browse all 240" also goes to `inventory.html`. Remove `data-placeholder="listing page not built yet"` from the menu links.

### 3.3 Sort

- At the right end of the filter row, built as the homepage "find" form's select: a label above it, then the value and a chevron. A native `<select>`.
- Options:
  - **Price, high to low** (default)
  - Price, low to high
  - Year, newest
  - Miles, lowest
- "Price on request" cars sort last in both price orders. Their price is unknown, so the order must not imply one.
- There is no "Featured" or "Newest listed": we have no listing dates and no editorial ranking we could defend.

### 3.4 The card

- **The homepage Collection card, unchanged:**
  - The photograph is 3:2: the listing camera's native frame, never cropped, `--pos` left at the center.
  - Under the photograph, on the card's white: the brand mark, the model in Inter Tight, then the facts row: condition and year · miles · price at the right, all with tabular figures.
  - The price wording is "Price on request", as on the homepage.
- **Hierarchy:**
  - The car (photograph) first.
  - The model name second.
  - The price third, then year and miles.
  - Condition is part of the year ("Pre-owned 2019"). There is no badge.
- **Never on the card:** location badges, showroom names, finance figures, "new arrival" flags, borders, or a second call to action.
- **Hover:** the approved v7 hover. The text rises, the photograph's foot gives way by the same amount, the slim 34° "View Details" plate appears, and the light comes from its right corner. On touch, "View Details" is visible without hover (U26).
- **Link:** `vehicle.html?car=<id>`. Not the dealer site any more; the dealer listing becomes a secondary link on the VDP.
- **Tools:** Save, Share and Text stay. Add a fourth, **Compare**, built the same way: aria-pressed, the same glyph weight and a "Compare" tip.

### 3.5 Grid density

- One grid, on the page grid (the `--pad` margins and the `--wide` cap, like every section).
- Equal cards, because comparison needs one base (C23, DNA9).
- Row gap larger than column gap, so rows read as a floor line.

| Width | Columns | Notes |
|---|---|---|
| 1920 | 3 | Cards about 500px wide. The words stop at `--wide`. |
| 1440 | 3 | Cards about 400px wide. The first row's photographs sit above the fold. |
| 1024 | 2 | |
| 768 | 2 | The facts row wraps: the price on its own line under year and miles, measured, no orphans. |
| 390 | 1 | Full width inside 16px margins. |

**Phones (authored, not shrunk):**

- The sentence is about 40px.
- The condition keys stay on screen as one joined row of four (14px labels; measure them; if they do not fit, use two by two).
- Brand and sort move into a **"Filter and sort · 11"** straight key fixed to the foot.
  - It opens **the Inquire panel's frame**: the same side panel, the same motion, the same close.
  - It is never a second overlay system.

### 3.6 Signature move: Compare on one floor

- Choosing **Compare** on two or three cards raises a straight ink band at the foot of the screen.
  - It reads "Compare 2: Senna, Elva", with a "Compare" key and a "Clear" key.
  - On phones it takes the filter key's place, so only one bottom layer shows at a time (U10).
- **Compare** replaces the grid in place (`?compare=` in the URL, no overlay).
  - The sentence becomes "Comparing 2." with "Back to 11 cars".
  - The chosen photographs stand side by side in identical 3:2 boxes. They are one studio, one angle and one floor, so they register on the floor line without retouching.
  - Under them run identical fact rows: Price · Year · Condition · Miles · Exterior · Interior · Engine · Drivetrain · Listed by.
  - A field that a listing does not give is left empty with an en dash and is never filled.
  - One action per car: "View this car".
- **Why it belongs here.** It is the one SRP job Alex named ("comparing"), and these photographs allow a true one-base comparison, which most dealer sets do not.
- **What it does not claim.** It says nothing about the cars' relative size. The photographer framed each car to fill the frame.

### 3.7 States

- **Empty.** A designed state, not a blank. In practice it appears for **Certified**, and for any brand and condition pair with no car.
  - The sentence: **"No cars marked certified."**
  - One line under it: "None of the listings shown here is marked certified. The team can tell you which cars carry a manufacturer program."
  - Two keys:
    - "Ask about certified cars": opens Inquire with the topic filled in.
    - "Show all 11".
  - Mark it `data-placeholder="certified undefined"` until ZT says what Certified means. It could mean McLaren Qualified, Rolls-Royce Provenance or Ferrari Approved.
- **Loading.**
  - The data is a local file: one source both pages read, never fetched from a third party, so the data has no loading state.
  - Images: each 3:2 box is painted the studio-wall white while its file arrives, so nothing shifts.
  - The first three cards are eager; the rest are lazy.
- **Error.**
  - If a photograph fails, the card keeps its box, name and facts, with "Photograph unavailable" at 14px.
  - If the data file fails, show a sentence and links to both showrooms' inventories. Never "0 cars".
- **Short results (1 to 2 cars).**
  - Cards keep grid size, left-aligned; they are never stretched.
  - The empty columns hold **the route** (3.8) instead of leaving a hole.
- **Long results** (when the feed lands):
  - Show 24, then a straight "Show 24 more" key with "24 of 240" beside it, using `?page=`.
  - No infinite scroll: the footer and the route must stay reachable.

### 3.8 The route to the rest

At the foot of the grid, the honest close, in the map's WHERE layer typography:

- **"The other cars are listed at the showrooms."** Then two directions-style links:
  - "All inventory at McLaren Charlotte ↗"
  - "All inventory at Rolls-Royce Motor Cars Charlotte ↗"
- When filtered by brand: "29 McLarens in stock as of 24 Nov 2026 · See them all at McLaren Charlotte ↗".
  - No subtraction; the date stays on screen.

---

## 4. VDP — `vehicle.html?car=<id>`, top to bottom (first car: the McLaren Senna)

**Masses (1440):**

1. Arrival.
2. The walk-around.
3. The record.
4. Equipment, only if the listing has it.
5. Where it is listed.
6. More from the Collection.
7. The footer.

### 4.1 Arrival (first screen, the peak)

- **The frame.** On the paper-grey ground, the card's own frame (Senna frame 3): 3:2, never cropped, as large as the screen allows under the nav, with room for one band beneath.
  - About 1080 × 720 at 1440 × 900.
  - About 1326 × 884 at 1920 × 1080.
  - Its four edges dissolve into the paper grey: the approved "pictures dissolve on all sides, no cut edges".
  - The white studio becomes a pool of light on grey, so the car is the lit object, with no frame line.
- **The band beneath the frame** shares the frame's left edge (C25):
  - The brand mark and the model in display size: "Senna" at about the map's city size.
  - Then "Pre-owned 2019 · 7,826 mi" and **$2,999,996**, with tabular figures.
  - At the right:
    - The primary key **"Inquire about this car"**: straight, ink fill.
    - The secondary key **"Call McLaren Charlotte (704) 248-0009"**: a straight hairline key, `tel:`.
  - Under the keys, one quiet row: Save · Share · Text to a phone (the card tools, with words).
- Above the band, at the left: "← 11 cars", a back link that keeps the SRP's query.
- **Phones (authored):**
  - The model and price come first on the grey, then the frame at full width and 3:2.
  - Then the facts, then the two keys stacked at full width.
  - The frame is not cut to a portrait crop: these photographs are wide and the car must stand whole.

### 4.2 The walk-around, and the VDP's signature move

- **The mega menu's composition and mechanic at page scale.**
  - **The stage** at the left, about 8 columns: one frame at a time, 3:2 uncropped.
    - Frames swap by crossfade, exit before enter (`stage` 700ms).
    - Keys: ← and →, swipe, and the left or right half of the frame (a cursor arrow shows which).
  - **At the right, about 4 columns:** the listing's own highlights as large words on hairlines, exactly as the menu rows.
    - Hovering or focusing a row turns the stage to the frame that shows that feature, as the menu rows change the menu photograph.
    - A row with no frame that shows it is plain text: no arrow and no hover.
- **Signature move: "Shown, not listed".** The words the dealer wrote about this car point at the car. That is what the buyer wants from a listing: to see the claim on the car.
- **Under the stage:**
  - A hairline progress line, cut into the chapters the frames fall into: **Exterior · Doors · Cockpit · Details**. The labels are 14px and clickable.
  - The index ("07 / 30").
  - **"All 30 photographs"**, which opens a vertical viewer: large frames stacked, with chapter headings and no thumbnail grid. It is full screen, with Escape and focus return.
- **Senna rows, in sentence case, from the lead-frame overlay (read 10 Dec 2026).** The frame matches are suggestions; the designer confirms each at 1:1 or drops the link:

  | Highlight (sentence case) | Frame that shows it |
  |---|---|
  | Visual carbon fiber body | 10 (profile) |
  | Solar Yellow exterior detail | 27 |
  | Bespoke front fenders and end plates | 30 (wing end plate); fender in 29 |
  | Solar Yellow brake calipers | 24 |
  | MSO Defined CF satin sills | 19 (door open) |

- **For other cars:**
  - **A Rolls-Royce with 45 option lines:** at most six rows, chosen from options a frame actually shows. The rest go to 4.4.
  - **A car with no highlights:** the rows become the chapters, with the same mechanic.
  - **A car with only its card frame** (until its gallery is processed): no stage. The arrival frame alone, and "More photographs at McLaren Charlotte ↗".
- **Gallery discipline (dealer photographs):**
  - Use the `/l/` 1920 × 1280 frames.
  - **Drop the lead frame and frame 2** (logo and text overlays). Frame 1 is empty on the server.
  - Clean the showroom watermark on every frame used, with `assets/stock/real/orig/unwatermark.py` (the round 4 method). Keep the untouched originals in `orig/`.
  - Check each frame at 1:1 for people, reflections of the photographer, and clutter. Drop any that has them and record why.
  - Never crop, fill or re-light a frame. The frame order is the dealer's own walk-around (exterior 3–10, doors and cockpit 11–21, details 22–32), and it is kept.
- **Phones:**
  - The stage runs full width; swipe is the main control, with ← and → keys under it.
  - The highlight rows follow under the stage at about 20px; tapping one turns the stage and scrolls it into view.
  - Chapters show as the segmented line.

### 4.3 The record (spec plate)

- **Only the facts the first band does not already show:**
  - Body style · Drivetrain · Engine · Exterior · Interior · Stock · VIN, in the listing's order.
  - Inter 16px with tabular figures, in two columns of label and value, separated by space, with no rules or boxes.
- **Senna:**

  | Field | Value |
  |---|---|
  | Body style | Coupe |
  | Drivetrain | RWD |
  | Engine | 4.0L twin-turbo V8 · 789 hp · 590 lb-ft |
  | Exterior | Carbon |
  | Interior | Black |
  | Stock | KW800382 |
  | VIN | SBM15ACA7KW800382 |

- **A field the listing does not give is left out, not dashed.** Dashes belong only in Compare, where rows must align.
- The last line is "The full listing at McLaren Charlotte ↗" (the source, which a buyer may want) and "Listing read 10 Dec 2026".

### 4.4 Equipment (only when the listing has an option list)

- **The Senna has none**, so this section is omitted, not shown empty.
- **For a Rolls-Royce:**
  - The listing's own groups (Exterior options · Interior style · Interior options · Personalization · Other) become columns of 16px lines.
  - Three columns at 1440, two at 1024 and 768, one on phones.
  - Sentence case; spelling made American ("color").
- **Left out:**
  - Option prices. They are the factory option prices, not this car's price, and would read as an invoice.
  - Service lines with no buyer value: "Refrigerant", "Oil service int.".
  - The lease and finance line.
  - "Extended warranty available". It is a promise; it stays out until ZT confirms it (CP6).

### 4.5 Where it is listed

- In the map's WHERE layer:
  - **"Charlotte, NC"** large.
  - Under it, **"6010 Kenley Lane"** in the display face as the directions link.
  - Then the dealership's name, its sales number, and its hours **as the listing page publishes them: Mon–Sat 10 am – 7 pm, Sun closed (read 10 Dec 2026)**.
  - Then two quiet links from the same dealership: "Finance application ↗" and "Value your trade ↗". Both URLs are already on the homepage.
- **The wording is "Listed by McLaren Charlotte", never "at Czinger Charlotte" or "in the showroom".** We know who lists the car, not where it stands (CP8). This matters for the 21C, which Czinger Charlotte would otherwise appear to hold at South Tryon.
- No photograph and no globe. The map is the homepage's; repeating it here would be a second peak.

### 4.6 More from the Collection

- **Three cards**, the SRP card unchanged:
  - Same brand first: for the Senna, the Elva and the 750S Spider.
  - Then filled by the nearest price.
  - Never the car on screen.
- The row ends with "All 11 cars →" to `inventory.html`.
- Phones: two cards stacked, then the link.

### 4.7 Sticky price / CTA bar

- **Yes, one.** It follows the approved "Car bar" (TECHNIQUES.md §7), redrawn in ZT's language:
  - A straight ink band at the foot.
  - Desktop: "McLaren Senna · 2019 · $2,999,996", then "Call", then "Inquire about this car".
  - Phones: the price, then a call glyph with an accessible name, then "Inquire".
  - No thumbnail: postage-stamp pictures were rejected.
- **It appears only after the arrival band has left the screen.** It steps aside at the footer and while the Inquire panel is open.
- The page reserves its height at the foot, so nothing ends under it. It is the only persistent layer besides the nav (U10).
- Reduced motion: no slide; it appears in place.

### 4.8 Inquire, prefilled with this car

- Every Inquire on the VDP opens the same panel: the nav key, the arrival key and the bar key.
- **In the panel:**
  - **The car** is pinned under the heading as one line of type: "2019 McLaren Senna · Stock KW800382 · $2,999,996", with "Not this car" to clear it.
  - **Brand** is preset to McLaren.
  - **The message** starts as "I'm interested in the 2019 McLaren Senna (stock KW800382)."
  - A hidden field carries the car's `id`.
- **Unchanged in the panel:**
  - The lede. Who replies is not confirmed, so we do not promise it.
  - The placeholder state: the form is not connected.

### 4.9 Edge states

- **A car no longer listed** (two of the 11 changed between 24 Nov and 9 Dec):
  - The VDP for an unknown or removed `id` says "This car is no longer listed."
  - Below that: the three nearest cards, and "All 11 cars".
  - It never says "sold": we cannot know that.
- **A long model name** ("Black Badge Cullinan"): the arrival band wraps the name onto two lines at 1024 and below; measured, no orphans.
- **No price** (21C): show "Price on request", with "Inquire" doing the work. There is no fake figure.

---

## 5. Peak, signature move, motion, mobile

| | SRP | VDP |
|---|---|---|
| Peak | The first row: three real cars on one floor under the stock sentence (default sort: Regera, Senna, Elva) | The arrival frame: the car whole in its pool of studio light, with name and price beneath |
| Signature move | **Compare on one floor** (3.6) | **Shown, not listed**: the listing's highlights as menu rows that turn the frame (4.2) |
| Motion role | **SUPPORT** | **SUPPORT** |
| What moves | <ul><li>Results crossfade on a filter change (250ms).</li><li>The sentence's number rolls, like the nav word roll.</li><li>The card hover, as on the homepage.</li></ul> | <ul><li>The stage crossfade (700ms).</li><li>The row roll.</li><li>The bar rising.</li></ul> |
| Reduced motion | <ul><li>Instant swaps; the sentence changes in place.</li><li>The hover's plate is shown without travel.</li></ul> | <ul><li>Stage cuts.</li><li>The bar appears in place.</li><li>The view transition is off.</li></ul> |
| Mobile, authored | Sentence; condition keys; one column; a "Filter and sort" foot key into the side panel; the Compare band replaces it | Name and price first; frame full width at 3:2; stacked keys; swipe stage; rows under the stage; price, call and Inquire bar |

- **One movement between the pages (the technique offer).**
  - Cross-document View Transitions (`@view-transition { navigation: auto; }`).
  - It gives the card's photograph and the VDP arrival frame the same `view-transition-name`, so the photograph the buyer clicked grows into the first screen: the same file and the same angle.
  - This is the "catalog lot opens into its detail view in one move" idea from TECHNIQUES.md §1 (the GSAP Flip row). It is done natively, because Flip cannot cross two documents.
  - **Cost:** low. It needs Chrome/Edge or Safari 18.2+. Firefox does a plain navigation.
  - **Off** for reduced motion and on phones that drop frames.
  - It is an offer: build it last and drop it without loss.
- **Lenis** follows the project rule. The viewer and the side panel are marked `data-lenis-prevent`.

**Budgets:**

- **Height at 1440:** SRP about 3 viewports with 11 cars; VDP about 4–5.5 viewports. Semler's VDP is about 9.
- **SRP images:**
  - The 11 existing 1600px WebP files, with an 800w variant, about 60–85 KB each.
  - The first row is eager. LCP is the first card image, under 2.0 s on Fast 4G.
- **VDP images:**
  - The arrival frame: 1920 WebP, preloaded, up to 220 KB.
  - The gallery loads frame by frame, prefetching the next one, so about 4.5 MB is reached only by viewing.
  - LCP is under 2.0 s.

---

## 6. Data contract

- **One file, read by both pages** (for example `inventory-data.js`, defining one array). It is never typed into either page twice.
- Every car carries `readDate` and `source` (its listing URL).
- **Status key:** **L** = from the listing (dated) · **R4** = media plan round 4 · **F** = FACETS feed, 24 Nov · **D** = decided here · **PH** = visible placeholder.

| Field | Source | Notes |
|---|---|---|
| `id` | D | `2019-mclaren-senna-5340`: year, make, model and the listing number. Used in `vehicle.html?car=` |
| `listingUrl`, `listingNo` | R4 / L | c-5340 etc. |
| `listedBy`, `address`, `phoneSales`, `hours` | L | The listing site's header and footer. McLaren Charlotte for 8 cars, Rolls-Royce Motor Cars Charlotte for 3 |
| `condition` | L | "New" / "Used", shown as **New / Pre-owned** |
| `certified` | — | **Not given by any listing.** It stays `null`; the Certified view is a PH empty state |
| `year`, `make`, `model`, `miles`, `price` | R4, re-read L | `price: null` → "Price on request". Prices change; re-read before each review |
| `body`, `drivetrain`, `engine`, `exterior`, `interior`, `stock`, `vin` | L | Read for the Senna and the BB Ghost only. **The other 9 must be read from their listings**, not inferred |
| `highlights[]` | L | Senna: the lead-frame overlay. Others: the listing's description, if any. Each line may carry `frame` |
| `options{group: []}` | L | Rolls-Royce lists; prices dropped (4.4) |
| `photos[]` | L | Frame number, file, `chapter`, `excluded` with a reason. Only the Senna is processed now |
| `cardPhoto` | R4 | `assets/stock/real/<slug>.webp` |
| `stockCount` 240, `brandCount` | F | Shown with "as of 24 Nov 2026", always |

- **Placeholders that stay visible until ZT confirms:**
  - The Certified empty state.
  - The Inquire form (not connected).
  - The 24 Nov counts (dated, to be re-read).
- **Rights to the listing photographs and data are still to be cleared** (HANDOFF).

**Homepage hook-ups in v7 (small, the same build):**

- The four Inventory menu links (3.2).
- "Browse all 240" → `inventory.html`.
- The homepage cards' links → `vehicle.html?car=<id>`.
- `inquire.js` accepts a car to prefill.
- Recommended, not required: each brand column's "Current range" → `inventory.html?brand=<brand>`.

---

## 7. Risks and judgment calls

**Risks**

- **Gallery production is the real cost.** About 30 frames per car need downloading, cleaning and a 1:1 check. The Senna comes first. The other 10 VDPs ship with their single card frame and a link to the dealer's gallery until each is processed (4.2).
- **Pixels.** The sources stop at 1920 × 1280. The arrival frame is about 1.35× upscaled on 2× screens at 1440 and 1920. That is named here and accepted, because nothing larger exists; it must be judged at 2× (U24).
- **Data drift.** Two of the 11 changed in two weeks, and six prices moved. Every review needs a re-read, and the "no longer listed" state must exist from day one.
- **Hours conflict.** The homepage's enquiry block shows simulated hours (Mon–Fri 9–7, Sat 9–6). McLaren Charlotte's own listing page says Mon–Sat 10–7, Sun closed. The VDP uses the listing's hours. The homepage placeholder should be corrected to match, or removed, before review (CP8).
- **Certified** is promised by the menu, on the client's own list, and defined nowhere. One question for ZT: which program does "Certified" mean?

**Judgment calls**

- **Paper grey, not dark, for both pages.** The photographs are white studio; on ink they would become glowing white boxes, a framed card grid by another route.
  - The considered alternative was a dark "night gallery" SRP and VDP, as Semler's VDP and the Foundations' first idea.
  - It was killed because it also breaks the homepage's Collection section, which already sets these cards on `#cacaca`.
- **Filters cut to condition and brand** for 11 cars, with the feed-proof dropdowns kept ready for 240. Showing range sliders over 11 cars would be form for its own sake.
- **Default sort is price, high to low.** It is honest and opens on the strongest row. "Featured" would be an editorial claim we cannot defend.
- **The VDP gallery borrows the mega menu's mechanic** rather than a slider with thumbnails. Alex approved that mechanic ("da tak luchshe, eto horoshij stilj"), and thumbnails were rejected as postage stamps.
- **The sticky bar on the VDP at every width.** It is the approved Car bar, without the thumbnail. That makes the nav and the bar two persistent layers; each is counted, and the bar steps aside at the footer and while the panel is open.
- **"Listed by"** instead of a showroom claim, and **"no longer listed"** instead of "sold". Both are honest.
- **Left out of the VDP:**
  - Option prices.
  - The dealer's "extended warranty available" and lease lines.
  - All leasing: ZT does not offer it.
- **Option names are spelled in American English** ("color", "personalization"), per Alex's copy rule. The proper names (Galileo Blue, MSO Defined) are kept verbatim.
- **"Price on request" is kept** (the homepage wording) over the listing's "Call for price", so the system says it one way.
- **Not written:** `dna/creative-mix.json`, which the Design DNA method calls for. This file was the one project file allowed. The mix is: the system reused (about 80%), two approved mechanics carried to new jobs, one new interaction (Compare), and one native technique offer (view transition).
