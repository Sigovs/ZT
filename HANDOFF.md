# ZT Automotive Collection — where things stand (23 Nov 2026)

Figma file: https://www.figma.com/design/NkR9bvaMl2D0hUMfB6mOLv/ZT-AUTO-GROUP

## Resume here (9 Dec 2026, evening, Mac)

- **Read first:** `CLAUDE.md`, then this block. Work in `prototype/thirty-four-home-v7/` only. Cache numbers: `v4.css?v=218`, `home.js?v=147`, `map-globe.js?v=30` (number in `home.js` and `V` inside the file).
- **The map (client item 10) is the open decision.** Variants by URL: `?map=night#network` is the one Alex worked on all evening (night globe, city selector, addresses; `map-globe.js`, `map-night.css`, `assets/map/globe/`). Also `?map=globe` (panel over the globe), `?map=p`, `?card=a|b|c|d`. No parameter still opens the first map with the ivory card, which Alex rejected ("polnaja huin ja"). Alex has not yet said to make night the default; when he does, remove the losers.
- **In `?map=night`, on Alex's word:** both cities always visible; no photographs; each dealership's logo before its name; the address is the directions link (no "Get directions"); quiet markers, plain labels; the globe runs under the text with long seamless fades; on a switch the globe zooms out, turns and zooms in while a warm arc of light runs to the chosen city and goes out. Heading "Where to Find Us". Weak: Minneapolis has one dealership, so the right side below it is empty; the phone and tablet cameras have the older tilt.
- **Also done today in v7:** content removed without the client's asking is back from v6 (The house, Buy/sell/trade rows, news, Beyond posts); real listing photographs in the inventory (approved: "its good"); the Service section's pinned film scroll with a new film; News columns swapped, Events and drives out; no logos in the three showroom doors; hero marks in the order McLaren, Rolls-Royce, Ferrari, Koenigsegg, Czinger (the stuck bar keeps the old order).
- **Left on the Mac, not in git:** `assets/stock/real/orig/` (the dealers' untouched listing photographs), `v6/` (PNG export), `MOOD BOARD/map/`, `.playwright-mcp/`.
- **Still open with the client:** item 11 (the Charlotte and Minneapolis line and photograph), then the listing and detail pages. To confirm: Ferrari Minneapolis ownership, "23 dealerships, 20 brands, 6 states", rights to the films and listing photographs; "240 in stock" is a 24 Nov count.

## Earlier the same day (9 Dec 2026, home computer; superseded by the block above where they differ)

- **Read first:** `CLAUDE.md` (the feedback log), then this block. Work in `prototype/thirty-four-home-v7/` only. Never edit v5 or v6.
- **Run it:** `python -m http.server 4173` in the repo root, then http://127.0.0.1:4173/prototype/thirty-four-home-v7/. Current cache numbers: `v4.css?v=204`, `home.js?v=101`, `map.js?v=74`. Raise them after every css or js change.
- **How we work:** Claude names the next change and proposes a solution. Alex approves, Claude implements, and then the next change. Visual and frontend work goes to the `designer` agent with Design DNA loaded, and to the `art-director` agent when the direction is open. The quality bar is the official ferrari.com, koenigsegg.com, mclaren.com and rolls-roycemotorcars.com.
- **Inventory menu images:** these are now a generated salt-flat sequence of the five brands, a disclosed synthetic image made at Alex's request. All four are wired in `index.html`:
  - All inventory: `menu-inv-all-brands.jpg`
  - New: `gen-menu-inv-2-walk.jpg`, a walk-in at a new angle
  - Pre-owned: `gen-menu-inv-3-detail.jpg`, the Ferrari nose in detail
  - Certified: `gen-menu-inv-4-driver.jpg`, the view from the driver's seat
  
  The prompts and sources are in `assets/img/menu-inv.provenance.json`. The other `gen-*` and `menu-inv-*` files are drafts and are not wired.
- **Map fix:** `map.js` keeps only the doors whose foot reads ", NC". The third (Minneapolis) door had crashed the map. Every door's foot text must keep the "City, ST ZIP" format.
- **Third audit round is done and reported to Alex, with no verdict yet.** The page is 14,534 px.
- **Six questions are still waiting for Alex's answer:**
  1. **The house.** Replace the slogan "A national presence. / A personal approach." with the client's line, for example "In Charlotte & Minneapolis.", which is client item 11. Then wait for the client's photograph. The present Kenley interior is a soft 1280×720 frame, and the red car is cut at the edge.
  2. **News.** Either keep the two Collection stories without the Foundation column (the Ron Carter / Alvin TX story) and the empty Events, or drop the section and move "All press" to the footer.
  3. **Pins.** Shorten the Collection strip pin and the brands hold, about 4,200 px between them, to bring the page down to about 10k px.
  4. **Inventory cards.** The white rounded cards from the approved v6 base: keep them or redo them.
  5. **Footer note.** Add a line in the footer saying the menu images are generated: yes or no.
  6. **Films.** Look for 1080p Czinger and Ferrari films: yes or no.
- **Client list of 8 Dec, still open:**
  - **Item 10, the map.** Show luxury locations only (NC and Minnesota), with the brand logos on the map. Minnesota is not in the map model yet.
  - **Item 8, inventory strip.** It needs the showrooms' real car photographs.
  - **Item 11.** Wait for the client's photograph.
  - **Then:** the listing and detail pages.
- **Ferrari ownership:** Twin Cities Performance Ferrari is ZT's according to the client only. Public records say Lithia bought it in 2024, so the client must confirm.
- **Nothing is verified yet in:** Safari, a real phone, or real mouse hover.

## Start here (24 Nov 2026, end of day, Mac)

- **8 Dec 2026: newest is `prototype/thirty-four-home-v7/`**, an exact copy of v6 as the client saw it (8aa423f), the approved base. The client's feedback of 8 Dec (hero text out, brand marks larger, brands beside the logo, Inventory first with a dropdown, Ownership to Service, luxury brands and locations only, "240 in stock" without Charlotte, real car photographs, Ferrari of Minnesota / Twin Cities, map with logos, "in Charlotte and Minneapolis" with their photograph, History out) goes into v7; then the listing and detail pages. v5 and v6 stay as they are. The map pin stop is still in `git stash` (not in v7).
- 8 Dec 2026, done in v7 (pushed): hero text removed (h1 visually hidden), brand marks larger on one line with the key at the foot, no jump on a click, lift on hover; new main-nav hover (word rolls, others dim, Inquire fills ivory); Inventory first with a full-width dropdown band (approved: "eto horoshij stilj"; New / Pre-owned / Certified are PLACEHOLDERS to the strip until the listing page exists); brand marks beside the logo only on the stuck bar; on the stuck bar the wordmark becomes "ZT" (`assets/zt-short.svg`, cropped from the wordmark) and the bar is always dark. 9 Dec: Ownership renamed Service everywhere (anchor `#service`); Brands menu luxury brands only, as a half-height band; Inventory and Brands open one panel with two contents (navdrop.js is no longer loaded). After Alex's 1/10 on the card grid, the panel was rebuilt with the art-director agent as a viewfinder: one large colour photograph (2:1) left, the list as large words on hairlines right, rows dividing the photograph's height, the next photograph cut in along the 34-degree line; classes `.mega__frame`, `.mega__list`, `.mrow*` (not `.row`, which the v1 rules in home.css still style). Not yet reviewed by Alex; short logo ZT + boxed A from the wordmark's own letters. Next on the client list: "240 in stock", real car photos, Ferrari of Minnesota, map, national presence copy, History out; then listing and detail pages. Work one item at a time, only the one Alex names. Open: where the dropdown style goes in "our DS" (design_dna, Jarvis or Figma). Later on 9 Dec (local, not reviewed by Alex):
  - **Brands rows.** The ivory "View inventory" box is gone. A row is now mark, town and arrow, all on the row's vertical centre (within 0.5 px at every width). Under the pointer or keyboard focus, "Showroom ↗" (quiet) and "Inventory" (ivory, beside the arrow) appear. The whole row now opens the brand's inventory; before, it travelled to the brand column. Keyboard focus turns the row's hairline ivory. Touch screens and the Menu sheet show "Showroom ↗" all the time, and on phones it sits under the town.
  - **Brands photographs.** There are five new official photographs, one cool low-key series (`menu-*.jpg`, sources in `CREATIVE_MEDIA_PLAN.md`). The Inventory panel has four synthetic parking-deck images (`menu-inv-*.jpg`, Alex's exception to the no-AI rule).
  - **Desktop menu.** There is no Close button on desktop. The panel closes with a second click on its word, a click outside, or Escape. Inquire keeps its place, because the page reserves the scrollbar gutter (`scrollbar-gutter: stable`).
  - **Ferrari of Minnesota.** It is now Twin Cities Performance Ferrari, 9191 Wayzata Blvd, Minneapolis, (763) 330-1080. It appears in the menu row ("Minneapolis"), the brand column and a third showroom door. Showrooms is now "Charlotte / and Minneapolis", with three doors at 2 : 1 : 1. Ownership is per the client only and is noted in an HTML comment.
  - **Cut letters.** All reveal masks (`.ch`, `.ln`, `.col__open h3`, `.past__year`) now share one rule, `--mask-t/-x/-b`, and the reveals start at yPercent 135 or 125.
  - **Still open.** The enquiry block lists no Ferrari phone yet.
  - **Second round, later on 9 Dec:**
    - **Menu photographs, one series.** All nine are now one dark-studio set, the car the only light mass. The Brands set was re-sourced from official press and brand sites. Inventory is now a ZR1X ×3 plus a Maybach S 680, from chevrolet.com and mbusa.com. The generated parking-deck images are kept as `menu-inv-*.gen.jpg`. Sources and compromises are in `CREATIVE_MEDIA_PLAN.md`. A generated photograph of the five brands for "All inventory" is coming from another agent.
    - **Wayzata door.** The photograph stands at 150% of the door's height on its foot, so neither state shows the cut sign.
    - **Showrooms heading.** It reads "Charlotte / & Minneapolis".
    - **Big Inquire.** Its frame is a heavy ink rule of about 5 px at 1440, sitting one even 0.1em off the word's ink.
  - **Third round, 9 Dec (audit fixes, local, not reviewed by Alex):**
    - **Client items.** History and the "18 dealerships" figures are out. Inquire carries the Ferrari Minneapolis line, the stock line reads "240 in stock." and the stock filter says "five brands".
    - **Shorter page.** Buy, sell, trade is now plain rows inside Service. News keeps only the Collection's own two stories. The house is dark, and one paper grey (#cacaca) is used throughout.
    - **Photographs.** Weak operational photographs are out: the crane facade, the workshop, the cheque, the car-lot aerial, the service-drive group. The house shows the Kenley interior from the showroom film. The Service film now starts on a sharp frame, and phones get their own hero poster. Sources are in `CREATIVE_MEDIA_PLAN.md`.
    - **Accessibility.** Reduced motion has a global rule; under it the inventory wraps into a grid and the ambient canvas shows a still. The Play key is visible on phones. Every film has a WebM twin. Targets are at least 44 px. The page has one constant visually hidden h1.
    - **Type.** Display type is tracked at -0.035em with wider word spacing, one weight per heading. Phone numbers share one format.
    - **Open, for Alex:**
      - the inventory cards' Inter Tight 600;
      - the generated Inventory menu images;
      - 1080p brand films (not sourced);
      - the client's own "Charlotte & Minneapolis" photograph (still awaited).
- `git pull --ff-only`, then read `CLAUDE.md` (feedback log) and this file. Newest homepage: `prototype/thirty-four-home-v5/`. Work there; v4 and older stay as they are.
- Live: https://sigovs.github.io/ZT/ (all versions), https://sigovs.github.io/ZT/prototype/thirty-four-home-v5/. Local: `python3 -m http.server 4173` in the project root.
- When css or js changes, raise the `?v=` number in `index.html`, and for the map also the one in `home.js`.
- Map files in v5: `map.js`, `map.css`, `assets/map/`. How the data was made: `tools/map/`.
- 25 Nov 2026, v5: a landing that is whole from the first paint, the menu on a click on "Brands" only, the map on the full screen with its navigation in a card. Figma page 10 shows them too (frames 164:180 and five states), as of 25 Nov; the changes of 26 to 30 Nov are not in Figma.
- 26 Nov 2026, v5, local only until Alex says push: the map is one screen with two levels (no scroll journey, no street zoom; states are named on the model; the dormant journey code is still in `map.js`), the open column's mark arrives last bottom right, History is a band with archive photographs from ztautogroup.com/about (`assets/img/history/`), the inventory filter is a row of slanted keys, Buy/Sell/Trade has an entrance, the team photograph and two Ownership captions are out, the hero title stands lower behind the bar, the nav stays as a compact bar. Not checked: Safari, a real phone, reduced motion and no-script after these changes.
- 27 Nov 2026, v5 map, local only: wider overview, no county lines, calmer sea contours, a thinner chosen border, more room round a chosen state, cloud drift tied to camera distance, a city pill that marks its group in the panel (`picked`), the panel list opening by height, title "Explore Our Dealership Network". No dealership counts on markers (standing rule). Not checked: live motion by eye, Safari, a real phone, reduced motion.
- 28 Nov 2026, v5, local only: map without the standing help line, city lines fade to 20%, a second click on the chosen state returns, the top edge dissolves; hero link is a filled slanted key; marks centred in their columns; every open brand column has a two-line title and Current range, Showroom, Contact (Ferrari is a marked PLACEHOLDER: address, link and number are not real); history is a dark band with two 34-degree frames, years on the line and one height for every year; Journal is named News and Events. Later the same day: showroom doors aligned, credits beside pictures removed, history ground lit, map panel and mega menu rebuilt after Alex's references. Open: the page lists 22 dealerships against its own "18 dealerships".
- Next, if Alex wants it: small screens (at 1024 px and on phones some city names lie on land), Safari, Firefox and a real phone, a phone copy of v5 in Figma.
- Open questions for Alex: his verdict on v5; "Pause film" in Ownership and Showrooms, keep or remove; one red (#FF2D55) or the Rosso of the Foundations; a design-hook pass over v4 (tight type, layout transitions) or not.
- Jarvis: the connector is on both computers. Report #3 is the v4 map; commits and pushes are recorded by its hooks. A correction to #3: pin height in the v4 map is not only the number of dealerships, two pins are taller to part their labels.
- Alex decides every push and every Figma write.

## Pages
| Page | What it is | Status |
|---|---|---|
| Foundations · v1.1 (frame 8:3) | Tokens, styles, grids, motion. Dark canvas #191D21. | Approved, frozen |
| 02 — Homepage Exploration | Concepts A/B (AI imagery, Bodoni) | Rejected |
| 03 — Homepage Reset | C1–C3, real OEM photos, Inter (v1.2 type proposal) | Superseded |
| 04 — Creative Recombination | R1–R3 | Superseded |
| 05 — Creative Pattern Library | 11 pattern cards | Reference |
| 06 — Final Creative Exploration | F1 After Dark, F2 Catalogue, F3 Marque Worlds. **Alex's official OEM logos sit to the right of F3 (nodes 86:1185–86:1203).** | Judged "AI-assembled" |
| 07 — Art Direction Studies | Studies 01–06 + "Brand sources" board (logo clones 98:79 / 98:82 / 98:91 / 98:92 / 98:97, ZT marks) | 01, 04 and 06 picked |
| 08 — Art Direction Studies II | Studies 07 Ascent, 08 Colonnade, 09 Raking Light, 10 Five Bars (two viewports each, 1920) | **Awaiting Alex's feedback** |

## Direction so far
- **Primary directions:**
  - 01 "Thirty-Four Degrees": the ZT monogram's parallel bars at 34° become the photo-masking device.
  - 04 "Monolith": five marque columns, monochrome, with the focused marque in colour.
  - 06 "Anamorphic" is used selectively.
- **ZT identity:**
  - Shield-Z monogram + "ZT AUTOMOTIVE / DRIVEN BY EXCELLENCE" (MOOD BOARD/logo/logo.jpeg).
  - Knockouts are in `assets/brand/`; read `assets/brand/SOURCES.md`.
  - An official vector is still needed.
- **Logos:** never search for, redraw or substitute the five OEM logos. Reuse Alex's canvas copies.
- **Photography:** `assets/oem/` holds manufacturer photography for internal exploration only (see `assets/oem/SOURCES.md`; Rolls-Royce is editorial-only).
- **Placeholders and copy:** prices, years, mileage and counts are placeholders, and all copy is a draft. Never invent services, locations or stock.
- **Taste system:** Alex's global Design DNA (`design_dna/TASTE.md`) applies. Lenis goes on every web build.

## Figma scripting gotchas
- Lock the constraints of cloned logo groups to MIN before resizing any parent frame, or the logos stretch.
- The McLaren logo is a single VECTOR with no children.
- Ferrari's horse path is white in the source file.
- Put a light section's content in a child frame with its own explicit variable mode.

## Next
Interactive prototype "Thirty-Four Degrees" (hero + second screen, GSAP + ScrollTrigger + Lenis): `prototype/thirty-four/index.html`. Earlier Figma studies are preserved.

v2 (experimental, `prototype/thirty-four-v2/`): baseline hero + monolith, then 3 · In the collection (monumental listing index + chamfered window), 4 · Driven by excellence (monogram bars), 5 · Enquire + footer. Baseline `prototype/thirty-four/` is frozen. Live index: https://sigovs.github.io/ZT/

Homepage (`prototype/thirty-four-home/`, 24 Nov 2026): the full homepage built on the frozen baseline — hero and monolith unchanged, then inventory discovery (filter + chamfered window), the model line-up (a filmstrip travelling along the 34° line), ownership (the monogram's three bars: Service, Finance, Sell or trade), the network and enquiry on an ivory ground, mega menu and footer. Responsive: phones and portrait tablets (≤ 900px) have their own composition. Live: https://sigovs.github.io/ZT/prototype/thirty-four-home/
- `base.css` is the baseline stylesheet, byte-identical to `prototype/thirty-four/styles.css`; `main.js` is the baseline script plus the phone branch; everything new is in `home.css` and `home.js`.
- Facts on the page come from ztautogroup.com (read 23 Nov 2026): the three Charlotte showrooms and their addresses, the group dealership list, the group telephone line, and the service / finance / sell-or-trade offer. Listings, prices, counts, hours and email are placeholders or "to be confirmed".
- Open: Ferrari and Czinger have no confirmed location; ZT's own pages disagree on the dealership count (16 / 18 / 20 listed), so the page states no count.

Homepage v2 (`prototype/thirty-four-home-v2/`, 24 Nov 2026): a separate revision; v1 is untouched. The page is now a group portal, not a model catalogue. Hero and monolith as approved, with film in the bar; then The house (About ZT, on paper), In the collection, Ownership (a tall craft film and four real service routes), Buy / sell / trade, Showrooms (two Charlotte addresses as two doors, then the group by state), Journal (press, Foundation, social) and Enquire. Live: https://sigovs.github.io/ZT/prototype/thirty-four-home-v2/
- Read `prototype/thirty-four-home-v2/CREATIVE_MEDIA_PLAN.md` first: the idea, every section's purpose, every film and photograph with its source, and the permissions still to clear.
- Files: `base.css` (baseline, unchanged), `home.css` (v1's stylesheet minus the line-up and the three bars), `v2.css` (everything new), `main.js` (hero; the default plate is a film), `home.js` (menu, films, marque rooms with GSAP Flip, doors, scroll motion).
- The 34° line is used in three places only: the hero bar, the start of a marque room, the paper wipe before Enquire.
- Mega menu: five marques first; below a rule, all group dealerships by brand, each linking to its own site (source: ztautogroup.com Locations by make, 24 Nov 2026).
- Facts added from ZT's own sites: Czinger Charlotte is at 1316 South Tryon St (czingerclt.com); showroom telephone numbers; service, consignment, trade and finance pages; press items and dates; the Foundation. Ferrari still has no ZT source.
- Films are official footage re-cut for the prototype (Czinger, Rolls-Royce newsroom, McLaren Charlotte). None is cleared for public use.

Homepage v3 (`prototype/thirty-four-home-v3/`, 24 Nov 2026): v2 plus six refinements; v2 is untouched. Live: https://sigovs.github.io/ZT/prototype/thirty-four-home-v3/
- Read the top of `prototype/thirty-four-home-v3/CREATIVE_MEDIA_PLAN.md` for what changed and why.
- Hero: the marque list is gone. A broken line of five strokes along the bar's edge chooses the film; only the chosen marque's mark is shown. `?hero=strokes|type|none` shows the alternatives that were tried.
- Marques: columns open in place (no overlay, no Flip). Phones: the band grows taller.
- The House: one architectural photograph, a two-line headline, the figures as a sentence, history as a seven-year line.
- New: the three-bar interlude (Driven / by / Excellence) between Buy, sell, trade and Showrooms; "Beyond the showroom" social filmstrip before Enquire (curated stills, not a live feed).
- Files: `v3.css` holds everything v3 adds; `main.js` and `home.js` are v3's own copies.
- Still open: no official film for Koenigsegg or Ferrari; no verified Instagram account for Koenigsegg Charlotte, Czinger Charlotte or Ferrari; the designer's overall verdict is positive but the homepage is not approved.

Homepage v4 (`prototype/thirty-four-home-v4/`, 24 Nov 2026): v3 with section 4 replaced by Inventory; v3 is untouched. Live: https://sigovs.github.io/ZT/prototype/thirty-four-home-v4/
- Read the top of `prototype/thirty-four-home-v4/CREATIVE_MEDIA_PLAN.md`.
- Real stock from the Charlotte showrooms, snapshot of 24 Nov 2026. `assets/stock/` holds the profiles.
- Files: `v4.css` holds everything v4 adds; `home.js` is v4's own copy (the inventory block is new).
- Figma, page "09 — Homepage v3 · Layers": the working desktop frame "index adjustments" (136:464) has the new section in place of 04; "Homepage v4 · Phone 390" (142:1066) is the phone. The v3 frames are kept.
- Open: Alex's verdict on the section; clean masters of the stock photographs.

Homepage v4, later the same day (24 Nov 2026), edited in place in `prototype/thirty-four-home-v4/`:
- Hero: a two-line slogan, a sheet of glass round the bar, a better Czinger film; the pagination, film credit and pause control are gone from view.
- Inventory on #CACACA, the House and the other light grounds on #DFDFDF (tokens `--paper-2`, `--paper` in `v4.css`); car cards with a "View Details" plate and save / share / text.
- "Since 2014. 18 dealerships, 20 brands, 5 states." stands on one left edge and slides in with the scroll. Alex keeps the figures; ZT will confirm them.
- Showrooms: the interactive 3D map of the five states (`map.js`, `map.css`, `assets/map/`). Alex likes its visual direction: do not change it in place. Known: phone labels overlap, and Escape does not work after a click on the model.
- The fullscreen menu was rejected and reverted; its pictures are in `review/menu-scenes-2026-11-24/`.

Map experiment "Arrive in Charlotte" (`prototype/thirty-four-home-v4-charlotte/`, 24 Nov 2026): a full copy of v4 with a new map. NOT approved. Compare: `prototype/thirty-four-home-v4-charlotte/compare.html`.
- Scroll carries the camera along the 34th parallel, through cloud, to the two Charlotte addresses. A click on a state zooms in, a click outside or Escape zooms out; the list opens in place.
- Relief from real elevation, clouds that part in a zoom, a border that takes fire and cools, city names on a straight line with one bend. No dealership counts, no arcs, no pins, no logos in the panel (Alex). Ferrari has no confirmed showroom, so it is not on the map.
- Sources are in the header of its `map.js`. Not tested: Safari, Firefox, a real phone, a slow laptop.
- Figma (30 Nov 2026): pages 09 and 10 are no longer in the file. The v5 of 30 Nov is on page "08 — Art Direction Studies II" (107:2), right of the studies: "Homepage v5 · Desktop 1920 · 30 Nov 2026" (175:73) as layers, and three states: menu open from Brands (175:929), map with Florida (175:1159) and with North Carolina (175:1296). "ZT Home v3" variables `paper`, `paper-2`, `signal` remain. Inter stands in for Inter Tight; the map surface and the hero film are pictures; the hero shows the Collection slide only. Phone not done.

Homepage v5 (`prototype/thirty-four-home-v5/`, 24 Nov 2026): v4 with the "Arrive in Charlotte" map, made from the experiment at Alex's request. v4 and the experiment folder are untouched. Work on the new map continues in v5. Compare with v4: `prototype/thirty-four-home-v5/compare.html`. Not approved.

Homepage v5, 26 to 30 Nov 2026 (`prototype/thirty-four-home-v5/`, edited in place, commit `ad6dd74` and later). Not approved as a whole; the decisions below are Alex's and are logged in `CLAUDE.md`, Feedback log.
- Hero: the diagonal has the angle of the slanted keys (56 degrees on desktop, 34 on phones); the screen is divided 40 / 60; every slide has its own large line, the brand name below it and two keys, Current range and Inventory. Pause button at the far left, pulsing arrows in the centre, no red tick in the pill, brand marks sized in proportion.
- The Inventory title is Alex's own drawing, `assets/the-collection.svg`. Card hover: only a light from the right corner (the richer plate was built and rejected).
- All Dealerships menu: two-line rows, uneven gradient ground, soft-edged picture; the lower House / Enquire part is hidden for now.
- Copy is American English: "brands", never "marques"; "Service center". "Enquire" / "Enquiries" are still British and wait for Alex's word.
- PLACEHOLDERS to replace before anything is published: showroom hours and `collection@ztautogroup.com` in Enquire. New lines "Built to be collected." and "Kept for the few." are not approved.
- Ferrari film (`assets/video/marque-ferrari.mp4`) is from ferrari.com, not cleared. Koenigsegg has no film: Alex must supply a file.
- Open: headline legibility on bright frames (Koenigsegg, McLaren); a hard edge of the sheen in the menu at 1440; the map panel jumps 10px; the menu scrolls inside at 1024; no pause button or arrows on phones; motion by eye, reduced motion, Safari and a real phone are not verified.
- Not done: v5 `CREATIVE_MEDIA_PLAN.md` does not yet list the Ferrari film and the new assets; no Jarvis report for these days. `jarvis/` is local to the home computer and is not in the repository.
- To run: `python -m http.server 48734 --bind 127.0.0.1` in the repository root, then http://127.0.0.1:48734/prototype/thirty-four-home-v5/ . After a change, raise the `?v=` numbers in `index.html`.

Homepage v6 (`prototype/thirty-four-home-v6/`, 30 Nov 2026): a copy of v5. The logo in the navigation and the footer is the Collection wordmark in vector, one colour (`assets/zt-collection-wordmark.svg`, traced from the outline of the chrome original; not an official ZT file). v5 keeps the monogram. On both, the hero pill shows the five brands only; the Collection film still opens the hero and stays in the rotation. Work continues in v6. In Figma the wordmark is the component "ZT Automotive Collection · wordmark" (180:2) on page 08, with the client logo board (178:2) beside the v5 layout.

Later on 30 Nov (v6 only): the hero has no diagonal "for now" (Alex: "ubiraj diogonalj s indexa pika"). The film fills the first screen, the scrim under the line stays, the glass edge is hidden, the footage no longer slides on scroll (it fades), and on phones the brand stack starts below the film. Still 34 degrees: the brand columns rise with a slanted top over the fading film, the phone brand bands, the slanted keys, the History frames. Open question to Alex: flatten the column rise too? Alex also asked for "rezatj peredelivatj" (cut and rework) after the reviewers' list; he rejected their quick fixes and will give his own cuts. `v6/` at the repo root holds his 13 MB PNG export of the Figma v5 layout; it is not committed.

1 Dec 2026 (v6 unless marked):
- Order: hero → inventory → five brands → the rest. The inventory is one strip of seven cars (four were taken out) that the page scroll drives sideways while the section is pinned; phones swipe it. Its brand tabs are hidden for now. "The Collection" is small, pale (42%) and above the strip. The brands are their own screen after it, columns standing, with a short pin stop.
- Hero: no diagonal; the brand marks stand without a pill at the height of the two buttons, larger; the playing film's mark is white, the others dimmed; on the first slide (Czinger's film) the Czinger mark is lit (also v5).
- Slider (v5 and v6): every brand plays its own film and no photograph shows while switching (a slide comes in only once its film plays, 4 s at most). Films: Czinger as before; Ferrari 296 GTB (ferrari.com hero); Koenigsegg CCGT1 World Premiere, 1:24 to 1:54 (Koenigsegg's YouTube channel); McLaren Artura (mclaren.com hero); Rolls-Royce Black Badge (rolls-roycemotorcars.com hero, a 5 s loop). Rights for all of them are not cleared.
- All CTAs are straight rectangles. Enquire is now Inquire (American); Inquire in the nav, menu and footer opens a form panel from the right. PLACEHOLDER: the form sends nothing and says so; ZT must say where it goes. The big Inquire word still calls.
- Nav is a sticky bar from the end of the hero. Card hover (v5 and v6): the text rises and a slim View Details key comes up; the black plate is gone. "Read from the showrooms' live listings..." removed (v5 and v6).
- Fixes: the hero pagination now comes back after scrolling up (v5 and v6); map state lines all share the open line's geometry so nothing moves when one opens (v5 and v6).
- Map panel (v5 and v6): no scroll inside the panel; on desktop the section grows with the list while the map holds the screen. Smaller type: state 17 to 20 px, places and dealerships 14 px, counts 13 px.
