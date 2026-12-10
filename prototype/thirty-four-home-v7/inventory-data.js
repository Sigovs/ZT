/* Fields added 10 Dec 2026 (late): description[] (the listing's own text, verbatim, only where it has one), focal (the main
   frame's object-position), servicePhone/serviceTel and serviceHours on a dealer, windowSticker (none of these listings has one),
   cylinders (no listing gives it as a field). The CARFAX badge reads `vin`; a CARFAX 1-Owner record is not stated by any listing.

   ZT Automotive Collection · the inventory, one source for inventory.html (SRP) and vehicle.html (VDP).
   Never typed into either page twice. Every car carries its listing URL and the date it was read.

   Status of each value (SRP_VDP_DIRECTION.md §6):
     L  = read from the car's own listing page on the date in `read`
     F  = the FACETS feed snapshot of 24 Nov 2026 (shown with its date, always)
     D  = decided here (ids, slugs, chapters)
     PH = visible placeholder
   Fields a listing does not give are absent here (never inferred): the page leaves them out, or shows an en dash in Compare.

   Re-read on 10 Dec 2026 (all 11 listings still live, none redirects):
   - Ferrari 812 GTS: $799,996 (it was $759,996 on 9 Dec, the homepage strip's figure).
   - The other ten prices, miles and stock numbers are unchanged since 9 Dec.
   - Rolls-Royce listings label the gearbox "Drivetrain" ("8-speed shiftable automatic"); it is not a drivetrain, so it is left out.
   - Czinger 21C: the listing's "VIN" is "CZ0001", not a vehicle identification number; it is left out. Its description opens
     "Allocation available!", which reads as an order slot rather than a car in stock; that line is not repeated here (ZT to confirm).
   - No listing marks a car certified; no Rolls-Royce listing page states opening hours.
   Option lines: listing order and groups kept; prices, lease/finance, "extended warranty available", "other options" and
   service-interval lines left out; sentence case, American spelling, obvious typing errors in the listing corrected
   (e.g. "Bater charger" -> "Battery charger"); paint and trim names kept as written. */

