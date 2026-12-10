/* ZT · TEST DATA, NOT REAL LISTINGS (10 Dec 2026).
   Loaded only by inventory.html?test=scale, and by vehicle.html for an id that starts with "test-". Never shown by default.
   Purpose: to check the listing's layout and its filters with ~70 cars and with the kinds of stock a dealer group carries
   (a $30k used Acura beside a $3M hypercar): many makes, long model names, missing fields, "Price on request", 0 to 150,000
   miles, certified cars. Every entry below is INVENTED: names, figures, stock numbers. The photographs are the 12 real
   listing photographs reused at random, so a picture does not show the car named under it (CP7: acceptable only because
   the page says so on screen, in a band above the cars and on every test card). Delete this file and nothing else changes. */
(() => {
  const D = window.ZT_INVENTORY;
  const q = new URLSearchParams(location.search);
  // the flag: inventory.html?test=scale, or a vehicle page asked for a test car by its id
  if (!D || !(q.get('test') === 'scale' || /^test-/.test(q.get('car') || ''))) return;
  // a fixed seed: the same 60 cars every time, so a screenshot can be compared with the next one
  let s = 20261210;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const between = (a, b, step = 1) => Math.round((a + rnd() * (b - a)) / step) * step;
  const slug = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // make, model, trim (or null), body (or null: a feed that leaves it blank), price range, year range
  const MODELS = [
    ['Acura', 'Integra', 'A-Spec Tech Package', 'Hatchback', [24e3, 36e3], [2023, 2026]],
    ['Acura', 'MDX', 'Type S Advance', 'SUV', [38e3, 72e3], [2021, 2026]],
    ['Acura', 'RDX', null, 'SUV', [26e3, 45e3], [2019, 2025]],
    ['Toyota', 'Camry', 'XSE', 'Sedan', [18e3, 34e3], [2018, 2026]],
    ['Toyota', 'RAV4', 'Hybrid XLE Premium', 'SUV', [22e3, 41e3], [2019, 2026]],
    ['Toyota', 'Tacoma', 'TRD Off-Road Double Cab', 'Pickup', [28e3, 52e3], [2018, 2026]],
    ['Toyota', 'Corolla', 'LE', 'Sedan', [14e3, 26e3], [2015, 2025]],
    ['Honda', 'Accord', 'Sport 2.0T', 'Sedan', [19e3, 34e3], [2018, 2025]],
    ['Honda', 'CR-V', 'EX-L', 'SUV', [9e3, 38e3], [2011, 2025]],
    ['Chevrolet', 'Corvette', 'Stingray 3LT Convertible', 'Convertible', [62e3, 112e3], [2020, 2026]],
    ['Chevrolet', 'Silverado 1500', 'LT Trail Boss Crew Cab', 'Pickup', [34e3, 61e3], [2019, 2026]],
    ['Ford', 'Mustang', 'GT Premium', 'Coupe', [24e3, 52e3], [2016, 2025]],
    ['Ford', 'F-150', 'Lariat SuperCrew 5.5 ft box', 'Pickup', [31e3, 68e3], [2018, 2026]],
    ['BMW', 'M4', 'Competition xDrive', 'Coupe', [64e3, 98e3], [2021, 2026]],
    ['Mercedes-Benz', 'G-Class', 'AMG G 63', 'SUV', [148e3, 259e3], [2019, 2026]],
    ['Mercedes-Benz', 'S-Class', 'S 580 4MATIC', 'Sedan', [72e3, 138e3], [2021, 2026]],
    ['Porsche', '911', 'Carrera GTS Cabriolet', 'Convertible', [128e3, 212e3], [2019, 2026]],
    ['Porsche', 'Cayenne', 'Turbo E-Hybrid Coupe', 'SUV', [78e3, 168e3], [2020, 2026]],
    ['Lamborghini', 'Huracán', 'EVO Spyder', 'Convertible', [228e3, 312e3], [2020, 2024]],
    ['Lamborghini', 'Urus', 'Performante', 'SUV', [238e3, 299e3], [2022, 2025]],
    ['McLaren', 'Artura', null, 'Coupe', [168e3, 252e3], [2023, 2026]],
    ['McLaren', '750S', null, 'Coupe', [298e3, 364e3], [2024, 2026]],
    ['Ferrari', 'Roma', 'Spider', 'Convertible', [228e3, 298e3], [2022, 2026]],
    ['Ferrari', 'Purosangue', null, 'SUV', [489e3, 699e3], [2023, 2026]],
    ['Rolls-Royce', 'Cullinan', 'Series II', 'SUV', [329e3, 489e3], [2020, 2027]],
    ['Rolls-Royce', 'Black Badge Cullinan', 'Series II', null, [459e3, 589e3], [2025, 2027]],
    ['Rolls-Royce', 'Spectre', null, 'Coupe', [389e3, 459e3], [2024, 2027]],
    ['Nissan', 'Rogue', 'SV', 'SUV', [6e3, 29e3], [2015, 2025]],
    ['Jeep', 'Grand Cherokee L', 'Summit Reserve 4x4', 'SUV', [29e3, 61e3], [2021, 2026]],
    ['Ram', '1500', 'Big Horn Quad Cab', 'Pickup', [9e3, 48e3], [2016, 2026]],
    ['Mazda', 'CX-5', 'Turbo Signature', 'SUV', [18e3, 39e3], [2018, 2026]]
  ];
  const COLORS = [['White', 'Black'], ['Black', 'Black'], ['Gray', 'Ebony'], ['Silver', 'Gray'], ['Blue', 'Tan'], ['Rosso Corsa', 'Nero'], ['Arctic White', 'Jet Black'], ['Midnight Sapphire', 'Arctic White'], ['Red', 'Black'], [null, null]];
  const DRIVE = ['FWD', 'AWD', 'RWD', '4WD', null];
  const GEAR = ['Automatic', '8-speed automatic', 'CVT', '10-speed automatic', 'Manual', null];
  // the 12 real listing photographs (11 Collection cards + the Acura): reused here, so photograph and name never match
  const PHOTOS = [...D.cars.map(c => c.cardPhoto)];

  D.dealers['test-lot'] = {
    name: 'Test dealership (not real)', city: 'Test City, NC', street: '1 Test Street', zip: 'Test City, NC 00000',
    phone: '(000) 000-0000', tel: '+10000000000', hours: null, directions: null, inventory: null, test: true
  };

  const out = [];
  for (let i = 0; i < 60; i++) {
    const [make, model, trim, body, [p0, p1], [y0, y1]] = MODELS[i % MODELS.length];
    const year = between(y0, y1);
    const isNew = year >= 2026 && rnd() > .35;
    const miles = isNew ? between(4, 60) : Math.max(120, between(800, year < 2018 ? 150000 : 42000, 10));
    const onRequest = rnd() < .06 || (make === 'Rolls-Royce' && rnd() < .3);
    const [exterior, interior] = pick(COLORS);
    const brand = slug(make);   // the five keep their keys (mclaren, rolls-royce, ...); every other make is its slug
    const n = String(i + 1).padStart(2, '0');
    out.push({
      id: `test-${n}-${year}-${slug(make)}-${slug(model)}`, test: true, testData: true,
      brand, make, model, trim: trim && rnd() > .2 ? trim : null, year,
      condition: isNew ? 'New' : 'Used', certified: !isNew && rnd() < .12 ? true : null,
      miles, price: onRequest ? null : between(p0, p1, 1000) - 4,
      body: body && rnd() > .1 ? body : null, drivetrain: pick(DRIVE), transmission: pick(GEAR),
      exterior: exterior || undefined, interior: interior || undefined,
      stock: `T${String(between(100000, 999999))}`,
      listedBy: 'test-lot', listingNo: 'test', listingUrl: null, read: 'test data',
      cardPhoto: pick(PHOTOS)
    });
  }
  D.cars.push(...out);
  D.testCount = out.length;
})();
