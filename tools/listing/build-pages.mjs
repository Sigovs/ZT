// Writes prototype/thirty-four-home-v7/inventory.html, vehicle.html and vehicle-concept.html from their sources in this folder.
// vehicle-concept.html is the walk-around kept as a concept (Alex, 10 Dec 2026); nothing links to it.
// The chrome (navigation, mega menu, Inquire panel) is copied from index.html, so its markup and classes stay the homepage's;
// only the links change, from in-page anchors to the pages they now lead to. The footer is written here in the hero's brand order.
// The SRP's no-script fallback (the default list of cards) is rendered from inventory-data.js + cards.js, the files the page itself reads.
// usage: node tools/listing/build-pages.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const V7 = path.resolve(here, '../../prototype/thirty-four-home-v7');
const home = fs.readFileSync(path.join(V7, 'index.html'), 'utf8');
const cut = (from, to) => { const a = home.indexOf(from), b = home.indexOf(to, a); if (a < 0 || b < 0) throw new Error('not found: ' + from); return home.slice(a, b + to.length); };

// the stylesheets the homepage loads, with their cache numbers as they are today (map.css carries nothing these pages use)
const css = [...home.matchAll(/<link rel="stylesheet" href="((?:base|home|v2|v3|v4)\.css\?v=\d+)">/g)].map(m => `<link rel="stylesheet" href="${m[1]}">`).join('\n');

let chrome = cut('<header class="nav" id="nav">', '<div class="mega-veil" aria-hidden="true"></div>');
const SECTIONS = ['house', 'service', 'trade', 'showrooms', 'journal', 'network', 'marques', 'enquire', 'social'];
chrome = chrome
  .replace('<header class="nav" id="nav">', '<header class="nav is-stuck" id="nav">')
  .replace('class="nav__brand" href="#top"', 'class="nav__brand" href="index.html"')
  // the five marks beside the logo: on these pages each one is that brand's cars
  .replace(/<a href="#marques" data-open="([a-z-]+)">/g, (m, k) => `<a href="inventory.html?brand=${k}">`)
  // the Inventory word still opens the panel; without script it is the inventory
  .replace('<a href="#collection" data-menu="inventory"', '<a href="inventory.html" data-menu="inventory"')
  .replace('<a href="#marques" data-menu="marques"', '<a href="index.html#marques" data-menu="marques"')
  // the mega menu's Inventory rows land on the listing (SRP_VDP_DIRECTION.md §3.2); the placeholders are gone
  .replace(/<a class="mrow__main" href="#collection" data-filter="all"><span class="mrow__word">All inventory/, '<a class="mrow__main" href="inventory.html"><span class="mrow__word">All inventory')
  .replace(/<a class="mrow__main" href="#collection" data-filter="all" data-placeholder="[^"]*"><span class="mrow__word">New inventory/, '<a class="mrow__main" href="inventory.html?condition=new"><span class="mrow__word">New inventory')
  .replace(/<a class="mrow__main" href="#collection" data-filter="all" data-placeholder="[^"]*"><span class="mrow__word">Pre-owned inventory/, '<a class="mrow__main" href="inventory.html?condition=pre-owned"><span class="mrow__word">Pre-owned inventory')
  .replace(/<a class="mrow__main" href="#collection" data-filter="all" data-placeholder="[^"]*"><span class="mrow__word">Certified inventory/, '<a class="mrow__main" href="inventory.html?condition=certified"><span class="mrow__word">Certified inventory')
  .replace(/PLACEHOLDER: New, Pre-owned and Certified lead to the inventory strip until the listing page exists\./, 'New, Pre-owned and Certified land on inventory.html (10 Dec 2026).')
  // the brand rows: that brand's cars
  .replace(/<a class="mrow__main" href="#collection" data-filter="([a-z-]+)">/g, (m, k) => `<a class="mrow__main" href="inventory.html?brand=${k}">`)
  .replace(/<a href="#collection" data-filter="all">/g, '<a href="inventory.html">')
  .replace(new RegExp(`href="#(${SECTIONS.join('|')})"`, 'g'), 'href="index.html#$1"');
