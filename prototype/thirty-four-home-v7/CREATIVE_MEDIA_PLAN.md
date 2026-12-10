# ZT Automotive Collection — Homepage v7

8 December 2026 · `prototype/thirty-four-home-v7/` · an exact copy of v6 as the client saw it (commit 8aa423f), the approved base for the client's feedback of 8 December. Everything below describes v6 until v7 changes it.

## SRP search and the classic VDP, 10 Dec 2026, late (templates for any stock; not yet reviewed)

- **Alex's decisions of 10 Dec 2026.** The walk-around VDP stays as a concept (`vehicle-concept.html`, `vdp-concept.js`; nothing links to it). `vehicle.html` is a classic vehicle page. Both pages are templates for any car: a $3M hypercar or a $30k used car, studio or lot photographs, 1 or 40 of them, no options or 70, "Price on request" or a price with the dealer's fee lines. The SRP gets a keyword search and dropdowns.
- **References, structure only (read live 10 Dec 2026).** Prestige Imports Miami, https://www.prestigeimports.com/current-inventory/ and its VDP https://www.prestigeimports.com/used-vehicle-2022-ferrari-812-gts-c-325/; Vegas Auto Gallery, https://www.vegasautogallery.com/used-inventory/ and https://www.vegasautogallery.com/used-vehicle-2018-mercedes-benz-g-class-g-65-amg-c-4051/. Both run on All Auto Network, the platform ZT's own sites use. Taken: keyword field + Year/Make/Model + the rest, multi-select lists with counts, a Clear in each list, the applied filters as removable tags with Clear all, a dropdown with no possible choice left greyed, the result count by the title, Sort (price, year, miles both ways); on the VDP, gallery left with the photograph count and price + keys + specs right, then options, then related cars. Not taken: their look, pills, logos on photographs, dealer-fee rows on every card, "Check availability" per card, the finance calculator, CARFAX badges, all-caps type, the mobile stack of every dropdown above the first car. 21st.dev (search only, no code fetched): the multi-select combobox with a tick per chosen option and group headings, the joined From / To range input, the "345 of 412" count inside a range filter. All redrawn in ZT's language in vanilla JS.
- **The listbox (`listbox.js`, `listbox.css`).** One construction for every list on the three pages: a straight key opens an ink panel; WAI-ARIA listbox with aria-activedescendant; Arrow keys, Home/End, Page Up/Down, type-ahead, Enter/Space, Escape (focus back to the key), outside click and focus-out close it; one open at a time. Options 44px+, padded 12/24 px like their key; the chosen ones carry a tick and weight 500. The native `<select>` stays in the markup for no-JS and for the form value.
- **Data.** `inventory-data.js` (v2) gains one TEST car with `test: true`: a used 2024 Acura Integra, stock RA011845, VIN 19UDE4H27RA011845, 24,172 mi, total price $27,465 with the listing's own price lines (suggested retail $30,022, Maus discount −$4,141, predelivery service charge $1,095, electronic registration filing fee $489; excludes taxes, title, tag, registration), from https://www.ztautogroup.com/details/?vin=19UDE4H27RA011845&type=used&desc=2024-Acura-Integra-4D-Hatchback-Sedan (Maus Acura of North Tampa, 11025 N Florida Ave, Tampa, FL 33612, (813) 535-6287), read 10 Dec 2026. Highlights: the description's 10 bullets. Equipment: the listing's 68 "Optional Equipment" lines. Left out: body style (field "Sedan" vs title "4D Hatchback", a conflict), trim, warranty lines, the sales lines ("clean vehicle history", "one owner", "non-smoker", "contact Janet with 555 code"), EPA figures; no hours are stated.
- **Lot photographs** (`assets/stock/test/acura-integra-2024-ra011845/`). 40 files from images.autofusion.com (1440 × 1080 and 1600 × 1200, 4:3, the dealer's banner printed on the exterior frames), downloaded 10 Dec 2026 for local test use only; originals byte for byte in `orig/` (64 MB, git-ignored). Frames 2, 11 and 22 are "MausCare" advertisements and are not used. 37 frames as WebP q80 at their width (max 1600) and 800 (4.4 MB + 1.6 MB); `card.webp` / `card-800.webp` from frame 1. Not cleaned or cropped: the banner stays, as a real dealer feed would deliver it. Rights: not cleared, test only.
- **Test data** (`inventory-test.js`, only under `?test=scale` or a `test-` id): 60 invented cars over 31 models and 18 makes, fixed seed; the 12 real photographs reused at random, so a photograph never shows the car named under it. On screen: an ink band above the search and a "Test listing" plate on every invented card. Delete the file and nothing else changes.
- **Card.** Unchanged except two data fixes: a make without a drawn mark (Acura) carries its name in type where the mark stands, and a missing mileage is left out. With a lot photograph the card holds (cover-cropped 4:3 in its 3:2 box; the dealer banner shows at the top and the ground is the dealer's, not the studio's).

## SRP and VDP, 10 Dec 2026: assets and sources (`inventory.html`, `vehicle.html`; not yet reviewed)

- **Data.** `inventory-data.js` is the one source both pages read. Every car carries its listing URL and `read: '10 Dec 2026'`. All 11 listings were re-read on 10 Dec; all are still live. Changed since 9 Dec: **Ferrari 812 GTS $759,996 → $799,996** (the homepage card is corrected). The other ten prices, miles and stock numbers are unchanged. McLaren Charlotte listings state hours (Mon–Sat 10 am – 7 pm, Sun closed); the Rolls-Royce Motor Cars Charlotte listing pages state none, so their VDPs show no hours. The homepage enquiry block's simulated hours (Mon–Fri 9–7, Sat 9–6) still differ from McLaren Charlotte's and stay a marked PLACEHOLDER, as Alex asked.
- **Left out on purpose.** Option prices, "Competitive lease and finance options", "Extended warranty available", "Other options $…", refrigerant and oil-service lines. The Rolls-Royce "Drivetrain" field, which holds the gearbox ("8-speed shiftable automatic"). The Czinger 21C's "VIN" ("CZ0001", not a VIN) and its "Allocation available!" line, which reads as an order slot (ZT to confirm). Fields a listing leaves blank (Regera and 21C engine and drivetrain, Phantom colors) are absent, or an en dash in Compare. No car is marked certified, so Certified is an empty state marked `data-placeholder="certified undefined"`.
- **Card frames.** The 11 Round 4 files, unchanged, plus an 800 px WebP beside each (`assets/stock/real/*-800.webp`, 23–31 KB) for the 2- and 1-column grids.
- **Senna walk-around** (`assets/stock/real/senna/`). Source: https://www.charlottemclaren.com/2019-mclaren-senna-c-5340.htm, frames `imagetag/5340/<n>/l/Used-2019-McLaren-Senna.jpg`, 1920 × 1280, downloaded 10 Dec 2026. The untouched dealer files, byte for byte, are in `senna/orig/` (frames main, 2–33; frame 1 and 34 do not exist on the server).
  - **Not used:** `main` and 2 carry the dealer's logo and text overlays (the highlight words are read from `main`). **12** was dropped: a near-duplicate of 19 (the seat through the door) with a smeared out-of-focus foreground and a visible trace of the watermark on the textured sill. **16** was dropped: the photographer and the camera are reflected in the rear-view mirror.
  - **Used:** 29 frames, the dealer's order kept: Exterior 3–10, Doors and cockpit 11, 13–15, 17–21, Details 22–33. Each as WebP q80 at 1920, 1280 and 800 px (`senna-NN-1920.webp` etc., 45–216 KB at 1920; 6.7 MB for all three sizes, only viewed frames are fetched). No crop, fill or re-light.
  - **Watermark** ("McLaren CHARLOTTE", bottom right). `assets/stock/real/orig/unwatermark.py` stayed on the Mac, so the Round 4 method was re-implemented in `tools/listing/unwatermark.py`: the mark's shape is measured from five dark frames, its opacity (0.785) and color (254) from a robust fit over all 31 frames; each frame is un-blended, the strokes' core read through the measured tone curve, the antialiased edges filled from beside them, and on dark plain surfaces the surface taken from around the mark. Floors and dark interiors are clean at 1:1. On textured carbon (frames 11, 22, 30, 31, 33) a faint trace of the letters remains at 1:1, where the JPEG has lost the weave under the strokes; at the stage's size it is very faint.
  - **Highlights → frames** (confirmed at 1:1): Visual carbon fiber body → 10; Solar Yellow exterior detail → 27; Bespoke front fenders and end plates → 30 (the wing's end plate); Solar Yellow brake calipers → 24; MSO Defined CF satin sills → 19.
- **The other 10 VDPs** show their card frame (1600 px; soft at 2×, accepted) and "More photographs at <dealer> ↗".
- **Rights** to the listing photographs and data are still to be cleared (HANDOFF).

## Round 9, 10 Dec 2026: the night earth is the only map ("Where to Find Us"; replaces rounds 5 to 8 below, which are history)

- **Alex approved** the `?map=night` split as the map; it opens with no parameter. Removed from v7: `map.js` (the flat map, the ivory card, `?card=a|b|c|d`, `?map=p`), the `?map=globe` panel-over-globe variant and its two photographs, `map-globe.css` and `map-night.css` (merged into `map.css`), and the flat map's data (`assets/map/*.json`, `mask.webp`, `relief.webp`, `globe/america-night.webp`, `globe/world-night.webp`, `globe/bake.py`). All of it is in git history before this date. Imagery and sources: `assets/map/globe/README.md`.
- **Layout.** One header row: "Where to Find Us" and the city switch. Under it the night earth runs the full width (WebGL, one fragment shader) and the chosen city's places stand over its right half, on the page's grid (the words stop at `--wide` like every other section; the earth does not). Desktop: the section is at least a screen high (max 1000 px). Tablet and phone: heading, switch (sticky), places, then the earth in its own band (62vw, 100vw on phones).
- **The switch (Alex: "ponjatnimi chto eto glavnije CTA, knopki perekljuchateli").** Two equal straight keys joined into one control, the hero key's height and type (48 px, Inter 500): the chosen one ivory with ink text (the fill rises from its foot, as on Inquire), the other an ivory hairline whose word rolls over under the pointer, as in the main navigation. Each key: city and state code ("Charlotte NC"). aria-pressed buttons in a group, arrow keys move between them, the globe's markers stay in step. Keyboard focus only, drawn inside the key. No counts.
- **The places (Alex: "adress i gorod state ... odna sekcija ... otdeljalosj NE POLOSKAMI").** Two layers, no rules or boxes. WHERE: the city large (56 px) and tight under it its addresses in the display face, each the directions link, one column per address. WHO: after a clear step of space, on a faint lifted ground with no edge, the dealerships, each under its own address's column (mark, name to its site, phone). Charlotte: 6010 Kenley Lane (McLaren, Koenigsegg), 1316 South Tryon Street (Rolls-Royce, Czinger). Minneapolis: 9191 Wayzata Boulevard (Twin Cities Performance Ferrari), the same rows at the full measure. Both cities share one cell, so the section never changes height (measured equal at every width).
- **Camera.** One language at every width: close, the horizon bending across the top from the left, both cities and their words in frame. Minneapolis has one dealership, so its view is held closer and lower and the earth comes back up under the empty foot of the column (the shader dims the earth under the words only down to their foot); Charlotte's marker then stands in that open earth. Tablet and phone have their own crops of the same view. On a switch: back, turn, in, with a warm arc that goes out. Reduced motion: cuts, no arc. No WebGL: `still.webp` with the same layout. No script or a failed module: the list in the page.
- **Files:** `index.html` (#network), `map-globe.js` (`V` ?v=35), `map.css?v=109`, `home.js?v=152` (imports `map-globe.js?v=35`), `v4.css?v=219`.

## Round 8, 9 Dec 2026: the map card, four variants on trial (not chosen; the round 7 ivory card stays the default)

- **Alex on round 7:** "mehanika vrode poluchshe, cards polnaja huinja ... smotri pinterest, glassy cards"; later "surprise me". References in `.playwright-mcp/map-card/` (Pinterest is login-walled; the pin images were taken from its search grid).
- **Switch:** `?card=a`, `?card=b`, `?card=c` (map.js reads it, sets `data-card` on `.atlas`); no parameter = round 7. One content for all three, lighter than round 7: city large, state small; per address the street and one Directions; per showroom its mark (the link to its site, with an arrow) and its phone (tel:). A single showroom at an address also shows its name (Twin Cities Performance Ferrari).
- **a, frosted dark glass:** ink 60% under blur 24px, light top and left edge, the top right corner cut parallel to the 56-degree leader. 320 px.
- **b, clear glass:** ivory 9% under blur 5px, 1 px hairline edge; the land and its lines read through. 320 px.
- **c, the slanted key:** the leader runs on as the plate's left edge (one 56-degree line from the dot to the plate's top); each row of type starts 18 px off that edge, so the copy climbs with it; the ground under the plate is lifted (brightness 1.55, contrast 1.12, blur 3px) under a 50-62% ink veil. 452 px wide on desktop. Phones: a sheet with the key's tip cut at the top left.
- **Fallback without backdrop-filter:** each takes a denser ink (a .92, b .94, c .93). Reduced motion: the card and the leader appear without travel.
- **Contrast** (composited render, worst glyph pixel): a 8.16 to 15.7, b 5.58 to 10.73, c 7.71 to 15.25; all text 14 px or more.
- **d, the wide card (`?card=d`, after Alex's "News & Events" reference):** a photograph of the showroom beside the city and state; under a hairline each showroom in its own cell (mark, name, street, Directions, phone). Smoked glass as a. Phones: a sheet with stacked cells. Photographs: `tryon-facade.jpg` (Rolls-Royce building only) and `twin-cities-performance-ferrari.jpg`.
- **The map itself, `?map=p`:** a survey sheet. Relief replaced by contour lines (`assets/map/contours.json`, baked by `tools/map/contours-v7.py`), a fine square grid in the water, the chosen city's name set large on the sheet with its coordinates (hidden with card d, which carries it). If the lines fail to load, the default map stays.
- **Files:** `map.js?v=92`, `map.css?v=99`, `home.js?v=119`.

## Round 7, 9 Dec 2026: no panel, everything on the map (not yet approved)

- **Alex:** "davaj i navernoje mozhem zazoom in sdelatj vse taki esli paneli ne budet i vse budet na karte samoj". The block beside the map is gone; the map takes the whole width (100svh, 640–1100 px; 92svh on tablets and phones). The Showrooms section above already lists the three doors in full.
- **On the map.** Top left: "Find a Showroom", and on the line under it (44 px, reserved) "Choose a city on the map." or, with a city chosen, "← Both cities". Each city is a real button at its dot (44 px tall, visible 2 px focus ring, aria-pressed); on the chosen city it returns.
- **Closer at both levels.** The whole view now frames Minnesota to North Carolina (map units x −140..300, y −392..−4; phones −112..262), the land running off every edge; a chosen state fills the frame (×1.08 on desktop).
- **The card** now carries what the block had, read from the list in the page: city and state; per address the brand marks, the street and Directions; per showroom its name (link to its site) and phone (tel: link). Charlotte: 6010 Kenley Lane (McLaren Charlotte, (704) 248-0009; Koenigsegg Charlotte, (704) 248-8699) and 1316 South Tryon Street (Rolls-Royce Motor Cars Charlotte, (704) 248-7766; Czinger Charlotte, (704) 248-0009). Minneapolis: 9191 Wayzata Boulevard, Twin Cities Performance Ferrari, (763) 330-1080. Desktop: 380 px, beside the dot on the 56° leader. Tablet and phone: the card slides up from the map's foot (two addresses side by side above 640 px), and the view frames the chosen dot clear above it; no leader there.
- **Without the map** (no script, the data failing, no GSAP): the list stands full width under the heading, as before.
- **Checked:** 1920, 1440, 1024, 768, 390 (whole, Charlotte, Minneapolis); keyboard: city button → Enter → Tab through Directions, site, phone → Escape returns focus to the city; second click, map click and empty-map click; reduced motion; no script and failed data. No console errors, no horizontal scroll, other pins unchanged. `.playwright-mcp/map-v7c/`.

## Round 6, 9 Dec 2026: the map after Alex's sketch "MAP" (replaces round 5's 3D state plates; not yet approved)

- **Alex on round 5:** "eto ochen ploho sejchas". Two small extruded plates floating in a large dark field, marks spilling over state borders, tiny at the overview. Then his sketch: the list on the left; on the right one large landmass cropped by the frame and running under the list's edge; water hatched around it; on the land one solid card with a logo and two lines, joined by a short straight leader to a dot. Then: "snachala karta celikom, mozhet nemnogo zoomed out, a kogda chtoto vibiraetsja mi imenno berem odin shtat".
- **Two levels.** (1) On arrival the whole lower 48, a little zoomed out, both cities as a dot and a name; nothing chosen. (2) A city chosen (in the list, on its dot or name, or on its state) moves the view in to that one state: North Carolina or Minnesota fills the map area, cropped by the frame, the neighbours continuing to the edges. The dot gets a ring, a 64 px straight leader rises from it at 56 degrees (the slanted keys' angle), and the card stands at its top. "Both cities", Escape, a second click on the chosen city or a click elsewhere on the map returns. Move: 1.35 s, power3.inOut, scale changed evenly (log) with the zoomed point travelling straight; the card fades in after the move. Reduced motion: the view cuts.
- **The card.** Solid ivory, ink type, max 300 px (240 on phones). Charlotte: two parts, one per address, each the marks of the brands there and the street (McLaren + Koenigsegg, 6010 Kenley Lane; Rolls-Royce + Czinger, 1316 South Tryon Street). Minneapolis: the Ferrari mark, "Twin Cities Performance Ferrari", 9191 Wayzata Boulevard. Every word is read from the list in the page, so the two cannot drift. The list keeps the full details: Directions, sites, phones.
- **Drawing.** 2D canvas, not WebGL: a flat map needs no camera, the paths are built once (Path2D) and only a move redraws. The sea: the approved slightly turquoise ground, a faint graticule, six contour lines off every coast (Great Lakes included). Canada, Mexico, the Caribbean: land a step quieter than the States. The lower 48: one mass, #1e2224, the relief (relief.webp) laid on it by overlay, state lines as 10% hairlines, the coast at 30%. NC and MN very slightly lit (3.5%, 7.5% when chosen), their outline at 40% (70% chosen). No clouds, no extrusion, no marks on the map.
- **Under the list.** On desktop the map spans the whole block and the list stands over its left edge on the page's ink, which opens toward the map at its right edge (to 30%), so the land runs on under the column as in the sketch. The hairline between them stays.
- **Responsive.** ≤1024 the list stands above, the map under it at 74svh (70svh, max 600 px on phones). Phones frame the whole map from west of Minneapolis to the Atlantic (the West runs off the edge), as the whole country is too small to read at 375 px. A city name that would leave the frame moves to the dot's other side. The frame never shows the sheet's edge.
- **Data.** `assets/map/lower48.json` (268 KB), written by `tools/map/geo-v7.py <folder> <out> land`: the lower 48 as one mass, the neighbours apart, inner state lines, NC and MN with their bounding boxes, the coast contours, the graticule and the two cities from round 5. `relief.webp` unchanged. `southeast.json`, `charlotte.json` and `mask.webp` are no longer loaded by the page (kept as round 5's record).
- **Checked (Playwright, 9 Dec):** 1920, 1440, 1024, 768, 390; whole map, Charlotte, Minneapolis; mid-flight and reduced-motion frames. The list's rows hold the same position and height in all three states (1440: 214/429 and 675/195 px). No console errors, no horizontal scroll, the page's other pins unchanged. Screenshots and the sketch beside the 1440 result: `.playwright-mcp/map-v7b/`.

## Round 5, 9 Dec 2026: the map, luxury locations only, logos on the map (client item 10, not yet approved)

- **Client, 8 Dec 2026:** "Group section: Only show the luxury locations so NC, Minnesota, etc. Put the logos on the map as well". Direction approved by Alex on 9 Dec.
- **What the map shows.** Two states, North Carolina and Minnesota, and two cities. Charlotte carries McLaren, Rolls-Royce, Koenigsegg and Czinger. Minneapolis carries Ferrari (Twin Cities Performance Ferrari, ownership per the client only). The group's other dealerships in Alabama, Florida, Georgia and Texas, and the Sprinter dealer, are gone from the map and from the list. The showroom doors above the map are unchanged. There are no counts on the map.
- **Marks on the map.** By each city's dot stand its name and, under it, the marks of the brands it sells. They are white (ivory), with no pin, plate, pill or line. They use the navigation's own short marks at the navigation's optical weights (the RR monogram for Rolls-Royce), at about 1.15 times the navigation's size. A dark halo keeps them clear of the lines beneath them. With both states shown, Charlotte's marks stand to the left of its dot and Minneapolis's to the left inside Minnesota. With one state chosen, Charlotte's marks stand above the dot on the plate. State names are set in spaced capitals, so "NORTH CAROLINA" never reads as one line with "Charlotte".
- **Layout (Alex, 9 Dec: "levuju storonu ona ne budet v vide card kak sejchas, eto otdeljnij block celikom gde-to na 20% ot ekrana, vse v nem").** The glass card over the map is gone. A block of its own now stands on the page's ink at full section height, `max(340px, 22vw)` wide (22 to 24% of the screen). A hairline separates it from the map and fades at both ends, as the map does. The block holds "Find a Showroom", one line that is either the hint or "Both cities", and the two cities. Each city has its key line (city, state), each address with Directions, and each brand with its site and telephone number. Both cities are always open. The chosen one is marked by an ivory key line drawn over its hairline, and the other steps back to 70% opacity and stays live. Nothing changes height when a city is chosen: at 1440 the block measured 902 px in all four states, and at 1920 it measured 1080 px. The map takes the rest of the width.
- **The block is written in the page**, so without WebGL it is the whole list (`.no-atlas`: the block alone, at full width). The map's room is held from the first paint, so nothing shifts when the model arrives. The old `group__cols` list of every dealership is removed.
- **Two levels as before.** You can choose a city or state in the block, on the map, or by its name or marks. A second click, "Both cities", Escape, or a click on the empty map returns. Choosing a city in the block on a tablet or phone brings the map into view. Reduced motion: the camera cuts, the border is drawn at once, and Lenis is not constructed.
- **Title.** "Find a Showroom" replaces "Explore Our Dealership Network", which no longer fits two cities. "Charlotte & Minneapolis" is already the Showrooms heading.
- **Minnesota in the model.** The existing pipeline was rebuilt with the v5 sheet (`tools/map/geo-v7.py`, `bake-v7.py`; the originals are untouched). geo-v7 run with `old` reproduces the v5 file byte for byte (377,771 bytes), and run without it writes NC and MN as the lit states. Everything else is context, with Canada among the neighbours. The graticule now reaches 50° N, and no county lines are written. The relief sheet was taken north to `BZ = -470` (51° N) and Terrain Tiles x 8–20, y 21–29 were added, so Minnesota has its relief. The cloud mask covers NC and MN. The sheet's bounds now travel in `southeast.json`, so `charlotte.json` (the dormant street-level town) is no longer loaded. The Minneapolis dot stands at the showroom (9191 Wayzata Blvd, 44.9727 N, 93.3966 W, from OpenStreetMap; the Census Geocoder has no match for the address).
- **Removed from map.js:** the dormant scroll journey and the red way along the 34th parallel, the street-level town, the pills and their bent leads, the five-state priority lists, and the generated panel. The dashed 34th parallel stays.
- **Phones and tablets (≤ 1024 px).** The block stands above and the map below, 72svh at most. At 641–1024 px the two cities stand side by side, and at 640 px or less one under the other.
- **Files:** `index.html` (#network), `map.js?v=81`, `map.css?v=86`, `home.js?v=108`, `assets/map/` (fetched with `?v=54`).

## Round 4, 9 Dec 2026: real listing photographs (client item 8, not yet approved)

- **Why.** Client, 8 Dec 2026: "Inventory: needs to show their actual car images otherwise they feel it's false advertising". The v4–v6 cut-outs were photographs of the right cars, but with the studio removed, the tilt levelled and a shadow added they read as configurator renders.
- **What.** Each card shows the listing gallery's own photograph of that car, uncut: studio wall and floor kept, the car not retouched, no background removal, nothing generated, no OEM or press images. The only edit is the showroom's watermark, cleaned from the floor (below). One angle for the set: the front three-quarter, nose to the right, low camera. That is frame 3 of each McLaren Charlotte gallery and frame 6 of each Rolls-Royce Motor Cars Charlotte gallery (their lead frames 1–2 and 5 carry large logo and option-list overlays, so they were not used).
- **Files.** `assets/stock/real/*.webp`, 1600 × 1067, WebP q80, 61–84 KB, resized from the sites' largest size (1920 × 1280, the `/l/` size; `/f/` is 767 px). The cut-outs stay on disk in `assets/stock/`.
- **Frame.** 3:2, which is the listing camera's own format, so nothing of the dealer's frame is cropped and every car stands whole. `object-fit: cover` at 3:2 is a no-op crop; `--pos` is there for later images.
- **Watermarks: removed (Alex, 9 Dec 2026: "vodjanije znaki nado ubratj"; the showrooms are the client's own).** Every gallery frame carries one, bottom right on the floor: "McLaren CHARLOTTE" (8 cars, about 550 × 150 px of 1920 × 1280, white at about 77% opacity) or "ROLLS-ROYCE MOTOR CARS CHARLOTTE" (3 cars, about 380 × 150 px). (1) No frame without one exists: every exterior frame has it, and the lead frames 1, 2 and 5 add large logo and option-list overlays; no larger or clean size is served (`/l/` 1920 px and `/f/` 767 px both carry it; other sizes redirect). (2) A crop cannot remove it: it sits at 83–97% of the height and 70–98% of the width, under the cars' noses, so any crop that clears it cuts the wheels or the nose. (3) So it was cleaned on the floor only, for all 11: the mark is identical in every frame of a showroom, so its shape and opacity were measured across the set and the overlay was reversed (un-blended) pixel by pixel; the antialiased stroke edges and the strokes lying in the car's shadow were filled from the floor beside them; the thin Rolls-Royce strokes were filled whole. Pixels of saturated car paint (or its reflection on the floor) are only un-blended, never filled; the mark lies on the floor and the car's shadow in all 11 frames, below the noses and splitters. Method: `assets/stock/real/orig/unwatermark.py` (OpenCV). Untouched dealer files, byte for byte: `assets/stock/real/orig/*.jpg`. At 1:1 a faint softness remains where the letters were and the tile seams through them are slightly broken; at the card's size (up to 1028 device px wide) nothing reads.

| Card | Watermark |
|---|---|
| Czinger 21C, Koenigsegg Regera, McLaren Senna, Ferrari 488 Pista Spider, McLaren Elva, Ferrari SF90 Spider, McLaren 750S Spider, Ferrari 812 GTS | "McLaren CHARLOTTE": cleaned |
| Rolls-Royce Phantom, Black Badge Cullinan, Black Badge Ghost | "ROLLS-ROYCE MOTOR CARS CHARLOTTE": cleaned |

- **Data re-read today.** Two cars were sold and replaced with the same model from the same showroom; six prices changed since 24 Nov and are updated (488 Pista Spider $1,487,996 → $1,387,996, Phantom $678,750 → $619,150, Elva $1,599,996 → $1,499,996, SF90 Spider $799,996 → $699,996, 750S Spider $448,750 → $448,996, 812 GTS $799,996 → $759,996). The FACETS feed snapshot (24 Nov) and the "240 in stock." figure were not re-read; both replacement models are already in it.

| Card | Listing (read 9 Dec 2026) | Year · miles · price | Image used |
|---|---|---|---|
| Czinger 21C | https://www.charlottemclaren.com/2026-czinger-21c-c-4609.htm | New 2026 · 15 mi · Call for price | https://www.charlottemclaren.com/imagetag/4609/3/l/New-2026-CZINGER-21C.jpg |
| Koenigsegg Regera | https://www.charlottemclaren.com/2020-koenigsegg-regera-c-4608.htm | Used 2020 · 4,188 mi · $3,399,996 | https://www.charlottemclaren.com/imagetag/4608/3/l/Used-2020-KOENIGSEGG-REGERA.jpg |
| McLaren Senna (**replaced**: c-4003 now redirects to the home page; c-5340 is listed) | https://www.charlottemclaren.com/2019-mclaren-senna-c-5340.htm | Used 2019 · 7,826 mi · $2,999,996 · Carbon | https://www.charlottemclaren.com/imagetag/5340/3/l/Used-2019-McLaren-Senna.jpg |
| Ferrari 488 Pista Spider | https://www.charlottemclaren.com/2020-ferrari-488-pista-spider-c-4775.htm | Used 2020 · 4,750 mi · $1,387,996 | https://www.charlottemclaren.com/imagetag/4775/3/l/Used-2020-Ferrari-488-Pista-Spider.jpg |
| Rolls-Royce Phantom | https://www.rollsroycemotorcarscharlotte.com/new-vehicle-2027-rolls-royce-phantom-c-5252/ | New 2027 · 55 mi · $619,150 | https://www.rollsroycemotorcarscharlotte.com/imagetag/5252/6/l/New-2027-Rolls-Royce-Phantom-1791904776.jpg |
| McLaren Elva | https://www.charlottemclaren.com/2021-mclaren-elva-c-2193.htm | Used 2021 · 292 mi · $1,499,996 | https://www.charlottemclaren.com/imagetag/2193/3/l/Used-2021-MCLAREN-ELVA.jpg |
| Ferrari SF90 Spider | https://www.charlottemclaren.com/2024-ferrari-sf90-spider-c-5283.htm | Used 2024 · 2,141 mi · $699,996 | https://www.charlottemclaren.com/imagetag/5283/3/l/Used-2024-Ferrari-SF90-Spider.jpg |
| Rolls-Royce Black Badge Cullinan (**replaced**: c-5121 now redirects to the home page; c-5245 is listed) | https://www.rollsroycemotorcarscharlotte.com/new-vehicle-2027-rolls-royce-black-badge-cullinan-c-5245/ | New 2027 · 28 mi · $548,250 · Tempest Grey | https://www.rollsroycemotorcarscharlotte.com/imagetag/5245/6/l/New-2027-Rolls-Royce-Black-Badge-Cullinan-1791905110.jpg |
| McLaren 750S Spider | https://www.charlottemclaren.com/2027-mclaren-750s-spider-c-5312.htm | New 2027 · 30 mi · $448,996 | https://www.charlottemclaren.com/imagetag/5312/3/l/New-2027-McLaren-750S-Spider.jpg |
| Ferrari 812 GTS | https://www.charlottemclaren.com/2023-ferrari-812-gts-c-5049.htm | Used 2023 · 2,049 mi · $759,996 | https://www.charlottemclaren.com/imagetag/5049/3/l/Used-2023-Ferrari-812-GTS.jpg |
| Rolls-Royce Black Badge Ghost | https://www.rollsroycemotorcarscharlotte.com/used-vehicle-2025-rolls-royce-black-badge-ghost-c-4623/ | Used 2025 · 10,654 mi · $419,996 | https://www.rollsroycemotorcarscharlotte.com/imagetag/4623/6/l/Used-2025-Rolls-Royce-Black-Badge-Ghost-1764187065.jpg |

- **Card.** The photograph fills the card's top edge to edge (10px corners from the card); a hairline where it meets the text. The text, the View Details key, the save/share/text discs (now with a faint shadow on the pale wall), the strip, the filter and the "240 in stock." row are unchanged. Hover: the text rises as in v6 and the photograph's foot gives way by the same amount while the picture moves up by half, so only wall and floor are trimmed (the frame keeps 8–11% to 89–92% of its height). On 300–385 px cards (laptops, and the reduced-motion grid) the key is 40 px and the rise 40 px. Entry: the picture drives in inside its frame (4% from the right at 110%, settling to 100%) instead of the whole cut-out car.

## Round 3, 9 Dec 2026: one photographic world from The house down (audit fixes, not yet approved)

The rule: a photograph that would not hold beside the Brands panel's studio set goes. Where nothing better exists, the page shows no photograph rather than a weak one.

**Removed from the page.** The files stay on disk.
- `kenley-exterior.jpg`, the facade with a crane behind it.
- `kenley-workshop.jpg`, the fluorescent service bays.
- `people-cheque.jpg`, the cheque.
- `social/kenley-lane-aerial.jpg`, the car lot from the air.
- `social/zt-service-team.jpg`, a group photograph at a service drive.
- `social/rollsroyce-spectre-reel.jpg`, which rendered black.
- Every History photograph, including the Toyota, Acura, Nissan and Honda stores, the rooftop and the 600LT, because History itself is gone (client).

**New, all taken from ZT's own films.**
- `img/kenley-interior.jpg` is The house's photograph: the Kenley Lane showroom inside (Senna on the plinth, the ring light). It is frame 4 s of `video/showroom.mp4`, 1280×720, so it is a little soft at 2×.
- `video/craft-2.mp4` and `craft-2.webm` are the Service film trimmed to start at 5.6 s. It now opens on the painter and the coachline, not on an out-of-focus finger.
- `video/craft-poster-2.jpg` is its sharp first frame.
- `video/service-loop.mp4` / `service-loop.webm` / `service-poster.jpg` replace craft-2 in the Service section (9 Dec 2026). Alex rejected the coachline painter ("the face fills the frame, it does not read as a service area") and chose candidate #2 combined with another brand's film: "davaj #2 plus sovmestim s drugim video kakim to", then clarified "another video" means another brand. The craft and craft-2 files stay on disk, unwired.
- `video/hero-poster-phone.jpg` is the hero film at 6.6 s: the car head-on and centred, whole in a portrait crop. It is shown on phones only.
- 10 Dec 2026: the hero no longer opens on `hero.mp4`; it opens on McLaren (`marque-mclaren.*`). Its stills are that film's first frame (0.00 s): `video/hero-poster-mclaren.jpg` (1920×1080) and `video/hero-poster-mclaren-phone.jpg` (608×1080, cropped on the side intake for a phone held upright). `hero.mp4` and the two Czinger stills above stay for the creed section.

**Every film now has a VP9 twin.** Each `.mp4` has a `.webm` beside it, used where the browser plays VP9. The hero film is 7.5 MB as MP4 and 1.8 MB as WebM.

**Waiting for the client.** The rooftop photograph under the Showrooms doors stands in until the client sends their own "Charlotte & Minneapolis" photograph; an HTML comment marks it.

## Menu panel photographs (9 Dec 2026, second set, not yet approved)

The panel shows one 2:1 photograph beside its list (`.mega__frame`). Credits are never shown beside a picture. The sources are kept here and in an HTML comment beside the frame.

**One series for all nine.** Alex, 9 Dec 2026: "vse po odnoj priblizitelno cvetovoj palitre". The first Brands set was not one palette (night street, daylight track, studio smoke), so the second set holds one look:
- a dark, neutral studio or a low-key night;
- a near-black ground with a floor and a contact shadow;
- the car as the only light mass;
- a front or rear three-quarter view at about headlight height.

Only official sources are used. A light global grade (saturation and black point) unifies the set; no car is retouched. Each file is 1640×820, JPEG at about quality 80. Mean luminance ranges from 44 to 57 across all nine.

**Brands**

| File | Car | Source page |
|---|---|---|
| `menu-czinger.jpg` | Czinger 21C V Max | https://www.czinger.com/model-21c-v-max (`vmax-hero-canon.jpg`) |
| `menu-ferrari.jpg` | Ferrari 12Cilindri Spider, dark concrete studio | https://www.ferrari.com/en-EN/auto/ferrari-12cilindri-spider |
| `menu-koenigsegg.jpg` | Koenigsegg CC GT, black studio | https://news.cision.com/koenigsegg/r/the-new-koenigsegg-ccgt1,c4382728 (Koenigsegg's press channel) |
| `menu-mclaren.jpg` | McLaren 750S Le Mans, dark studio | https://cars.mclaren.press/models/mclaren-750s/photos |
| `menu-rolls-royce.jpg` | Rolls-Royce Black Badge Spectre Series II, low-key studio | https://www.rolls-roycemotorcars.com/en_US/showroom/black-badge-spectre.html |

**Inventory.** These cars come from the group's own brands, at BMW and Mercedes price level. Alex: "bratj mozhno vse mashiny, toljko s cenoj kotoryje dotjagivajut po urovnju mercedes bmw".

| File | Car | Source page |
|---|---|---|
| `menu-inv-all.jpg` | Chevrolet Corvette ZR1X, wide studio view | https://www.chevrolet.com/performance/corvette |
| `menu-inv-new.jpg` | Mercedes-Maybach S 680 (MAYBACH by Virgil Abloh edition) | https://www.mbusa.com/en/maybach |
| `menu-inv-preowned.jpg` | Chevrolet Corvette ZR1X, front three-quarter | https://www.chevrolet.com/performance/corvette/zr1x |
| `menu-inv-certified.jpg` | Chevrolet Corvette ZR1X, rear three-quarter | https://www.chevrolet.com/performance/corvette/zr1x |

**Compromises**
- Czinger publishes no dark studio photograph. This one is a night street, desaturated.
- Koenigsegg and McLaren stand larger in the frame (about 78% and 82% of the width), because their only dark studio shots are framed tightly.
- Rolls-Royce faces right and is the one pastel car. It is the only dark, neutral studio shot Rolls-Royce publishes.
- Three Inventory images are one car, the ZR1X. Among BMW, Mercedes, GMC, Ford, Jeep, Nissan and Acura, the checked official sources gave no dark-studio image with room at 2:1 and a usable size; only Chevrolet and Mercedes had one.
- The Maybach is the one warm car. Its source is small (1380 px wide), so it is slightly soft on 2× screens. Its limited-edition plate is legible.

**Kept on disk, not wired.** The four generated images (fal, nano-banana-3) of a brutalist parking deck are now `menu-inv-*.gen.jpg`. Their provenance is in `menu-inv.provenance.json`, which still names them by their old file names. The first Brands set exists only in the scratchpad.

The old `col-*.jpg` files stay, because the brand columns under the hero use them.

---

# (v6) ZT Automotive Collection — Homepage v6

30 November 2026 · `prototype/thirty-four-home-v6/` · a copy of v5 with one change so far: the logo in the navigation and the footer is the ZT Automotive Collection wordmark (ZT AUTOMOTIVE with Collection under it), one colour, `assets/zt-collection-wordmark.svg`. It is traced from the outline of `MOOD BOARD/logo/ZTA-Collection_Wordmark.webp`; not an official ZT file. The hero pill shows the five brands only. Not approved.

---

# ZT Automotive Collection — Homepage v5: Arrive in Charlotte

24 November 2026 · `prototype/thirty-four-home-v5/` · v4 with a new map in Showrooms. Everything else is v4; its plan follows below. Not approved.

## Landing and menu (25 Nov 2026)

- **Landing.** The first paint is the whole first screen: the film's poster from edge to edge, the slogan, the menu, one line that says what this is, and a link to the inventory. Then the glass closes over the film and leaves the 34° bar, in about a second. Before: black, a line, pieces of letters, and four seconds until the slogan and the menu could be read.
- **Menu.** It opens with a click on "Brands", never with a hover. Every other link goes to its section. "Marques" is now "Brands" wherever a visitor reads it.

## Showrooms · the map

- **Frame (25 Nov 2026).** The map is the whole screen; its navigation is a glass card on top. The card never stands on a state, and the Pacific shows at the left. The geometry and the relief were extended west and north for this (`tools/map/`).

- **Purpose.** Find a dealership by state, and arrive at the two Charlotte addresses.
- **Motion.** Scroll carries the camera along the 34th parallel, through cloud, over North Carolina and into Charlotte. Choosing a state takes the camera instead: the cloud thickens, parts round the state, and its border takes fire and cools to a clean line.
- **Navigation.** A click on a state zooms in; a click outside or Escape zooms out. One list of five states opens in place. A tag at the pointer and a line under the map say what a click will do.
- **Names.** Pills on a straight line with one bend. Graphite; red for Charlotte and for the choice.
- **Left out (Alex).** Dealership counts, arcs, vertical pins, logos in the panel, zoom by city, dragging, the 34° N label. Ferrari has no confirmed showroom.
- **Phone and reduced motion.** Phone: the map stays above the list, the cloud stands still, the fire is simpler. Reduced motion: no journey, a still map, a finished outline. Without WebGL the plain list stays.
- **Sources.** US Census boundaries, roads and address points (us-atlas 3.0.1, TIGERweb, Census Geocoder); Natural Earth coasts (world-atlas 2.0.2); elevation from Terrain Tiles (SRTM, GMTED2010, ETOPO1). Relief is exaggerated.

---

# ZT Automotive Collection — Homepage v4: inventory

24 November 2026 · `prototype/thirty-four-home-v4/` · v3 with section 4 replaced. Everything not listed here is unchanged from v3; the v3 and v2 plans follow below.

## 4 · Inventory (replaces "In the collection")

- **Purpose.** Find a car that is for sale today, and go to it.
- **Concept.** ZT's own stock in profile, at one scale, on one line. The word stands behind the first row, as "Collection" stands behind the hero's bar.
- **Real cars.** Eleven listings read from charlottemclaren.com and rollsroycemotorcarscharlotte.com on 24 Nov 2026 (year, mileage, price, condition, link to each car's own page). Nine stand on the line; the other two appear when their marque is chosen. Price and availability change daily, and the section says so.
- **Counts.** 240 vehicles listed at McLaren Charlotte, 130 of them from the five marques: Czinger 1, Ferrari 35, Koenigsegg 1, McLaren 29, Rolls-Royce 64. These are a snapshot; on the live site they come from the same feed (`isapi_xml.php?module=inventory`).
- **Scale.** Each car is sized by its real length, so a Phantom is longer than a Senna.
- **Filter.** One row, with counts. The cars on the line leave, then the next ones arrive. The menu, marque columns and footer links still set it.
- **Finder.** Make, then model, for the whole stock; the button names how many it will show and opens the live listings with both applied.
- **Hover.** The car rolls forward a little and its stretch of the line thickens. The same line shows on keyboard focus.
- **Motion.** The line is drawn, the cars drive onto it from the right. Once. Reduced motion: everything is in place.
- **Ground.** Paper, continuing The House; Ownership's dark follows.
- **Phone.** One car per line, six cars, then the finder. Portrait tablet: two per line.
- **Photographs.** McLaren Charlotte and Rolls-Royce Motor Cars Charlotte stock photographs (side profiles from each listing's gallery). The studio background was removed, the camera tilt levelled, the cars' own contact shadow kept and a soft shadow line added. The cars themselves are not retouched. The dealership watermark was in the removed background: ask the showrooms for clean masters before launch.

## Hero

- The film credit and the prototype note are gone (Alex, in Figma). The pause control stays for the keyboard and shows itself when it is reached.

## Names

- "Collection" in the navigation, menu and footer is now "Inventory". The hero word is unchanged.

---

# ZT Automotive Collection — Homepage v3: refinements

24 November 2026 · `prototype/thirty-four-home-v3/` · v2 with six changes requested by the designer. Everything not listed here is unchanged from v2; the v2 plan follows below and still describes those sections.

## 1 · Hero control: rethought

**Its one purpose:** it chooses the film in the frame. Navigation to a marque is the job of the section directly below.

Three compositions were built on one markup and compared in the browser (`?hero=` switches them):

| Variant | What it is | Verdict |
|---|---|---|
| `reel` (chosen) | A broken line of five strokes laid along the bar's own edge. Only the chosen marque is named, by its mark alone, in the open field under the word | Reads as part of the bar; nothing is listed; works at phone width inside the dark diagonal field |
| `strokes` | Five stacked, stepped strokes of the monogram | Reads as a menu icon |
| `type` | Only the active mark, with two arrows and a count | Reads as a carousel |
| `none` | No control | Clean, but the marque films become unreachable |

- The word stays "Collection". Model names, showroom addresses, brand names, divider rules and the readout are gone.
- Hover or keyboard focus on a stroke wipes that marque's footage into the bar; leaving returns to the Collection film. On phones a tap switches and a second tap returns.
- **Marque films:** Czinger (czinger.com), McLaren (McLaren Charlotte's film), Rolls-Royce (Rolls-Royce Motor Cars Charlotte's film, played forward then back). Each is fetched the first time its stroke is chosen. **Koenigsegg and Ferrari have no downloadable official film**, so they show their official still.
- Only one film plays at a time: choosing a marque pauses the Collection film.

## 2 · Marque columns: open in place

- The overlay "rooms" of v2 are removed. Clicking a column widens it until it is the scene; the other four fold to narrow spines at its side, each with its mark turned upright along the spine, one click away.
- While the columns trade width their edges lean, then stand upright again: the diagonal is the transition, not the destination.
- The open column carries the showroom's name, address and three actions on a reading zone that arrives with the width. The photograph re-frames for the wide state.
- No dialog, no inert page, no scroll lock. Escape or "All marques" folds it; scrolling past folds it.
- **Phones:** the 34° band keeps both cuts and grows taller.

## 3 · The House: an architectural page

- Headline: "A national presence. A personal approach." Two lines, heavy then light.
- One photograph: the McLaren Charlotte building at dusk (a frame from the dealership's own film, 1920 px), running off the right edge. The team and handshake photographs are gone from the section.
- Two sentences of introduction and the About link stand in the margin, with the history beneath them: seven years on one rule, one event shown at a time.
- The figures are a sentence: "Since 2014. 18 dealerships, 20 brands, 5 states." Numerals heavy, words light, three stepped lines.
- Checked against ztautogroup.com on 24 Nov 2026: founded 2014 (About, history); "18 dealerships and 20 leading automotive brands across Alabama, Florida, Georgia, North Carolina, and Texas" (home page); 18 also in the August 2026 press item.
- The Automotive News ranking is out of this section (it remains in the Journal). The four values are left for the About page.
- 1,275 px tall at 1440, down from 1,815 (30% shorter).
- Motion: lines rise from their baselines once, the photograph opens from its left edge and drifts a few pixels in its frame.

## 4 · Interlude: the monogram's three bars, restored

- The three 34° bars from the first homepage return as a brand moment with no function: Driven / by / Excellence.
- Each bar is a strip of footage. The outer two wear an ivory face with the word in ink; as the page scrolls the face is drawn off along the bar and the same word is left in light over a photograph. The middle bar is film throughout.
- Placed between Buy, sell, trade and Showrooms: two functional sections, and far from the hero's diagonal and the closing wipe.
- No links, no supporting copy; only the film control and credits.

## 5 · Beyond the showroom: social

- A sideways filmstrip of eight uneven frames standing on three stepped baselines: landscape, portrait, square and two 9:16 reels. It scrolls natively, drags with a mouse, and arrives with a short drift.
- Accounts verified from the sites: @ztautogroup, @mclarenclt, @rollsroycecharlotte, plus ZT's Facebook and LinkedIn. No Instagram account was found for Koenigsegg Charlotte, Czinger Charlotte or Ferrari.
- **These are curated stills, not Instagram posts**, and the section says so. Sources: McLaren Charlotte's site and film, Rolls-Royce Charlotte's film, Czinger Charlotte's film (one reel plays on hover), ZT's own Facebook photographs from the mood board, a Ferrari manufacturer image.
- **Live feed later:** the tiles are plain markup. `data-feed` on the strip takes an endpoint that returns the shape in `assets/social/feed.sample.json`; that endpoint must be a server ZT controls, so no token is ever in the page.
- The Journal's four social links moved here.

## 6 · Skip link

Hidden until the keyboard reaches it.

---

# ZT Automotive Collection — Homepage v2: creative and media plan

24 November 2026 · `prototype/thirty-four-home-v2/` · built on the approved "Thirty-Four Degrees" hero

## The idea

**The 34° line opens the page and closes it. Between those two cuts, ZT is shown as a house with rooms: people, craft, two addresses in Charlotte and a group behind them.**

Version 1 carried one geometry through every section, and every section was about a car. In v2 the diagonal is a device with three jobs only: it frames the film in the hero, it is where a marque room starts, and it turns the ground to paper before the enquiry. Everything else is built square, and each section has its own subject.

## Rhythm of the page

| # | Section | Register | Ground | Subject | Diagonal? | Film? |
|---|---|---|---|---|---|---|
| 1 | Hero | Cinematic | Dark | The Collection | Yes, the bar | Yes |
| 2 | Marques | Interactive | Dark | Five marques, their showrooms | Start of the expansion only | No |
| 3 | The house | Editorial | Paper | ZT Automotive, its people and history | No | No |
| 4 | In the collection | Functional | Dark | Cars for sale | One chamfered window | No |
| 5 | Ownership | Cinematic, vertical | Dark | Craft and service | No | Yes |
| 6 | Buy, sell, trade | Commercial | Paper | Three actions | No | No |
| 7 | Showrooms | Architectural | Dark | Two addresses, the group | No | Yes |
| 8 | Journal | Typographic | Dark | News, community, social | No | No |
| 9 | Enquire | Monumental | Paper | One action | Yes, the ground wipe | No |

Three films on the whole page. Only the hero's loads with the page.

## Media research

### Footage found and used

| File | What it is | Source | Length, size | Used in |
|---|---|---|---|---|
| `assets/video/hero.mp4` | Czinger 21C Spyder at dusk on a desert road, five shots | czinger.com, home page film (`/assets/home/spyder-hero-1080.mp4`) | 18.7 s, 1.8 MB, 1280×720 | Hero bar |
| `assets/video/craft.mp4` | A coachline painted by hand, three shots | Rolls-Royce newsroom, "The pursuit of perfection: craftsmanship at the Home of Rolls-Royce" (press b-roll PF0009969) | 19.0 s, 0.9 MB, 1280×720 | Ownership |
| `assets/video/showroom.mp4` | McLaren Charlotte showroom, reception and building, slowed to half speed | charlottemclaren.com, home page film | 18.3 s, 1.7 MB, 1280×720 | Showrooms, Kenley Lane door |

All three were cut and re-encoded (H.264, no audio track, fast-start). Nothing was generated, retouched or colour-graded. Each has a poster frame taken from the film itself.

### Footage found and not used

| Footage | Source | Why not |
|---|---|---|
| Rolls-Royce Spectre gold detail loop (5.7 s) | rollsroycemotorcarscharlotte.com | Too short to loop without the cut showing; kept as a candidate for a Rolls-Royce room |
| Czinger Charlotte film: concours, Monterey, pit lane (30 s) | czingerclt.com | Good material for an events story once ZT has events of its own to pair it with |
| Czinger history film (12 s) | czingerclt.com | Engineers and laptops; reads as a factory film, not the Collection |
| Rolls-Royce craft b-roll: wood, leather, paint, embroidery (four films, 5 to 7 minutes each) | Rolls-Royce newsroom | Held in reserve; the coachline was chosen because it is dark, slow and reads at any crop |
| Midwest Automotive Designs Sprinter film | luxsprintervanforsale.com | Off the page's subject |
| Local WORK folders | `C:\____WORK` | Other clients' films (Bentley, Ferrari Cauley, Chicago Motor Cars and others). None belong to ZT, so none were used |

Not found: any official Ferrari, McLaren or Koenigsegg film that can be downloaded from their public sites (McLaren and Ferrari stream through players; Koenigsegg links to Vimeo). ZT Automotive's own site has no film.

### Photography found and used

| Subject | Files | Source |
|---|---|---|
| ZT people | `people-service-team.jpg` | ZT Automotive Facebook, supplied in the mood board |
| ZT people | `people-handshake.jpg`, `people-team.jpg`, `people-cheque.jpg` | ztautogroup.com (About history, Foundation) |
| Architecture | `kenley-workshop.jpg` | A frame from McLaren Charlotte's film |
| Architecture | `tryon-facade.jpg` | ztautogroup.com, Locations page |
| Place | `charlotte-rooftop.jpg` | charlottemclaren.com, home page slide |
| Cars | everything else in `assets/img/` | Manufacturer photography already in the project (`assets/oem/SOURCES.md`) |
| Secondary brand marks | `assets/network/*.svg`, `midwest.webp` | ztautogroup.com, the wordmarks ZT uses in its own brand list |

### Permissions

ZT works with these marques as an authorised dealer, and three of the sources are ZT's own dealership websites. That makes use likely, not cleared. Before public launch:

- Rolls-Royce newsroom material is released for editorial use. A dealer homepage is commercial use and needs sign-off through the dealer channel.
- The Czinger film is from Czinger's own site; ask Czinger for the master and for permission.
- McLaren Charlotte's film and photographs belong to the dealership, which ZT now owns; confirm who shot them.
- ZT's photographs are small (750 px wide). They are set small on purpose. A shoot of the Charlotte showrooms and the people in them is the largest single improvement available to this page.

## Section by section

### 1 · Hero — cinematic introduction

- **Purpose.** Say what this is in one screen: the Collection, five marques, Charlotte.
- **Concept.** The approved bar becomes a window. Behind the same 34° cut, a film runs instead of a still.
- **Composition.** Unchanged from the baseline: the monumental word, the bar across it, the index of five marks lower left. The word still sits under the bar.
- **Media.** `hero.mp4`. It opens on the lit car against a pink sky, so the first frame reads, then falls to the blue dusk shots.
- **Second layer.** The same film is drawn into a 64×36 canvas and stretched across the whole hero behind the word at 34% opacity. It is no longer a picture, only a slow change of light. One video element feeds both layers.
- **Interaction.** Hovering a marque wipes its photograph into the bar along the bar's own axis, as before; the readout now names the real showroom and address instead of a placeholder price. Leaving the index returns the bar to the film. A "Pause film" control sits lower right.
- **Phone.** A still: the film's poster frame. No download, no control.
- **Reduced motion / no script.** The poster frame in a fixed bar.
- **Transition.** The bar slides out along its axis and the five columns rise, as approved.
- **Performance.** `preload="metadata"`; 1.8 MB; the film pauses when the hero leaves the screen, when the tab is hidden and when a marque room is open.

### 2 · Primary marques — columns that open into rooms

- **Purpose.** Give each marque its own place and connect it to a real showroom.
- **Concept.** A column is a door. Clicked, its photograph expands to the full screen (GSAP Flip, so the crop travels continuously from the narrow column to the wide frame) and the diagonal lets go: the room is a plain full-bleed photograph with an editorial block of text.
- **Content of a room.** The marque's mark; the showroom's name; its address; one sentence in the showroom's own words where one exists; the models that showroom lists; three actions: see the marque in the collection, open the showroom's site, call.
- **Personality.** Each room is its own photograph and its own composition: the text sits on whichever side the car is not. Rolls-Royce reads from the right; the others from the left.
- **Moving between rooms.** A row of five marks at the foot. The next photograph wipes in at 56°, the perpendicular of the bar, the one place inside a room where the angle returns.
- **Closing.** Escape or Close. The photograph is fitted back into its column (Flip.fit).
- **Film.** None. Five auto-playing films behind five columns would be a slideshow. The column photographs are strong enough.
- **Phone.** The five stacked 34° bands from v1; a tap opens the same room, composed bottom-up.
- **Accessibility.** The room is a dialog: the page behind is inert, focus moves to Close and returns to the column, Escape closes.
- **Ferrari.** No ZT source lists a Ferrari showroom. The room says so.

### 3 · The house — About ZT

- **Purpose.** The portal belongs to a group. Say who they are, with facts.
- **Concept.** The opposite of the hero: paper ground, a square twelve-column grid, a statement, two photographs of people, and numbers.
- **Composition.** A statement in ZT's own words set large across nine columns. Below it, a large photograph of a service team on the left and a narrow text column on the right with a small second photograph under it. Then five figures on one rule, a seven-step timeline on another, and four values in ZT's words.
- **Media.** `people-service-team.jpg`, `people-handshake.jpg`. No cars.
- **Motion.** Photographs open upward out of their frames, once. The figures roll up. The timeline's rule is drawn by the scroll and each year arrives as the line reaches it. Text does not move.
- **Phone.** One column; the large photograph goes full-bleed; the timeline becomes a ruled list.
- **Transition.** A straight edge from the dark monolith to paper. No diagonal.
- **Facts.** All from ztautogroup.com: founded 2014, Badar Family Office, the 2026 Charlotte acquisition, the timeline, the values, "18 dealerships and 20 brands" and five states, No. 98 in the Automotive News Top 100.

### 4 · In the collection — inventory

- **Purpose.** Find a car. Usability first.
- **Concept.** Kept from v1 because it works: a monumental index of model names, a marque filter and one chamfered photograph window.
- **Media.** Static manufacturer photography. No film, no decorative motion.
- **Added.** A row of links to today's real inventory at McLaren Charlotte, Rolls-Royce Motor Cars Charlotte and Koenigsegg Charlotte, since the listings on this page are examples.
- **Removed.** The separate model line-up (the diagonal filmstrip). It repeated the inventory. Each marque's models now live in its room.

### 5 · Ownership — care, after the keys

- **Purpose.** Service is a reason to buy here. Show care, then give four real routes to it.
- **Concept.** A tall film of hands. A portrait frame on the left opens sideways from a slit as the section arrives, then stays in place while the right column scrolls past it.
- **Composition.** Split: five columns of film, seven of text. Heading, four ruled service rows, then a wide photograph of the real service hall at Kenley Lane.
- **Media.** `craft.mp4` (coachline painting, Rolls-Royce); `kenley-workshop.jpg`.
- **Honesty.** The film shows the maker's craft at Goodwood, not ZT's workshop, and the caption says so. The workshop photograph is ZT's own.
- **Services.** McLaren Charlotte service centre and its number; Koenigsegg Charlotte factory-authorised service and parts; Rolls-Royce service appointments; McLaren Roadside Assistance. Each row opens the showroom's page.
- **Phone.** Film full-bleed and still until played; rows stack.
- **Performance.** The film has no source until it is 160 px from the viewport and plays only while on screen.
- **9 Dec 2026, Service (Alex's brief).** The workshop photograph under the rows is gone (`kenley-workshop.jpg` stays in assets, unwired here). On desktop with motion the section holds for 1.66 screen heights: the words leave upward first and completely (0–0.28), the frame stands alone a beat (0.28–0.38, Alex: "nemnogo pauzu nad"), then the film opens from its frame (a clip of a full-screen film, `--open` 0 → 1) to the whole screen, and "Your next service." with "Schedule an appointment" rises into its centre on its own once the film is open (time, not scroll; it sinks back if the film closes), stands, then rises away on scroll before the bare film is released (Alex: the call leaves first, then the film scrolls); the key opens the Inquire panel (PLACEHOLDER, not connected) with the message pre-written. No script, reduced motion, short windows (the rows must fit one screen) and phones: the rows, then the film full width with the call over it; phones widen it from a 6% inset as it arrives. The source is still 1280×720 at about 455 kbit/s: full screen is visibly soft and blocky in the dark areas. A higher-resolution master of PF0009969 ("Coachline", Rolls-Royce PressClub, 27 Mar 2025) is behind the PressClub's login and was not fetched.

### 6 · Buy, sell, trade

- **Purpose.** The commercial section. Three verbs, each with its actions.
- **Concept.** Typographic and plain, on paper: Buy, Sell, Trade set at monumental size in three ruled columns, each followed by one line and the real links.
- **Media.** One photograph of a ZT team, set small with its caption. No cars.
- **Actions.** Finance applications, consignment and trade valuation at McLaren Charlotte and Rolls-Royce Motor Cars Charlotte; ZT's own "Sell my car". "Browse the collection" is the one filled button and turns Rosso on hover.
- **Motion.** The three verbs are set letter by letter, once.
- **Phone.** Three stacked blocks, each verb the width of the screen.

### 7 · Showrooms — two doors

- **Purpose.** Where the cars are, and how the Collection sits inside the group.
- **Concept.** The five marques live at two addresses, so the section is two doors. The open one takes most of the width and shows its showrooms; the other waits in monochrome. Hover, focus or tap swaps them.
- **Composition.** "Charlotte" at monumental size; two full-height panels edge to edge; a wide photograph of the Charlotte skyline; then the group's dealerships by state.
- **Media.** `showroom.mp4` behind 6010 Kenley Lane (interior, reception, building at dusk); `tryon-facade.jpg` behind 1316 South Tryon Street; `charlotte-rooftop.jpg`.
- **Typography.** The street number is set in the lightest weight, very large; the street name beneath it in the heaviest.
- **Information.** Showroom name, website and telephone for McLaren, Koenigsegg, Rolls-Royce and Czinger; Midwest Automotive Designs at Kenley Lane; directions.
- **Motion.** The pair of doors widens from an inset block to the full width as it enters. The skyline photograph drifts slightly.
- **Phone.** The doors stack and open downward.
- **Open point.** The South Tryon photograph is 833 px wide. It holds at this size only because it is darkened.

### 8 · Journal

- **Purpose.** Show that the group is active, and where to follow it.
- **Concept.** Type only. Four dated press items as a ruled list, the Foundation beside them, four social links below.
- **Media.** One photograph: a Ron Carter Cares donation.
- **Content.** The four items on ZT's own press page, with their dates. The Foundation's line and the Ron Carter Cares programme. Events: none are published, so the block says so and is marked as a placeholder.
- **Not done.** Lifestyle and event imagery. There is no confirmed ZT event to show, and manufacturer event footage would imply one.

### 9 · Enquire

- **Purpose.** One action.
- **Concept.** Kept from v1: the ground turns to paper along the 34° line and the word Enquire is set in a skewed frame. This is the diagonal's last appearance.
- **Changed.** The telephone numbers are now the showrooms' own, with the group line last.

### Mega menu

- **Primary.** Five marque columns across the top: photograph, mark, showroom name, "In the collection" and "Showroom site". Clicking a mark opens its room. The photograph is the only preview and is a still, so the menu opens instantly.
- **Sections.** A single column of page sections at the right, ending in Enquire.
- **Secondary.** Below a rule, in smaller type and lower contrast: "ZT Automotive · the group's dealerships". Twelve brand blocks, each headed by the brand's wordmark as ZT shows it, each listing its dealerships with city and state. Eighteen links, each to the dealership's own website, plus "Search all group inventory".
- **Source.** ztautogroup.com, Locations and Locations by make, read 24 November 2026.
- **Fit.** 853 px tall at 1440×900. On phones the menu scrolls and the brand list becomes rows.

### Footer

Four ruled columns: marques, the Collection's sections, ZT Automotive, follow. Functional, dark, no imagery.

## Rules the films follow

- Muted, looping, inline. No audio track in the files.
- One control per film, labelled "Pause film" or "Play film", reachable by keyboard.
- Reduced motion and phones: the poster frame, until the visitor presses play.
- A film plays only while it is on screen and the tab is visible. Never two at once in practice: the three are far apart.
- Without script the page shows the poster frames and loses nothing else.

## What would improve it most

1. A photo and film shoot at both Charlotte addresses: architecture, interiors, people.
2. Cleared masters of the three films, or ZT's own.
3. A decision on Ferrari.
4. Real inventory data in place of the eight example listings.

- **9 Dec 2026, Service film replaced (Alex's choice of candidate #2, plus another brand).** `assets/video/service-loop.mp4` (H.264 High, 1920×1080, 25 fps, 5.0 Mbit/s, faststart, no audio, 7.9 MB), `service-loop.webm` (VP9, 3.9 Mbit/s, 6.2 MB), `service-poster.jpg` (its first frame, 1920×1080, 0.3 MB; also the still for phones and reduced motion). A 12.52 s muted loop of three shots with 0.48 s crossfades; the last shot crosses back into the first, so the loop has no jump. Rights NOT cleared; no credit is shown on the page.
  1. McLaren Charlotte (ZT's own YouTube channel), "2022 In Review", https://www.youtube.com/watch?v=aSgp0QtciuM, 1:47.40–1:50.80: the slow move over McLaren Charlotte's service hall (two-post lifts, McLarens). Slowed to 0.55×, cropped to the middle-right two thirds of the 4K frame so the red Ferrari on the lift at the left edge is out of picture.
  2. Rolls-Royce Motor Cars, "Meet George | Rolls-Royce Apprenticeship Programme", https://youtu.be/oS-XIEVdpSY, 0:34.48–0:37.12: the Goodwood line from above, a Ghost with its doors open.
  3. The same film, 1:28.40–1:33.60: a tracking shot past a red Wraith with its bonnet up and a Phantom in the bay, low sun through the hall windows. The interview shots on either side of both ranges are not used.
  Light grade to sit the two halls together: the McLaren hall warmed slightly and desaturated 10%, the Goodwood shots desaturated 8–14% with the window highlights brought down. No retouching. Koenigsegg and Czinger have no official service or workshop film; Ferrari is excluded; the McLaren Special Operations films (M6GT, Inside MSO) were not needed. Downloaded 9 Dec 2026; the Rolls-Royce film is only offered at 1080p on YouTube, so its two shots are sharp but not 4K-sharp at full screen.

- **9 Dec 2026, showroom map on trial: `?map=globe` and `?map=night`** (`map-globe.js`, `map-globe.css`, `map-night.css`; the default map is unchanged). A night globe from NASA Black Marble, two places, data read from the list in the page. `?map=globe` keeps the panel and portrait photograph over the globe (after Alex's reference); `?map=night` is the compact split from the brief Alex pasted: heading and cities in one row, map 45, places 55 grouped by address, each dealership led by its own mark in one slot at the left (no photographs), the globe dissolving under the words. Redrawn the same day after Alex's "eto ploho": a low oblique camera with the horizon, relief, coast and contours drawn by tone, the other cities' lights held down, both cities always in frame; each dealership is one unit (mark, name, number), the address is the link to directions. Both dissolve into the sections above (--ink) and below (--ink-2) without a seam; with either, the rooftop photograph's foot fades and News and Events stands on flat --ink-2. Imagery and its sources: `assets/map/globe/README.md`. Awaiting Alex's choice.