window.ZT_INVENTORY = {
  read: '10 Dec 2026',
  // F · 24 Nov 2026 feed: shown as "as of 24 Nov 2026" wherever it appears, and never subtracted from the cars read later
  stock: { total: 240, asOf: '24 Nov 2026', brands: { mclaren: 29, 'rolls-royce': 64, ferrari: 35, koenigsegg: 1, czinger: 1 } },
  brands: [   // the hero's order
    { key: 'mclaren', name: 'McLaren', plural: 'McLarens', mark: 'mclaren' },
    { key: 'rolls-royce', name: 'Rolls-Royce', plural: 'Rolls-Royces', mark: 'rolls-royce' },
    { key: 'ferrari', name: 'Ferrari', plural: 'Ferraris', mark: 'ferrari' },
    { key: 'koenigsegg', name: 'Koenigsegg', plural: 'Koenigseggs', mark: 'koenigsegg' },
    { key: 'czinger', name: 'Czinger', plural: 'Czingers', mark: 'czinger' }
  ],
  // L · from each showroom site's header and footer, read 10 Dec 2026
  dealers: {
    'mclaren-charlotte': {
      terms: ['Competitive lease and finance options', 'Extended warranty available'],   // every listing of the showroom ends with these two lines (read 10 Dec 2026)
      name: 'McLaren Charlotte', city: 'Charlotte, NC', street: '6010 Kenley Lane', zip: 'Charlotte, NC 28217',
      phone: '(704) 248-0009', tel: '+17042480009',
      hours: [['Mon–Sat', '10 am – 7 pm'], ['Sun', 'Closed']], hoursRead: '10 Dec 2026',
      directions: 'https://www.charlottemclaren.com/directions/',
      finance: 'https://www.charlottemclaren.com/finance-application',
      trade: 'https://www.charlottemclaren.com/trade-in/',
      inventory: 'https://www.charlottemclaren.com/all-inventory/'
    },
    'rolls-royce-charlotte': {
      terms: ['Competitive lease and finance options', 'Extended warranty available'],   // every listing of the showroom ends with these two lines (read 10 Dec 2026)
      name: 'Rolls-Royce Motor Cars Charlotte', short: 'Rolls-Royce Charlotte', city: 'Charlotte, NC', street: '1316 South Tryon Street', zip: 'Charlotte, NC 28203',
      phone: '(704) 248-7766', tel: '+17042487766', servicePhone: '(704) 248-7766', serviceTel: '+17042487766',
      hours: null,   // the listing pages state none
      directions: 'https://www.rollsroycemotorcarscharlotte.com/directions/',
      finance: 'https://www.rollsroycemotorcarscharlotte.com/finance/',
      trade: 'https://www.rollsroycemotorcarscharlotte.com/value-your-trade/',
      inventory: 'https://www.rollsroycemotorcarscharlotte.com/all-inventory/'
    },
    // L · a ZT Auto Group dealership (not the Collection), read from the group's own listing on 10 Dec 2026, for the TEST car
    // below. The listing states no hours; the directions link is a map search on the address the listing prints.
    'maus-acura-north-tampa': {
      name: 'Maus Acura of North Tampa', city: 'Tampa, FL', street: '11025 N Florida Ave', zip: 'Tampa, FL 33612',
      phone: '(813) 535-6287', tel: '+18135356287',
      hours: null,
      directions: 'https://www.google.com/maps/search/?api=1&query=11025+N+Florida+Ave+Tampa+FL+33612',
      inventory: 'https://www.ztautogroup.com/search-all/'
    }
  },
  cars: [
    {
      id: '2020-koenigsegg-regera-4608', brand: 'koenigsegg', make: 'Koenigsegg', model: 'Regera', year: 2020, condition: 'Used', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://www.koenigsegg.com/model/regera , https://www.motorauthority.com/news/1097066_first-look-at-koenigsegg-regera-1500-hp-from-direct-drive-system
      description: ["The Regera is a hybrid from Koenigsegg, launched at the 2015 Geneva Motor Show and limited to 80 cars. A twin-turbo 5.0-liter V8 works with three electric motors, fed by an 800-volt battery, for a combined 1,500 hp, and Koenigsegg Direct Drive replaces a conventional gearbox entirely. Its Autoskin system opens and closes all of the body panels automatically."],
      miles: 4188, price: 3399996, body: 'Coupe', exterior: 'Gray', interior: 'Black', stock: 'LA007237', vin: 'YT9NN1U19LA007237',
      listedBy: 'mclaren-charlotte', listingNo: 'c-4608', listingUrl: 'https://www.charlottemclaren.com/2020-koenigsegg-regera-c-4608.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/koenigsegg-regera', photoFrame: 3,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in koenigsegg-regera/orig/ (local)
      gallery: { path: 'assets/stock/real/koenigsegg-regera/g-', chapters: [{ name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12] }] },
      options: { Equipment: ['Tresex Aircore carbon wheels', 'Ghost package', 'Carbon side air intake', 'Carbon narrow bonnet / roof', 'Carbon speedster sides', 'Polished carbon inner rocker', 'Interior trim black aluminum', 'Environmental power upgrade'] }
    },
    {
      id: '2019-mclaren-senna-5340', brand: 'mclaren', make: 'McLaren', model: 'Senna', year: 2019, condition: 'Used', certified: null,
      miles: 7826, price: 2999996, body: 'Coupe', drivetrain: 'RWD', engine: '4.0L twin-turbo V8 · 789 hp · 590 lb-ft', exterior: 'Carbon', interior: 'Black', stock: 'KW800382', vin: 'SBM15ACA7KW800382',
      listedBy: 'mclaren-charlotte', listingNo: 'c-5340', listingUrl: 'https://www.charlottemclaren.com/2019-mclaren-senna-c-5340.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/mclaren-senna', photoFrame: 3, focal: '50% 56%',
      // L · printed on the listing's lead frame (the frame itself is not used: it carries the overlay). Each row turns the stage
      // to the frame that shows it, confirmed at 1:1 on 10 Dec 2026.
      highlights: [
        { text: 'Visual carbon fiber body', frame: 10 },
        { text: 'Solar Yellow exterior detail', frame: 27 },
        { text: 'Bespoke front fenders and end plates', frame: 30 },
        { text: 'Solar Yellow brake calipers', frame: 24 },
        { text: 'MSO Defined CF satin sills', frame: 19 }
      ],
      // D · the dealer's own walk-around order is kept. Frames 1 (empty on the server), "main" and 2 (logo and text overlays)
      // are not used; 12 and 16 were dropped at the 1:1 check (CREATIVE_MEDIA_PLAN.md, SRP/VDP section).
      // About the model (Alex, 10 Dec 2026: "nuzhen realnyj redakcionnyj kontent"; approved draft). Facts only, each confirmed by
      // independent reputable sources (the official McLaren Senna page now returns 404): Motor1 https://www.motor1.com/news/224027/mclaren-senna-revealed/ ,
      // Autocar https://www.autocar.co.uk/node/84451 , Autoblog https://www.autoblog.com/news/mclaren-senna-p15-reveal ; power and torque also match the listing.
      // The listing's own two lines (lease and finance, extended warranty) are the dealer's terms, now shown by the price card.
      description: ['The McLaren Senna is the road car McLaren built around the racetrack. It is named for Ayrton Senna, who won his three Formula 1 World Championships with McLaren, and was revealed in December 2017 as a limited series of 500 cars, each assembled by hand in Woking, England. A 4.0-liter twin-turbocharged V8 produces 789 hp and 590 lb-ft, driving the rear wheels through a seven-speed dual-clutch gearbox.'],
      gallery: {
        path: 'assets/stock/real/senna/senna-',
        chapters: [
          { name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] },
          { name: 'Doors and cockpit', frames: [11, 13, 14, 15, 17, 18, 19, 20, 21] },
          { name: 'Details', frames: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33] }
        ],
        alt: {
          3: 'Front three-quarter view, from the right', 4: 'Head-on, low', 5: 'Front three-quarter view with both doors raised',
          6: 'Profile, from the left', 7: 'Rear three-quarter view, from the left', 8: 'From behind, the wing and the twin exhausts',
          9: 'Rear three-quarter view, from the right', 10: 'Profile, from the right',
          11: 'The raised door, from the cabin side', 13: 'The cockpit through the open door', 14: 'The instrument display behind the wheel',
          15: 'The steering wheel and the center screen', 17: 'The center screen and the passenger door', 18: 'The door, raised',
          19: 'The driver’s seat and the sill', 20: 'The cabin from the passenger side', 21: 'The passenger side of the dashboard',
          22: 'The engine cover and the roof scoop, from above', 23: 'The front wheel, from the left', 24: 'The front wheel and the yellow caliper',
          25: 'The front wheel, from the right', 26: 'The rear wheel', 27: 'The nose and the front intakes', 28: 'The roof scoop and the wing',
          29: 'The mirror and the door', 30: 'The wing’s end plate', 31: 'The roof scoop', 32: 'The exhausts', 33: 'The tail and the diffuser'
        }
      }
    },
    {
      id: '2021-mclaren-elva-2193', brand: 'mclaren', make: 'McLaren', model: 'Elva', year: 2021, condition: 'Used', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://www.evo.co.uk/mclaren/201626/mclaren-elva-now-available-with-windscreen-total-production-run-reduced-to-just-149 , https://www.topgear.com/car-news/british/ps14m-elva-mclarens-lightest-ever-road-car , https://www.pistonheads.com/news/ph-britishcars/extreme-mclaren-elva-revealed-with-815hp/41290 , https://es.motor1.com/news/445139/mclaren-limita-produccion-elva-149-unidades/
      description: ["The Elva is an open-cockpit roadster in McLaren's Ultimate Series, revealed in November 2019 without a roof or side windows. Its 4.0-liter twin-turbo V8 makes 804 hp, and where no windscreen is fitted, McLaren's Active Air Management System sends air up and over the cockpit to shelter the occupants. Production, first planned at 399 cars, was later cut to 149, and a windscreen was added as an option."],
      miles: 292, price: 1499996, body: 'Spider', drivetrain: 'RWD', engine: '4.0L twin-turbo V8 · 804 hp · 590 lb-ft', exterior: 'Dove Grey', interior: 'Blue', stock: 'MW815123', vin: 'SBM26ACA8MW815123',
      listedBy: 'mclaren-charlotte', listingNo: 'c-2193', listingUrl: 'https://www.charlottemclaren.com/2021-mclaren-elva-c-2193.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/mclaren-elva', photoFrame: 3,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in mclaren-elva/orig/ (local)
      gallery: { path: 'assets/stock/real/mclaren-elva/g-', chapters: [{ name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12] }] },
      options: { Equipment: ['Calipers: Azura Blue with silver logo', 'Ignition key: carbon fiber', 'Rear brightwork finish: brushed', 'Rear brightwork: Galvanic Grey', 'Forward brightwork finish: brushed', 'Forward brightwork: Galvanic Grey', 'Steering wheel paddles: carbon fiber', 'Carbon fiber interior: 2×2 twill gloss', 'Contrast lower: 2×2 gloss visual carbon fiber', 'Contrast upper: 2×2 gloss visual carbon fiber', 'Tires: Pirelli P Zero Corsa', 'Wheel finish: Dark Stealth', '5-spoke super-lightweight forged wheels', 'Vehicle lift', 'Parking sensors and rear parking camera', 'Warning triangle and first aid kit', 'Branded floor mat set', 'Air conditioning', 'Interior: Jet Black', 'Stealth pack', 'McLaren audio system', 'MSO Dove Grey', 'MSO piping', 'MSO stitch', 'MSO AAMS', 'MSO paddles', 'MSO headrests', 'MSO mirror caps', 'MSO footmats', 'MSO interior materials', 'MSO binnacle', 'MSO mid finisher'] }
    },
    {
      id: '2020-ferrari-488-pista-spider-4775', brand: 'ferrari', make: 'Ferrari', model: '488 Pista Spider', year: 2020, condition: 'Used', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://cdn.ferrari.com/cms/network/media/pdf/cs_ferrari_488_pista_spider_gbr.pdf , https://www.motor1.com/news/268253/ferrari-488-pista-spider-specs/
      description: ["The 488 Pista Spider is the open version of the 488 Pista, a special series whose engine, dynamics and aerodynamics derive from the 488 Challenge and 488 GTE race cars. Ferrari revealed it at the Pebble Beach Concours d'Elegance in August 2018 as its 50th drop-top model. Its 3.9-liter twin-turbo V8 makes 711 hp and works through a seven-speed dual-clutch gearbox, and the roof is a retractable hard top."],
      miles: 4750, price: 1387996, body: 'Convertible', drivetrain: 'RWD', engine: '3.9L twin-turbo V8 · 711 hp · 567 lb-ft', exterior: 'Rosso Mugello', interior: 'Nero', stock: 'L0249595', vin: 'ZFF91HMA1L0249595',
      listedBy: 'mclaren-charlotte', listingNo: 'c-4775', listingUrl: 'https://www.charlottemclaren.com/2020-ferrari-488-pista-spider-c-4775.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/ferrari-488-pista-spider', photoFrame: 3,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in ferrari-488-pista-spider/orig/ (local)
      gallery: { path: 'assets/stock/real/ferrari-488-pista-spider/g-', chapters: [{ name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12] }] },
      options: { Equipment: ['AFS system', 'Yellow brake calipers', 'Carbon fiber front flaps', 'Carbon fiber side air splitter', 'Outer carbon fiber B-post trim', 'Rear diffuser in carbon fiber', 'Front air vents in carbon fiber', 'Carbon fiber underdoor cover', 'Carbon fiber upper tunnel trim', 'Suspension lifter', 'Horse stitched on headrest', 'Carbon fiber rear molding', 'Inner and outer electric mirrors with HomeLink', 'Racing livery, extended'] }
    },
    {
      id: '2023-ferrari-812-gts-5049', brand: 'ferrari', make: 'Ferrari', model: '812 GTS', year: 2023, condition: 'Used', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://cdn.ferrari.com/cms/network/media/pdf/pr_ferrari_812_gts_gbr.pdf , https://www.evo.co.uk/ferrari/812/201709/new-ferrari-812-gts-revealed-v12-convertible-ready-to-roar
      description: ["The 812 GTS is the spider version of the 812 Superfast, presented by Ferrari in September 2019 as its first series-production front-engined V12 spider since the 365 GTS4 of 1969. Its naturally aspirated 6.5-liter V12 makes 789 hp and revs to 8,900 rpm, paired with a seven-speed dual-clutch gearbox. The retractable hard top opens in 14 seconds at speeds up to 28 mph, and the car is built in Maranello."],
      miles: 2049, price: 799996, body: 'Convertible', drivetrain: 'RWD', engine: '6.5L V12 · 789 hp · 530 lb-ft', exterior: 'Giallo Modena', interior: 'Nero', stock: 'P0287347', vin: 'ZFF97CMA8P0287347',
      listedBy: 'mclaren-charlotte', listingNo: 'c-5049', listingUrl: 'https://www.charlottemclaren.com/2023-ferrari-812-gts-c-5049.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/ferrari-812-gts', photoFrame: 3,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in ferrari-812-gts/orig/ (local)
      gallery: { path: 'assets/stock/real/ferrari-812-gts/g-', chapters: [{ name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12] }] },
      options: { Equipment: ['Adaptive front lights and SBL', 'Back radar', 'Black brake calipers', 'Front bumper insert in carbon fiber', 'Rear bumper sides in carbon fiber', 'Rear diffuser in carbon fiber', 'Carbon fiber underdoor cover', 'Carbon fiber inner door handle', 'Carbon fiber driver zone and LEDs', 'Carbon fiber central bridge', 'Carbon fiber door panels', 'Carbon fiber upper tunnel trim', 'Carbon fiber dashboard inserts', 'Suspension lifter'] }
    },
    {
      id: '2024-ferrari-sf90-spider-5283', brand: 'ferrari', make: 'Ferrari', model: 'SF90 Spider', year: 2024, condition: 'Used', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://www.evo.co.uk/ferrari/203265/ferrari-sf90-spider-revealed-986bhp-drop-top-to-join-stradale , https://www.motorauthority.com/news/1127960_ferrari-sf90-spider-price-specs-review-photos-info , https://www.carscoops.com/2020/11/new-ferrari-sf90-spider-drops-its-top-and-brings-1000-hp-to-the-party/
      description: ["The SF90 Spider is the open version of Ferrari's SF90 Stradale plug-in hybrid, revealed in November 2020. A 4.0-liter twin-turbo V8 and three electric motors, two of them on the front axle, give a combined 986 hp, all-wheel drive and about 15 miles of electric-only range, with an eight-speed dual-clutch gearbox at the rear. Its aluminum retractable hard top opens or closes in 14 seconds."],
      miles: 2141, price: 699996, body: 'Convertible', drivetrain: 'AWD', engine: '4.0L plug-in hybrid twin-turbo V8 · 986 hp · 590 lb-ft', exterior: 'Green', interior: 'Black', stock: 'R0306972', vin: 'ZFF96NMA5R0306972',
      listedBy: 'mclaren-charlotte', listingNo: 'c-5283', listingUrl: 'https://www.charlottemclaren.com/2024-ferrari-sf90-spider-c-5283.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/ferrari-sf90-spider', photoFrame: 3,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in ferrari-sf90-spider/orig/ (local)
      gallery: { path: 'assets/stock/real/ferrari-sf90-spider/g-', chapters: [{ name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12] }] },
      options: { Equipment: ['Interior variation', 'Spec livery 2', 'Painted carbon sill kick', 'Stitching variation', 'AFS system (America)', 'Back radar', 'Aluminum brake calipers', 'Carbon fiber side air splitter', 'Rear diffuser in carbon fiber', 'Carbon fiber underdoor cover', 'Carbon fiber wheel cups', 'Carbon fiber driver zone and LEDs', 'Exterior sill kick in carbon'] }
    },
    {
      id: '2027-rolls-royce-phantom-5252', brand: 'rolls-royce', make: 'Rolls-Royce', model: 'Phantom', year: 2027, condition: 'New', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://newsroom.rolls-roycemotorcars.com/rolls-royce-phantom-a-new-expression , https://www.goodwood.com/grr/road/news/new-Rolls-Royce-Phantom/ , https://newsroom.rolls-roycemotorcars.com/the-pursuit-of-perfection--craftsmanship-at-the-home-of-rolls-royce , https://www.hrowen.co.uk/?p=22330
      description: ["Phantom is the pinnacle of the Rolls-Royce range; its eighth generation was presented in 2017 on a new aluminum spaceframe, and Series II followed in 2022. A 6.75-liter twin-turbo V12 produces 563 hp and 664 lb-ft, and across the dashboard the Gallery is designed to display a work of art. Like every Rolls-Royce, it is designed and built by hand at Goodwood in West Sussex."],
      miles: 55, price: 619150, engine: '6.8L twin-turbo V12 · 563 hp · 664 lb-ft', stock: 'VU237608', vin: 'SCA23HE08VU237608',
      listedBy: 'rolls-royce-charlotte', listingNo: 'c-5252', listingUrl: 'https://www.rollsroycemotorcarscharlotte.com/new-vehicle-2027-rolls-royce-phantom-c-5252/', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/rollsroyce-phantom', photoFrame: 6,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in rollsroyce-phantom/orig/ (local)
      gallery: { path: 'assets/stock/real/rollsroyce-phantom/g-', chapters: [{ name: 'Exterior', frames: [6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12, 13, 14, 15] }] },
      options: {
        Exterior: ['Main exterior color Black Diamond', 'No coachline'],
        'Exterior options': ['Spirit of Ecstasy', 'Front license plate delete'],
        'Interior style': ['Primary interior color Mandarin', 'Secondary interior color Black', 'Bespoke interior: module editing', 'Shooting Star headliner', 'Colored stitching Black', 'RR monogram to all headrests, Black', 'Immersive seating with center console', 'Individual seat configuration', 'Rear massage seats', 'Fixed rear seat middle console', 'Piano Black', 'Thicker two-tone steering wheel, Mandarin', 'Fiddleback'],
        'Interior options': ['Non-engraved treadplates', 'Active cruise control', 'Rear theater configuration', 'Picnic tables', 'Comfort entry system', 'Black trunk trim'],
        Personalization: ['Signature key, Mandarin'],
        Other: ['High-beam assistance', 'Apple CarPlay', 'Decoding for no-dazzle high-beam assistant', 'Intelligent emergency call', 'TeleServices', 'ConnectedDrive services']
      }
    },
    {
      id: '2027-rolls-royce-black-badge-cullinan-5245', brand: 'rolls-royce', make: 'Rolls-Royce', model: 'Black Badge Cullinan', year: 2027, condition: 'New', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://newsroom.rolls-roycemotorcars.com/rolls-royce-black-badge-cullinan-series-ii-the-alter-ego-evolved , https://www.motor1.com/news/241642/rolls-royce-cullinan-official-debut/ , https://www.goodwood.com/grr/road/news/the-rolls-royce-cullinan-is-here-to-redefine-super-luxury-travel/ , https://newsroom.rolls-roycemotorcars.com/the-pursuit-of-perfection--craftsmanship-at-the-home-of-rolls-royce
      description: ["Cullinan, revealed in May 2018, was the first Rolls-Royce with all-wheel drive and is built on an all-aluminum spaceframe. Black Badge Cullinan, from the marque's alter ego, was presented in Series II form in May 2024, with a 6.75-liter twin-turbo V12 making 591 hp and 664 lb-ft, a ZF eight-speed gearbox and steering on both axles. Like every Rolls-Royce, it is designed and built by hand at Goodwood in West Sussex."],
      miles: 28, price: 548250, engine: '6.8L twin-turbo V12 · 591 hp · 664 lb-ft', exterior: 'Tempest Grey', interior: 'Commissioned Collection Radiant Blue', stock: 'VU237959', vin: 'SLA33HA01VU237959',
      listedBy: 'rolls-royce-charlotte', listingNo: 'c-5245', listingUrl: 'https://www.rollsroycemotorcarscharlotte.com/new-vehicle-2027-rolls-royce-black-badge-cullinan-c-5245/', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/rollsroyce-bb-cullinan', photoFrame: 6,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in rollsroyce-bb-cullinan/orig/ (local)
      gallery: { path: 'assets/stock/real/rollsroyce-bb-cullinan/g-', chapters: [{ name: 'Exterior', frames: [6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12, 13, 14, 15] }] },
      options: {
        Exterior: ['Main exterior color Tempest Grey', 'No coachline', '23-inch Black Badge wheel', 'Black brake calipers'],
        'Exterior options': ['Dark chrome Spirit of Ecstasy'],
        'Interior style': ['Primary interior color Radiant Blue', 'Secondary interior color Black', 'Bespoke interior: module editing', 'Extended leather headliner', 'Shooting Star headliner', 'Lounge seat', 'Black Badge technical carbon', 'Thicker black steering wheel'],
        'Interior options': ['Illuminated Black Badge treadplates', 'Active cruise control', 'Rear theater configuration', 'Picnic tables', 'Comfort entry system', 'Lambswool footmats', 'Polished stainless steel package'],
        Personalization: ['Signature key, Radiant Blue'],
        Other: ['High-beam assistance', 'Apple CarPlay', 'Decoding for no-dazzle high-beam assistant', 'Loading assistant', 'Intelligent emergency call', 'TeleServices', 'ConnectedDrive services']
      }
    },
    {
      id: '2027-mclaren-750s-spider-5312', brand: 'mclaren', make: 'McLaren', model: '750S Spider', year: 2027, condition: 'New', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://www.motor1.com/news/664007/2024-mclaren-750s-revealed-740-hp/ , https://www.evo.co.uk/mclaren/205851/2023-mclaren-750s-revealed-as-new-flagship-supercar , https://www.evo.co.uk/mclaren/750s/206992/mclaren-750s-spider-2024-review-an-intoxicating-open-top-supercar , https://www.autoexpress.co.uk/mclaren/750s/365181/new-mclaren-750s-spider-2024-review-ticks-all-drop-top-supercar-boxes
      description: ["The 750S Spider is the convertible version of the 750S, which McLaren revealed in April 2023 as the successor to the 720S. Its 4.0-liter twin-turbo V8 makes 740 hp and 590 lb-ft and drives the rear wheels through a seven-speed transmission. The car is built around a carbon fiber tub, and its retractable hard top opens or closes in 11 seconds."],
      miles: 30, price: 448996, body: 'Convertible', drivetrain: 'RWD', engine: '4.0L twin-turbo V8 · 740 hp · 590 lb-ft', exterior: 'Volcano', interior: 'Carbon Black / McLaren Orange', stock: 'VW010874', vin: 'SBM14BCA4VW010874',
      listedBy: 'mclaren-charlotte', listingNo: 'c-5312', listingUrl: 'https://www.charlottemclaren.com/2027-mclaren-750s-spider-c-5312.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/mclaren-750s-spider', photoFrame: 3,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in mclaren-750s-spider/orig/ (local)
      gallery: { path: 'assets/stock/real/mclaren-750s-spider/g-', chapters: [{ name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12] }] },
      options: { Equipment: ['Tires: Pirelli P Zero', 'Calipers: anodized black with white logo', 'Wheel finish: Stealth', 'Turbine forged alloy wheels, 10-spoke', 'Vehicle lift', 'Battery charger, lithium-ion', 'Car cover', 'McLaren branded floor mats', 'Printed owner’s manual', 'Americas accessories pack', 'Interior theme: Performance', 'Seat belts: McLaren Orange', 'Steering wheel clasp and paddles: brushed titanium', 'Steering wheel finish: Jet Black leather', 'Seat back: Carbon Black', 'Manually adjustable seat', 'Seat type: Comfort', 'Sill finishers: Carbon Black Alcantara', 'Performance Carbon Black and McLaren Orange', 'Active rear spoiler, body color', 'Body-color front fender', 'Headlight surround, gloss black', 'Rear bumper: body-color upper, gloss black lower', 'Hood, body color', 'Exhaust finisher: natural steel', 'Audio system, 4 speakers', 'MSO Bespoke paint: Volcano Orange'] }
    },
    {
      id: '2025-rolls-royce-black-badge-ghost-4623', brand: 'rolls-royce', make: 'Rolls-Royce', model: 'Black Badge Ghost', year: 2025, condition: 'Used', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://newsroom.rolls-roycemotorcars.com/rolls-royce-announces-black-badge-ghost-the-purest-black-badge-yet , https://newsroom.rolls-roycemotorcars.com/rolls-royce-presents-black-badge-ghost-series-ii-a-daring-expression-of-luxury-and-power , https://newsroom.rolls-roycemotorcars.com/the-pursuit-of-perfection--craftsmanship-at-the-home-of-rolls-royce
      description: ["Black Badge is the alter ego Rolls-Royce introduced in 2016 on Wraith and Ghost. Black Badge Ghost was announced in October 2021 with its 6.75-liter twin-turbo V12 raised to 591 hp and 664 lb-ft, a ZF eight-speed gearbox, all-wheel drive, four-wheel steering and the Planar suspension system; a Series II followed in October 2024. It is designed and built by hand at Goodwood in West Sussex."],
      miles: 10654, price: 419996, engine: '6.8L twin-turbo V12 · 591 hp · 664 lb-ft', exterior: 'Special Order Galileo Blue', interior: 'Special Order Galileo Blue', stock: 'SU229487', vin: 'SCA33GZ09SU229487',
      listedBy: 'rolls-royce-charlotte', listingNo: 'c-4623', listingUrl: 'https://www.rollsroycemotorcarscharlotte.com/used-vehicle-2025-rolls-royce-black-badge-ghost-c-4623/', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/rollsroyce-bb-ghost', photoFrame: 6,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in rollsroyce-bb-ghost/orig/ (local)
      gallery: { path: 'assets/stock/real/rollsroyce-bb-ghost/g-', chapters: [{ name: 'Exterior', frames: [6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12, 13, 14, 15] }] },
      options: {
        Exterior: ['Main exterior color Galileo Blue', 'Special order paint', 'Coachline color Black', 'Single coachline', 'Black brake calipers'],
        'Exterior options': ['Dark chrome Spirit of Ecstasy', 'Chrome-plated visible exhausts'],
        'Interior style': ['Primary interior color Galileo Blue', 'Secondary interior color Black', 'Tertiary interior color Charles Blue', 'Bespoke interior: module editing', 'Extended leather headliner', 'Shooting Star headliner', 'Instrument panel with inner stitch', 'Contrast seat piping, Charles Blue', 'Extended piping, Charles Blue', 'RR monogram to all headrests, Charles Blue', 'Immersive seating with occasional third seat', 'Individual seat configuration', 'Rear massage seats', 'Rear ventilated seats', 'Heated passenger surround', 'Central cool chamber', 'Black Badge technical fiber', 'Extended veneer, high gloss', 'Thicker black steering wheel'],
        'Interior options': ['Illuminated Black Badge treadplates', 'Active cruise control', 'Rear theater configuration', 'Picnic tables', 'Rolls-Royce Bespoke Audio', 'Colored interior brightwork, Black', 'Comfort entry system', 'Black trunk trim', 'Lambswool footmats', 'Polished stainless steel package', 'VIN plaque', 'HEA control'],
        Personalization: ['Signature key, Charles Blue'],
        Other: ['High-beam assistance', 'Apple CarPlay', 'Decoding for no-dazzle high-beam assistant', 'Intelligent emergency call', 'TeleServices', 'ConnectedDrive services']
      }
    },
    {
      id: '2026-czinger-21c-4609', brand: 'czinger', make: 'Czinger', model: '21C', year: 2026, condition: 'New', certified: null,
      // About the model (Alex, 10 Dec 2026, approved approach): facts confirmed by the manufacturer or two reputable sources;
      // no price, no rival, nothing about this particular car. Sources: https://www.czinger.com/model-21c-v-max , https://www.czinger.com/model-21c-hdf , https://www.czinger.com/dna
      description: ["Czinger, founded in 2019, designs, engineers and hand-assembles the 21C hybrid in Los Angeles. Its own 2.88-liter twin-turbo V8 makes 750 hp and revs to 11,000 rpm, while two electric motors on the front axle and a crankshaft-mounted motor generator add 500 hp, for 1,250 hp combined. Driver and passenger sit in line, one behind the other, and printed metal parts, from suspension to crash structures, are joined to a carbon fiber monocoque."],
      miles: 15, price: null, exterior: 'McLaren Napier Green', interior: 'Black', stock: '00CZ0001',
      listedBy: 'mclaren-charlotte', listingNo: 'c-4609', listingUrl: 'https://www.charlottemclaren.com/2026-czinger-21c-c-4609.htm', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/real/czinger-21c', photoFrame: 3,
      // the listing's own gallery, frames read 10 Dec 2026, watermark cleaned (tools/listing/unwatermark.py); originals in czinger-21c/orig/ (local)
      gallery: { path: 'assets/stock/real/czinger-21c/g-', chapters: [{ name: 'Exterior', frames: [3, 4, 5, 6, 7, 8, 9, 10] }, { name: 'Interior', frames: [11, 12] }] },
      options: { Equipment: ['Semi-exposed carbon fiber body', 'Exposed carbon fiber side sills', 'Premiere full leather interior', 'Premiere two-piece wheels', 'Premiere color interior trim', 'Custom headrest embroidery', 'Custom paint color', 'Lasso stripe', 'Contrast stitch to interior'] }
    },
    /* TEST · one ordinary car from a real ZT Auto Group dealer listing, read live on 10 Dec 2026. It proves the templates on
       lot photography and dealer-generic data: 37 lot photographs (4:3, the dealer's banner printed on the exterior frames),
       a fee breakdown instead of one price, 68 equipment lines. `test: true` keeps it out of the default listing: it appears
       only under inventory.html?test=scale or at vehicle.html?car=2024-acura-integra-ra011845.
       Left out on purpose: the body style (the listing's field says "Sedan", its title "4D Hatchback": a conflict, so neither
       is shown), the trim (not stated as a field), the warranty lines (promises about coverage on a used car, CP6), the
       listing's sales lines ("clean vehicle history", "one owner", "non-smoker", "contact Janet with 555 code"), the EPA
       figures. Frames 2, 11 and 22 are the dealer's "MausCare" advertisements, not photographs of the car, and are dropped.
       The photographs were downloaded for local test use only (assets/stock/test/…/orig/ keeps the dealer's files). */
    {
      id: '2024-acura-integra-ra011845', test: true, brand: 'acura', make: 'Acura', model: 'Integra', year: 2024, condition: 'Used', certified: null,
      miles: 24172, price: 27465,
      // the listing's own price lines: its advertised (total) price includes the dealer's fees; taxes, title, tag and registration are excluded
      priceLines: [['Suggested retail price', 30022], ['Maus discount', -4141], ['Predelivery service charge', 1095], ['Electronic registration filing fee', 489], ['Total price', 27465]],
      priceNote: 'Excludes taxes, title, tag and registration, as the listing states.',
      description: [
        "This 2024 Acura Integra Base is a sharp, well-maintained liftback finished in white with ebony leatherette-trimmed seating. With just over 24,000 miles, this one-owner vehicle has been serviced at Maus and carries a clean history. It's powered by a 1.5L four-cylinder engine paired with a CVT transmission and delivers EPA-estimated 30 city / 37 highway MPG. Actual mileage may vary.",
        "You'll appreciate the thoughtful technology features and driver assistance systems that come standard on this Integra. The heated seats, moonroof, and premium audio keep every drive comfortable and engaging, while the backup camera and blind spot monitoring add confidence in any driving situation. As a non-smoker vehicle maintained by our team, it represents genuine value in today's market."
      ],
      focal: '50% 66%',
      drivetrain: 'FWD', transmission: 'CVT', engine: '1.5L I4 DOHC 16V', exterior: 'White', interior: 'Ebony, leatherette-trimmed seating surfaces',
      stock: 'RA011845', vin: '19UDE4H27RA011845',
      listedBy: 'maus-acura-north-tampa', listingNo: 'RA011845',
      listingUrl: 'https://www.ztautogroup.com/details/?vin=19UDE4H27RA011845&type=used&desc=2024-Acura-Integra-4D-Hatchback-Sedan', read: '10 Dec 2026',
      cardPhoto: 'assets/stock/test/acura-integra-2024-ra011845/card',
      // lot photographs: the dealer's order, 1440 × 1080 and 1600 × 1200 sources, WebP at their own width (max 1600) and 800
      photos: {
        path: 'assets/stock/test/acura-integra-2024-ra011845/', widths: [800, 1600], ratio: 4 / 3,
        frames: [1, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
        excluded: { 2: 'dealer advertisement', 11: 'dealer advertisement', 22: 'dealer advertisement' }
      },
      // L · the bullet list in the listing's description
      highlights: [
        { text: 'Android Auto and Apple CarPlay' }, { text: 'Backup camera with blind spot monitor' }, { text: 'Lane keeping assist system' },
        { text: 'Heated front bucket seats with leatherette trim' }, { text: 'Power moonroof' }, { text: 'Bluetooth and satellite radio capability' },
        { text: 'Automatic temperature control' }, { text: 'Electronic stability control and traction control' }, { text: '17-inch aluminum alloy wheels' },
        { text: 'Leather steering wheel' }
      ],
      // L · the listing's "Optional Equipment", in its order, sentence case
      options: { Equipment: ['8 speakers', 'AM/FM radio', 'Radio data system', 'Radio: Acura Premium Audio System', 'Air conditioning', 'Automatic temperature control', 'Front dual-zone A/C', 'Rear window defroster', 'Power driver seat', 'Power steering', 'Power windows', 'Remote keyless entry', 'Steering wheel mounted audio controls', 'Four-wheel independent suspension', 'Speed-sensing steering', 'Traction control', '4-wheel disc brakes', 'ABS brakes', 'Dual front impact airbags', 'Dual front side impact airbags', 'Front anti-roll bar', 'Knee airbag', 'Low tire pressure warning', 'Occupant sensing airbag', 'Overhead airbag', 'Rear anti-roll bar', 'Rear side impact airbag', 'Power moonroof', 'Brake assist', 'Electronic stability control', 'Lane departure: Lane Keeping Assist System (LKAS) active', 'Auto high-beam headlights', 'Delay-off headlights', 'Fully automatic headlights', 'Panic alarm', 'Security system', 'Speed control', 'Bumpers: body-color', 'Heated door mirrors', 'Power door mirrors', 'Apple CarPlay / Android Auto', 'Auto-dimming rear-view mirror', 'Compass', 'Driver door bin', 'Driver vanity mirror', 'Front reading lights', 'Illuminated entry', 'Leather shift knob', 'Leather steering wheel', 'Outside temperature display', 'Overhead console', 'Passenger vanity mirror', 'Rear seat center armrest', 'Tachometer', 'Telescoping steering wheel', 'Tilt steering wheel', 'Trip computer', 'Front bucket seats', 'Front center armrest', 'Heated front bucket seats', 'Heated front seats', 'Leatherette-trimmed seating surfaces', 'Split folding rear seat', 'Passenger door bin', '17-inch aluminum alloy wheels', 'Alloy wheels', 'Speed-sensitive wipers', 'Variably intermittent wipers'] }
    }
  ]
};