if (/href="#(?!top)/.test(chrome) || /data-placeholder="listing/.test(chrome)) throw new Error('an in-page link was left in the chrome');

let ask = cut('<div class="ask-veil" data-ask-close hidden></div>', '</aside>');
ask = ask.replace(/<!--[\s\S]*?-->\n?/g, '');
const askScript = 'inquire.js?v=2';   // v2 (10 Dec 2026) announces its opener, so a page can prefill the form

// the footer: the homepage's markup and classes (.foot, .foot__nav a); the Brands column in the hero's order
const foot = `<footer class="foot" id="foot">
  <div class="foot__top">
    <a class="foot__brand" href="index.html" aria-label="ZT Automotive Collection, home"><img class="foot__wordmark" src="assets/zt-collection-wordmark.svg" alt="" width="1791" height="341" loading="lazy"><span class="sr-only">ZT Automotive Collection</span></a>
    <nav class="foot__nav" aria-label="Footer">
      <div><h2>Brands</h2><a href="inventory.html?brand=mclaren">McLaren</a><a href="inventory.html?brand=rolls-royce">Rolls-Royce</a><a href="inventory.html?brand=ferrari">Ferrari</a><a href="inventory.html?brand=koenigsegg">Koenigsegg</a><a href="inventory.html?brand=czinger">Czinger</a></div>
      <div><h2>The Collection</h2><a href="index.html#house">The house</a><a href="inventory.html">Inventory</a><a href="index.html#service">Service</a><a href="index.html#trade">Buy, sell, trade</a><a href="index.html#showrooms">Showrooms</a><a href="index.html#journal">News and Events</a></div>
      <div><h2>ZT Automotive</h2><a href="index.html#network">Group dealerships</a><a href="https://www.ztautogroup.com/" rel="noopener">ztautogroup.com</a><a href="https://www.ztautogroup.com/careers/" rel="noopener">Careers</a><a href="https://www.ztautogroup.com/zt-automotive-foundation/" rel="noopener">Foundation</a><a href="https://investor.ztcorporate.com/" rel="noopener">Investors</a></div>
      <div><h2>Follow</h2><a href="https://www.instagram.com/ztautogroup/" rel="noopener">Instagram</a><a href="https://www.facebook.com/ZTAutomotive/" rel="noopener">Facebook</a><a href="https://www.linkedin.com/company/ztautomotive/" rel="noopener">LinkedIn</a><a href="index.html#enquire" data-open="inquire" aria-haspopup="dialog">Inquire</a></div>
    </nav>
  </div>
  <div class="foot__base">
    <p>© 2026 ZT Automotive</p>
    <p><a href="https://www.ztautogroup.com/privacy-policy/" rel="noopener">Privacy policy</a></p>
    <p class="foot__credits">Powered by All Auto Network</p>
  </div>
</footer>`;

// the data and the card, exactly as the pages read them
const ctx = { console };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['inventory-data.js', 'cards.js']) vm.runInContext(fs.readFileSync(path.join(V7, f), 'utf8'), ctx);
const D = ctx.ZT_INVENTORY, C = ctx.ZTCards;
const cars = D.cars.filter(c => !c.test).sort(C.SORTS['price-desc']);   // the TEST car never enters the default list
const cards = '\n        ' + cars.map((c, i) => C.card(c, i, { compare: true })).join('\n        ') + '\n    ';

for (const page of ['inventory', 'vehicle', 'vehicle-concept']) {
  const srcFile = path.join(here, page + '.src.html');
  if (!fs.existsSync(srcFile)) continue;
  let out = fs.readFileSync(srcFile, 'utf8')
    .replace('<!--CSS-->', css)
    .replace('<!--CHROME-->', chrome)
    .replace('<!--FOOT-->', foot)
    .replace('<!--ASK-->', `${ask}\n<script defer src="${askScript}"></script>`)
    .replace('<!--CARDS-->', cards);
  if (/<!--[A-Z]+-->/.test(out)) throw new Error('a placeholder was left in ' + page);
  fs.writeFileSync(path.join(V7, page + '.html'), out);
  console.log('wrote', page + '.html', out.length, 'bytes');
}
