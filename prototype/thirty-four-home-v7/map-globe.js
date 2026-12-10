/* ZT homepage v7 · the showroom map, "Where to Find Us": the night earth, two cities, their dealerships. home.js imports it when its block comes near; styles in map.css.
   History: Alex, 9 Dec 2026, a globe ("SDELAJ ESHE VARIACIJU TAKUJU"), at night and closer ("mozhet glovus prizoomin sdeatj? i davaj v noch vse posadim"), in a compact split ("davaj poprobujem").
   10 Dec 2026: this split became the only map (the flat map, the panel over the globe and the card trials are gone; they are in git history before this date).
   The layout: one header row (heading, the cities as words); the night earth under the whole section at the left, the chosen city's dealerships at the right.
   Role: MAIN of its block. Drawn by one fragment shader on a plain WebGL canvas: the sphere is solved per pixel, so the rim is smooth at any size and no 3D library is loaded.
   Budget: four pictures, about 1.6 MB, fetched when the block comes near; one draw per frame while turning, none otherwise; pixel ratio capped at 2 (1.5 on phones).
   Every word is read from the list in the page (.atlas__side), which is also the page without the map. No dragging, no scroll camera, no pins or counts.
   Reduced motion: cuts, no arc. No WebGL: a still of the same earth (assets/map/globe/still.webp).
   The entrance (Alex, 10 Dec 2026: "snachala globus pojavljaetsja s kakim-to polu-oborotom motion, a potom podletaet pravaja panelj s tekstami"): once per page load the earth
   comes up out of the dark turning about 44 degrees of longitude into its rest on Charlotte, and the places fly in from the right as it settles. See "the entrance" below. */

const BASE = 'assets/map/globe/', V = '?v=39', D = Math.PI / 180;
/* Charlotte's centre as projected in tools/map (bake-v7.py), the Minneapolis showroom from OpenStreetMap (geo-v7.py). */
const PLACES = { NC: { ll: [35.227, -80.843] }, MN: { ll: [44.9727, -93.3966] } };
const MARK = { mclaren: ['mclaren', 'McLaren'], rr: ['rr', 'Rolls-Royce'], koenigsegg: ['koenigsegg', 'Koenigsegg'], czinger: ['czinger', 'Czinger'], ferrari: ['ferrari', 'Ferrari'] };
const SUN = [-.6, .72, .34], LOOK = [.05, .60, .62];   // the light: from beyond the horizon at the left; land in shade, land in light, the other cities

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
/* The earth is drawn, not photographed: modelled relief, coast, contours and state lines (assets/map/globe/bake-night.py), the other cities held down, a low light over the horizon.
   side: at the right the earth dissolves under the dealerships; low: the foot of the addresses, below which the earth comes back up and runs on under the dealerships' misted tiles (10 Dec 2026). */
const FRAG = `precision highp float;
uniform vec2 c, fade, side, lum; uniform vec4 w0, w1; uniform float head, low, R, H, pick; uniform mat3 M; uniform vec3 p0, p1, sun, look;
uniform sampler2D far, near, lights, states;
float hash(vec2 v){ return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }
float soft(float t){ t = clamp(t, 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }
float quiet(vec4 w, vec2 p){ vec2 d = max(abs(p - w.xy) - vec2(w.z, w.w * .5), 0.); return w.w > 0. ? 1. - smoothstep(0., w.w, length(d)) : 0.; }
float halo(vec3 e, vec3 p, float a){ vec3 d = e - p; return exp(-dot(d, d) / (a * a)); }
void main(){
  float y = H - gl_FragCoord.y; vec2 px = vec2(gl_FragCoord.x, y) - c; vec2 q = vec2(px.x, -px.y) / R; float r = length(q);
  float aa = 1.2 / R, disc = 1. - smoothstep(1. - aa, 1. + aa, r);
  float lit = smoothstep(-.75, .85, dot(normalize(vec2(q.x, q.y - .72)), normalize(sun.xy)));                  // along the horizon the air is brighter on the side of the light
  float h = max(r - 1., 0.); float air = (.46 * exp(-h * 420.) + .15 * exp(-h * 70.)) * mix(.22, 1., lit) * (1. - smoothstep(.05, .09, h));
  vec4 o = vec4(vec3(.76, .83, .90) * air, air);
  if (r < 1. + aa) {
    vec2 s = q * min(1., .9995 / max(r, 1e-4)); vec3 n = vec3(s, sqrt(max(0., 1. - dot(s, s)))); vec3 e = M * n;
    vec2 ll = vec2(atan(e.x, e.z), asin(clamp(e.y, -1., 1.))) * 57.29578;
    vec2 a = vec2((ll.x + 170.) / 150., (85. - ll.y) / 105.), b = min(a, 1. - a);
    float g = mix(.03, texture2D(far, clamp(a, 0., 1.)).r, smoothstep(0., .06, min(b.x, b.y)));
    vec2 d = vec2((ll.x + 112.) / 48., (54. - ll.y) / 32.); b = min(d, 1. - d); float k = smoothstep(0., .05, min(b.x, b.y));
    vec2 st = vec2(0.); float l = 0.;
    if (k > 0.) { g = mix(g, texture2D(near, d).r, k); l = texture2D(lights, d).r * k; st = texture2D(states, d).rg; }
    l = 1.7 * pow(l, 2.1) * (1. - max(quiet(w0, vec2(gl_FragCoord.x, y)), quiet(w1, vec2(gl_FragCoord.x, y)))) * lum.y;   /* lum.y: the lights come on as the entrance settles; they sink under a place's word; the land stays, so there is no plate */
    float day = smoothstep(-.35, .95, dot(n, sun)), rim = 1. - n.z;
    g = .32 * pow(max(g, 0.) / .32, 1.55); float tone = g * mix(look.x, look.y, day); tone += (st.r * mix(1., .25, pick) + st.g * mix(.25, 1., pick)) * .032; tone = 1.22 * tone / (1. + 1.7 * tone);
    vec3 col = tone * mix(vec3(.80, .95, 1.14), vec3(.97, 1., 1.02), clamp(tone * 3.2, 0., 1.));
    float c0 = halo(e, p0, .017) * mix(1., .4, pick), c1 = halo(e, p1, .017) * mix(.4, 1., pick);
    l *= look.z + (1.5 - look.z) * max(c0, c1);
    col = max(col, vec3(.040, .044, .048));   // deep water is the page's ink, never a hole in it
    col += vec3(1., .86, .66) * l * (1. - .55 * rim);
    col = mix(col, vec3(.25, .29, .33), pow(rim, 4.5) * .75 * mix(.35, 1., lit));
    o = vec4(col, 1.) * disc + o * (1. - disc);
  }
  o *= lum.x;   // the entrance: the earth and its air come up out of the ground (1 at rest)
  float g = soft((y / H - .40) / .58); vec3 ground = mix(vec3(11., 12., 13.), vec3(19., 21., 23.), g) / 255.;
  float f = 1. - soft((y - fade.x) / (fade.y - fade.x)); float sx = gl_FragCoord.x - side.x, sw = side.y - side.x, under = 1. - soft((y - low) / (.22 * H));
  f *= 1. - soft(sx / sw) * under;
  if (head > 0.) f *= soft(y / head);
  float calm = smoothstep(-sw * .06, sw * .30, sx) * under;
  float top = dot(o.rgb, vec3(.3, .59, .11)); o.rgb = mix(o.rgb, vec3(.95, 1., 1.04) * min(top, .12), calm);
  vec3 rgb = o.rgb * f + ground * (1. - o.a * f);
  rgb += (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 37.7) - 1.) / 255. * smoothstep(2., 26., y) * smoothstep(2., 26., H - y);
  gl_FragColor = vec4(rgb, 1.);
}`;

const face = ([lat, lon], roll = 0) => { const a = lat * D, b = lon * D, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b), cr = Math.cos(roll * D), sr = Math.sin(roll * D);
  const e = [cb, 0, -sb], n = [-sa * sb, ca, -sa * cb];                                                       // earth axes: x to 90 E, y to the pole, z to 0 E
  return { right: e.map((v, i) => v * cr + n[i] * sr), up: n.map((v, i) => v * cr - e[i] * sr), out: [ca * sb, sa, ca * cb] }; };   // roll > 0 turns the earth clockwise
const vec = ([lat, lon]) => [Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function context(canvas, frag, names) {
  let gl = null; try { const o = { alpha: true, premultipliedAlpha: true, antialias: false }; gl = canvas.getContext('webgl2', o) || canvas.getContext('webgl', o); } catch (e) { /* the still */ }
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const u = {}; names.forEach(k => { u[k] = gl.getUniformLocation(prog, k); });
  const mip = 'WebGL2RenderingContext' in window && gl instanceof WebGL2RenderingContext;   // WebGL 1 has no mipmaps for sizes that are not powers of two
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const tex = (img, unit, name) => { const max = gl.getParameter(gl.MAX_TEXTURE_SIZE); let src = img;
    if (img.naturalWidth > max) { src = document.createElement('canvas'); src.width = max; src.height = Math.round(img.naturalHeight * max / img.naturalWidth); src.getContext('2d').drawImage(img, 0, 0, src.width, src.height); }
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    if (aniso) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    gl.uniform1i(u[name], unit); };
  return { gl, u, tex };
}
const picture = src => { const i = new Image(); i.decoding = 'async'; i.src = src; return i.decode().then(() => i); };

export async function mountAtlas(root, { gsap, ScrollTrigger, motion }) {
  const host = root.closest('.group');

  /* ---------- the words, from the list in the page: grouped by street address; each dealership's row carries its brand's mark (Alex, 9 Dec 2026: "foto uberi, dobav logos dealer"), decorative beside the written name ---------- */
  const items = [...root.querySelectorAll('.atlas__side [data-li]')].filter(li => PLACES[li.dataset.li]);
  const keys = items.map(li => li.dataset.li); if (!keys.length) throw new Error('globe: no list');
  const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';
  const esc = t => t.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  const link = (a, label, arrow) => a ? `<a href="${esc(a.getAttribute('href'))}"${a.rel ? ` rel="${esc(a.rel)}"` : ''}${label ? ` aria-label="${esc(label)}"` : ''}>${esc(txt(a))}${arrow ? ARROW : ''}</a>` : '';
  const city = li => li.dataset.city, state = li => txt(li.querySelector('.atlas__state span'));
  /* WHERE, then WHO (Alex, 10 Dec 2026: "adress i gorod state bili kak bi odna sekcija, a to chto snizu ... otdeljalosj ili svetom ili ierarhijej ... NE POLOSKAMI").
     WHERE: the city large, its addresses tight under it as directions links, one column each. WHO: the dealerships, each in its address's column, so the columns carry
     the grouping and no rule is needed. Each dealership: its brand's mark (decorative beside the written name; Alex, 9 Dec 2026: "foto uberi, dobav logos dealer"), name, phone. */
  const sites = li => [...li.querySelectorAll('.atlas__group')].map(g => ({ addr: txt(g.querySelector('.atlas__addr span')), dir: g.querySelector('.atlas__addr a'), rows: [...g.querySelectorAll('li')] }));
  const unit = x => { const [site, tel] = x.querySelectorAll('a'), m = MARK[x.dataset.mark];
    return `<li class="split__unit"><span class="split__slot">${m ? `<span class="split__logo mark mark--${m[0]}" aria-hidden="true"></span>` : ''}</span>${link(site, '', true)}${link(tel, tel ? `${txt(site)}, call ${txt(tel)}` : '')}</li>`; };
  const place = (li, k) => { const all = sites(li);
    return `<div class="split__where"><h4>${esc(city(li))}, ${esc(k)}</h4><ul class="split__addrs" role="list">${all.map(a => `<li><a href="${esc(a.dir.getAttribute('href'))}" rel="${esc(a.dir.rel)}" aria-label="${esc(a.addr)}, directions"><span>${esc(a.addr)}</span>${ARROW}</a></li>`).join('')}</ul></div>
      <div class="split__who">${all.map(a => `<ul class="split__col" role="list" aria-label="At ${esc(a.addr)}">${a.rows.map(unit).join('')}</ul>`).join('')}</div>`; };
  const each = f => items.map((li, i) => f(li, li.dataset.li, i)).join('');
  const title = root.querySelector('.atlas__title'), box = document.createElement('div'); box.className = 'globe';
  box.innerHTML = `<h3 class="globe__title">${esc(txt(title))}</h3>
    <div class="split__cities" role="group" aria-label="Choose a city">${each((li, k) => `<button class="split__city" type="button" data-k="${k}" aria-pressed="false" aria-label="${esc(city(li))}, ${esc(k)}"><span class="roll"><span>${esc(city(li))}</span></span><span class="split__code">${esc(k)}</span></button>`)}</div>
    <div class="split__details"><div class="globe__swap">${each((li, k) => `<div data-k="${k}">${place(li, k)}</div>`)}</div><p class="globe__sr" aria-live="polite"></p></div>
    <div class="globe__stage"><canvas aria-hidden="true"></canvas>${each((li, k) => `<button class="globe__dot" type="button" data-k="${k}" aria-pressed="false" aria-label="${esc(city(li))}, ${esc(state(li))}"><i></i><b>${esc(city(li))}</b></button>`)}</div>`;
  if (title) { box.querySelector('.globe__title').id = title.id; title.removeAttribute('id'); }
  host.append(box); host.classList.add('has-globe');

  const stage = box.querySelector('.globe__stage'), panel = box.querySelector('.split__details'), live = box.querySelector('[aria-live]');
  const dots = [...stage.querySelectorAll('.globe__dot')], picks = [...box.querySelectorAll('button[data-k]')], swaps = [...panel.querySelectorAll('.globe__swap > [data-k]')];
  const canvas = stage.querySelector('canvas');
  /* On a switch a thin warm arc over the earth joins the two cities, and a light travels along it to the chosen one (Alex, 9 Dec 2026: "mozhet soeedinitj dugoj ih kakojto interwnoj glowy?").
     The light draws the line behind it, the line holds a moment and goes out ("duhga dolzhna ischeatj potom"), so at rest nothing crosses the cities' names. Reduced motion or no WebGL: no arc. */
  const arcEl = keys.length === 2 ? document.createElement('canvas') : null, pen = arcEl && arcEl.getContext('2d');
  if (arcEl) { arcEl.setAttribute('aria-hidden', 'true'); canvas.after(arcEl); }
  const ARC = { n: 72, lift: .068, t0: -1e9, dur: 1.8 };   // seconds; gone at 2.4 times dur
  let current = keys.includes('NC') ? 'NC' : keys[0];
  const cam = { la: 0, lo: 0, sx: 0, sy: 0, zoom: 0, rim: 0, roll: 0, pick: 0 };   // the point of the earth in focus, where it stands on the screen, the radius (its logarithm), the top of the horizon, the roll, and which city is lit
  let run = null;
  const lead = { la: 0, lo: 0, zoom: 0, roll: 0 }, lum = { land: 1, lights: 1 };   // the entrance: the turn still to come, and how far the earth and its lights are up (see "the entrance")
  let intro = null, shown = false, hid = [], tl = null, tlG = null, mm = null, left = 0;   // intro: 'armed' (waiting for the section), 'playing', or null (at rest)
  let W = 0, H = 0, panelTop = 0, gl = null, seen = true, dirty = true, still = null;
  const foot = { NC: 0, MN: 0 };   // where each city's words end, in the stage's pixels (desktop only, where the words lie over the earth)

  /* ---------- the crop: the radius and the centre in CSS pixels, and each place's rest: where it stands, how close (times R), the top of the horizon and the roll of the earth.
     One camera language at every width: close enough that the eastern half of the country fills the field, the horizon bending across the top from the left, both cities and their words in the frame at both rests.
     Desktop: the earth runs under the whole section and the words stand over its right half. Minneapolis has one dealership, so it is held closer and lower, and its earth comes up under the empty foot of the column (foot, low).
     Tablet and phone: the earth has its own band under the words; each format has its own crop, not a scaled one. ---------- */
  const frame = () => { const t = panelTop, h = H - t;
    if (still) return innerWidth > 1024 ? { R: W * .84, x: W * .22, rim: t } : { R: W * (innerWidth > 640 ? 1.0 : 1.5), x: W * .46, rim: H * .13 };
    return innerWidth > 1024 ? { R: W * .84, x: W * .08, rim: t, NC: [W * .395, t + h * .56, 2.1, t - 14, 4], MN: [W * .20, t + h * .30, 2.6, t - 14, 0] }
      : innerWidth > 640 ? { R: W * .9, x: W * .06, rim: H * .10, NC: [W * .60, H * .68, 2.0, H * .10, 6], MN: [W * .32, H * .40, 2.4, H * .10, 0] }
      : { R: W * 1.3, x: W * .04, rim: H * .14, NC: [W * .60, H * .64, 2.15, H * .14, 22], MN: [W * .26, H * .38, 2.1, H * .14, 22] }; };
  // where the camera rests on a place; the still has one pose for every format
  function rest(k) {
    const f = frame(), [la, lo] = PLACES[k].ll, [sx, sy, z = 1, rim = f.rim, roll = 0] = still ? [f.x + .01 * f.R, f.rim + .26 * f.R] : f[k];
    const R = f.R * z; return { la, lo, sx, sy, zoom: Math.log(R), rim, roll, pick: k === 'MN' ? 1 : 0 };
  }
  // the facing point that puts the point in focus at its spot on the screen
  // the entrance's lead is added on top of the camera: the part of the turn still to come (0 at rest), so the switch and the resize keep their own camera
  function pose() {
    const la = cam.la + lead.la, lo = cam.lo + lead.lo, roll = cam.roll + lead.roll;
    const R = Math.exp(cam.zoom + lead.zoom), x = frame().x, y = cam.rim + R, ux = (cam.sx - x) / R, uy = (y - cam.sy) / R, cr = Math.cos(roll * D), sr = Math.sin(roll * D), dx = ux * cr - uy * sr, dy = ux * sr + uy * cr;
    const dl = Math.asin(dx / Math.cos(la * D)), A = Math.sin(la * D), B = Math.cos(la * D) * Math.cos(dl);
    return { R, x, y, lat: (Math.atan2(A, B) - Math.asin(Math.min(1, dy / Math.hypot(A, B)))) / D, lon: lo - dl / D, roll };
  }
  // a marker whose word would meet the edge or the text goes out; the city is still named in the header. Below the foot of the chosen city's words the right half is open earth.
  const low = () => innerWidth > 1024 ? foot.NC + (foot.MN - foot.NC) * cam.pick : 1e5;
  function fits(d, x, y) { const end = x + 18 + (d.wide || 0), half = innerWidth > 1024 && y < low() + 12; return x > 24 && y > 24 && y < H - 24 && end < (half ? W * .50 + 12 : W - 8); }

  function drawArc(f, A) {
    if (!pen || !W) return;
    const k = Math.min(devicePixelRatio || 1, 2), cw = Math.round(W * k), ch = Math.round(H * k); if (arcEl.width !== cw || arcEl.height !== ch) { arcEl.width = cw; arcEl.height = ch; }
    pen.setTransform(k, 0, 0, k, 0, 0); pen.clearRect(0, 0, W, H); if (!gl || still || !moving() || (performance.now() / 1000 - ARC.t0) / ARC.dur > 2.4) return;
    // from the other city to the chosen one, along the great circle, lifted off the ground
    const other = keys.find(n => n !== current), a = vec(PLACES[other].ll), b = vec(PLACES[current].ll), w = Math.acos(dot(a, b)), P = [];
    for (let i = 0; i <= ARC.n; i++) { const t = i / ARC.n, p = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w), up = 1 + ARC.lift * Math.sin(Math.PI * t), v = a.map((n, j) => (n * p + b[j] * q) * up); P.push([f.x + dot(v, A.right) * f.R, f.y - dot(v, A.up) * f.R]); }
    const u = (performance.now() / 1000 - ARC.t0) / ARC.dur, out = 1 - Math.min(1, Math.max(0, (u - 1.5) / .9)), head = u >= 0 && u <= 1.25 ? u * u * (3 - 2 * Math.min(u, 1)) : -1;   // the light's place; past the end it burns out
    const glow = t => { if (head < 0) return 0; const d = Math.min(head, 1) - t, tail = d < 0 ? Math.exp(-d * d / .0004) : Math.exp(-d / .16); return tail * (u > 1 ? Math.max(0, 1 - (u - 1) / .25) : 1); };
    const seg = (i, width, alpha) => { pen.lineWidth = width; pen.strokeStyle = `rgba(255, 226, 178, ${alpha.toFixed(3)})`; pen.beginPath(); pen.moveTo(...P[i]); pen.lineTo(...P[i + 1]); pen.stroke(); };
    pen.globalCompositeOperation = 'lighter'; pen.lineCap = 'butt';
    for (let i = 0; i < ARC.n; i++) { const t = (i + .5) / ARC.n; if (head >= 0 && t > head) break; const ends = out * Math.min(1, Math.min(t, 1 - t) / .06), g = glow(t) * ends, base = (.30 + .34 * t) * ends;   // brighter towards the chosen city
      seg(i, 9, (.028 + .07 * g) * ends); seg(i, 4, (.055 + .16 * g) * ends); seg(i, 1.1, base); if (g > .02) seg(i, 1.6, .9 * g); }
    if (head >= 0) { const at = Math.min(head, 1) * ARC.n, i = Math.min(ARC.n - 1, Math.floor(at)), m = at - i, x = P[i][0] + (P[i + 1][0] - P[i][0]) * m, y = P[i][1] + (P[i + 1][1] - P[i][1]) * m, s = (u > 1 ? Math.max(0, 1 - (u - 1) / .25) : 1) * Math.min(1, head / .06), r = 16, grad = pen.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, `rgba(255, 246, 228, ${.95 * s})`); grad.addColorStop(.12, `rgba(255, 236, 204, ${.6 * s})`); grad.addColorStop(.4, `rgba(255, 214, 160, ${.14 * s})`); grad.addColorStop(1, 'rgba(255, 214, 160, 0)');
      pen.fillStyle = grad; pen.fillRect(x - r, y - r, r * 2, r * 2); }
    pen.globalCompositeOperation = 'source-over';
  }
  if (arcEl) { let lit = false; gsap.ticker.add(() => { const on = (performance.now() / 1000 - ARC.t0) / ARC.dur < 2.4; if (run || !seen || !(on || lit)) return; lit = on; const f = pose(); drawArc(f, face([f.lat, f.lon], f.roll)); }); }

  function draw() {
    if (!W) return; if (!seen) { dirty = true; return; } dirty = false;
    const f = pose(), R = f.R, A = face([f.lat, f.lon], f.roll), wide = innerWidth > 1024;
    dots.forEach(d => { const v = vec(PLACES[d.dataset.k].ll); const x = f.x + dot(v, A.right) * R, y = f.y - dot(v, A.up) * R; d.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; d.at = [x, y]; d.classList.toggle('is-off', !fits(d, x, y)); });
    if (still) Object.assign(still.style, { width: R * 1.3 + 'px', left: f.x - R * .65 + 'px', top: f.y - R * 1.02 + 'px' }), still.style.setProperty('--cut', H - f.y + R * 1.02 + 'px');
    drawArc(f, A); if (!gl) return;
    const g = gl.gl, k = canvas.width / W;
    g.viewport(0, 0, canvas.width, canvas.height);
    g.uniform2f(gl.u.c, f.x * k, f.y * k); g.uniform1f(gl.u.R, R * k); g.uniform1f(gl.u.H, canvas.height);
    dots.forEach((d, i) => { const on = !d.classList.contains('is-off'); g.uniform4f(gl.u['w' + i], (d.at[0] + 21 + d.wide / 2) * k, d.at[1] * k, (d.wide / 2) * k, on ? 20 * k : 0); });
    g.uniform1f(gl.u.head, (wide ? panelTop + (H - panelTop) * .16 : H * .30) * k);
    g.uniform2f(gl.u.fade, (wide ? H * .70 : H * .72) * k, (H - 6) * k);
    g.uniform2f(gl.u.side, (wide ? W * .40 : 1e5) * k, (wide ? W * .88 : 2e5) * k); g.uniform1f(gl.u.low, low() * k);
    g.uniform1f(gl.u.pick, cam.pick); g.uniform2f(gl.u.lum, lum.land, lum.lights); g.uniform3f(gl.u.sun, ...SUN); g.uniform3f(gl.u.look, ...LOOK); g.uniform3f(gl.u.p0, ...vec(PLACES.NC.ll)); g.uniform3f(gl.u.p1, ...vec(PLACES.MN.ll));
    g.uniformMatrix3fv(gl.u.M, false, [...A.right, ...A.up, ...A.out]);
    g.drawArrays(g.TRIANGLES, 0, 3);
  }
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; panelTop = panel.offsetTop; dots.forEach(d => { d.wide = d.querySelector('b').offsetWidth; }); if (run) run.kill(), run = null; Object.assign(cam, rest(still ? 'NC' : current));
    const top = stage.getBoundingClientRect().top; swaps.forEach(s => { const last = s.querySelector('.split__where') || s.lastElementChild; foot[s.dataset.k] = last ? last.getBoundingClientRect().bottom - top + 24 : 0; });   // the earth comes back up from the foot of the addresses, so its lights run on under the misted tiles
    const k = Math.min(devicePixelRatio || 1, innerWidth <= 640 ? 1.5 : 2), cw = Math.round(w * k), ch = Math.round(h * k);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    draw();
  }

  /* ---------- choosing a place ---------- */
  const moving = () => motion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mark(k) {
    picks.forEach(d => d.setAttribute('aria-pressed', d.dataset.k === k));
    swaps.forEach(el => el.classList.toggle('is-on', el.dataset.k === k));
  }
  function go(k) {
    if (k === current) return; settle('go'); current = k; mark(k);   // a city chosen during the entrance ends it where the earth stands, and the switch's move starts from there
    live.textContent = `${city(items[keys.indexOf(k)])}, ${state(items[keys.indexOf(k)])}`;
    if (run) run.kill(), run = null;
    if (!moving() || still) { if (!still) Object.assign(cam, rest(k)); draw(); return; }
    // one move: a little back, a turn, then in on the city. It starts from wherever the camera is, so a click on the way only changes its mind.
    const a = { ...cam }, b = rest(k), t = { v: 0 }, soft = v => v * v * (3 - 2 * v), mix = (p, q, v) => p + (q - p) * v;
    const turn = v => soft(Math.min(1, v / .82)), APEX = .34, mid = turn(APEX), back = Math.min(0, Math.log(frame().R * 1.02) - mix(a.zoom, b.zoom, mid)), lift = frame().rim - mix(a.rim, b.rim, mid);
    ARC.t0 = performance.now() / 1000;
    run = gsap.to(t, { v: 1, duration: 1.8, ease: 'none', onUpdate: () => { const v = t.v, e = turn(v);
      ['la', 'lo', 'sx', 'sy', 'roll', 'pick'].forEach(n => { cam[n] = mix(a[n], b[n], e); });
      const out = v < APEX ? soft(v / APEX) : 1 - soft(((v - APEX) / (1 - APEX)) ** .8); cam.zoom = mix(a.zoom, b.zoom, e) + back * out; cam.rim = mix(a.rim, b.rim, e) + lift * out; draw(); },
      onComplete: () => { run = null; } });
  }
  const step = n => go(keys[(keys.indexOf(current) + n + keys.length) % keys.length]);
  picks.forEach(d => d.addEventListener('click', () => go(d.dataset.k)));
  /* A key chosen with the pointer never wears the keyboard ring. Chrome turns :focus-visible on for the focused button at the next key press of any kind,
     a lone Shift included (the Win+Shift+S screenshot), and that drew the ink ring inside the chosen ivory key: the "double frame" (Alex, 10 Dec 2026).
     The mark stays until the keyboard really moves or acts (Tab, the arrows, Enter, Space), so keyboard users keep their ring. */
  box.addEventListener('pointerdown', e => { const b = e.target.closest('.split__city, .globe__dot'); if (b) b.classList.add('is-pointed'); });
  box.addEventListener('focusout', e => { if (e.target.classList) e.target.classList.remove('is-pointed'); });
  box.addEventListener('keydown', e => { if (['Tab', 'ArrowLeft', 'ArrowRight', 'Enter', ' '].includes(e.key)) picks.forEach(p => p.classList.remove('is-pointed')); }, true);
  box.addEventListener('keydown', e => { if (!e.target.closest('.globe__dot, .split__city') || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); if (document.activeElement.dataset.k) { const on = e.target.closest('.split__city') ? '.split__city' : '.globe__dot'; box.querySelector(`${on}[data-k="${current}"]`).focus(); } } });
  mark(current);

  /* ---------- the earth itself; if it cannot be drawn, its still ---------- */
  function useStill() {
    if (still) return; gl = null; if (run) run.kill(), run = null; still = new Image(); if (W) Object.assign(cam, rest('NC'));
    Object.assign(lead, { la: 0, lo: 0, zoom: 0, roll: 0 });   // the still does not turn; in the entrance it fades in, then the places follow
    still.className = 'globe__still'; still.alt = ''; still.src = BASE + 'still.webp' + V; stage.prepend(still); box.classList.add('is-still');
    if (intro === 'armed') gsap.set(still, { opacity: 0 }); else if (intro) settle();
    draw();
  }
  new ResizeObserver(size).observe(stage); size();
  new IntersectionObserver(es => { seen = es.some(e => e.isIntersecting); if (seen && dirty) draw(); }, { rootMargin: '200px 0px' }).observe(stage);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); useStill(); });
  (async () => {
    try {
      const c = context(canvas, FRAG, ['c', 'fade', 'side', 'lum', 'low', 'w0', 'w1', 'head', 'R', 'H', 'pick', 'M', 'p0', 'p1', 'sun', 'look', 'far', 'near', 'lights', 'states']);
      if (!c) return useStill();
      const set = { far: 'ground-far', near: 'ground-near', lights: 'lights', states: 'states' }, names = Object.keys(set);
      const pics = await Promise.all(names.map(n => picture(BASE + set[n] + '.webp' + V)));
      names.forEach((n, i) => c.tex(pics[i], i, n)); gl = c; seen = true; size(); box.classList.add('is-drawn');
    } catch (e) { useStill(); }
  })();

  /* ---------- the entrance (Alex, 10 Dec 2026: first the earth with a part-turn, then the panel flies in) ----------
     Once per page load, with motion. The earth comes up out of the ground already turning: 44 degrees of longitude in its own direction (west to east), from a little south,
     a little rolled and a little further away (radius x .78), and it eases into its rest on Charlotte, so it reads as the earth turning under you. Its lights come on as it slows,
     the markers appear as it settles. At 72% of the turn the places fly in from the right, 36px, in reading order (the switch, the city, the addresses, the tiles), 65ms apart.
     Each tile fades by its own opacity, never a wrapper's: an ancestor below full opacity is a backdrop root and the misted glass would go flat grey.
     Timed, not scrubbed: the places are content and may not wait on where the scroll stops, and earth then places must keep their order at any scroll speed (a flick would whip a scrub).
     It starts when the section's top passes 80% of the window and never plays again. A city chosen, focus inside, a jump to #network: it ends at once.
     Tablet and phone (the earth is a band under the words): the words rise 14px in their reading order as the section comes in; the earth turns 16 degrees on its own as its band comes in.
     Reduced motion, no GSAP, a section already on screen when the map arrives: nothing is hidden and nothing turns. No WebGL: the still fades in, the places follow at .35s. */
  const IN = {
    wide: { at: 'top 80%', turn: 1.8, lo: 44, la: -6, roll: -5, far: .78, panel: .72, marks: .8, x: 36, y: 0, rise: 1.0, fade: .8, step: .065 },
    narrow: { at: 'top 85%', earthAt: 'top 92%', turn: 1.4, lo: 16, la: -2, roll: -2, far: .92, marks: .75, x: 0, y: 14, rise: .9, fade: .7, step: .06 }
  };
  const TURN = gsap.parseEase('power2.out'), FADE = 'power2.out', LAND = 'expo.out', ZERO = { la: 0, lo: 0, zoom: 0, roll: 0 };
  const clamp01 = v => Math.min(1, Math.max(0, v)), smooth = v => v * v * (3 - 2 * v);
  function lift(s, v) {   // v: 0 at the start of the turn, 1 at rest
    const k = 1 - TURN(v); lead.la = s.la * k; lead.lo = s.lo * k; lead.roll = s.roll * k; lead.zoom = Math.log(s.far) * k;
    lum.land = 1 - (1 - clamp01(v / .4)) ** 2; lum.lights = smooth(clamp01((v - .25) / .6));   // the land is up while most of the turn is still to come; the lights come on as it slows
  }
  const order = els => els.map(el => [el, el.getBoundingClientRect()]).sort((a, b) => Math.round(a[1].top / 8) - Math.round(b[1].top / 8) || a[1].left - b[1].left).map(a => a[0]);
  function arm(wide) {
    const s = wide ? IN.wide : IN.narrow;
    if (shown || box.getBoundingClientRect().top < innerHeight * .8) return;   // already on screen (an anchor, a reload further down, coming back up): the settled section at once
    const on = swaps.find(el => el.dataset.k === current);
    hid = [box.querySelector('.split__cities'), ...order([...on.querySelectorAll('.split__where h4, .split__addrs > li, .split__unit')])];
    intro = 'armed'; left = wide ? 1 : 2; box.classList.add('is-turning', 'is-entering');
    gsap.set(hid, { opacity: 0, x: s.x, y: s.y });
    if (still) gsap.set(still, { opacity: 0 }); else { lift(s, 0); draw(); }
    ScrollTrigger.create({ trigger: box, start: s.at, once: true, onEnter: () => play(s, wide) });
    if (!wide) ScrollTrigger.create({ trigger: stage, start: s.earthAt, once: true, onEnter: () => playEarth(s) });
  }
  function earth(s) {   // the earth's part: the turn, or the still's fade; nothing if the pictures are still on their way (the canvas then fades in by itself, at rest)
    if (still) return gsap.to(still, { opacity: 1, duration: .9, ease: FADE });
    if (!gl) { Object.assign(lead, ZERO); lum.land = lum.lights = 1; return null; }
    const t = { v: 0 }; return gsap.to(t, { v: 1, duration: s.turn, ease: 'none', onUpdate: () => { lift(s, t.v); draw(); } });
  }
  const done = () => { if (--left <= 0) settle(); };
  function play(s, wide) {
    if (!intro) return;
    if (box.getBoundingClientRect().bottom < innerHeight * .4) return settle();   // passed by at speed: no entrance off screen
    intro = 'playing';
    tl = gsap.timeline({ onComplete: done });
    let at = 0;
    if (wide) { const e = earth(s); if (e) { tl.add(e, 0); at = still ? .35 : s.turn * s.panel; } tl.add(() => box.classList.remove('is-turning'), e && !still ? s.turn * s.marks : 0); }
    tl.to(hid, { opacity: 1, duration: s.fade, ease: FADE, stagger: s.step }, at).to(hid, { x: 0, y: 0, duration: s.rise, ease: LAND, stagger: s.step }, at);
  }
  function playEarth(s) {   // tablet and phone: the earth on its own clock, when its band comes in
    if (!intro) return; intro = 'playing';
    const e = earth(s); tlG = gsap.timeline({ onComplete: done }); if (e) tlG.add(e, 0);
    tlG.add(() => box.classList.remove('is-turning'), e && !still ? s.turn * s.marks : 0);
  }
  // the entrance gives way: 'go' keeps the earth where it stands for the switch's own move; otherwise what is left of the turn runs off in .6s (cut, if nothing was seen yet)
  function settle(how) {
    if (!intro) return; const was = intro; intro = null; shown = true;
    const at = { ...lead, ...lum };   // where the earth stands now: taken first, because the context's revert below rewinds the turn's tween (it was made inside the matchMedia branch)
    if (mm && how !== 'mm') { const m = mm; mm = null; m.revert(); }   // the triggers and the hidden state go; nothing of the entrance is left to replay
    [tl, tlG].forEach(t => t && t.kill()); tl = tlG = null;
    gsap.set(hid, { clearProps: 'opacity,transform' }); if (still) gsap.set(still, { clearProps: 'opacity' });
    box.classList.remove('is-turning', 'is-entering');
    if (how === 'go') { cam.la += at.la; cam.lo += at.lo; cam.zoom += at.zoom; cam.roll += at.roll; Object.assign(at, ZERO); }
    if (was === 'armed' || still) { Object.assign(lead, ZERO); lum.land = lum.lights = 1; draw(); return; }
    Object.assign(lead, { la: at.la, lo: at.lo, zoom: at.zoom, roll: at.roll }); lum.land = at.land; lum.lights = at.lights;
    gsap.to(at, { ...ZERO, land: 1, lights: 1, duration: .6, ease: LAND, onUpdate: () => { Object.assign(lead, { la: at.la, lo: at.lo, zoom: at.zoom, roll: at.roll }); lum.land = at.land; lum.lights = at.lights; if (!run) draw(); } });
  }
  if (motion && ScrollTrigger) {
    mm = gsap.matchMedia();   // the branch: desktop and the narrow layouts have their own choreography; reduced motion has none
    mm.add({ wide: '(min-width: 1025px)', narrow: '(max-width: 1024px)', calm: '(prefers-reduced-motion: reduce)' }, c => {
      if (!c.conditions.calm) arm(c.conditions.wide);
      return () => { if (intro === 'armed') { intro = null; Object.assign(lead, ZERO); lum.land = lum.lights = 1; box.classList.remove('is-turning', 'is-entering'); draw(); } else if (intro) settle('mm'); };   // a change of layout before it played arms again in the new one
    });
    box.addEventListener('focusin', e => { if (!e.target.classList.contains('is-pointed')) settle(); });   // keyboard: everything at once (a pointer on a city goes through go)
    document.addEventListener('click', e => { if (intro && e.target.closest && e.target.closest('a[href="#network"]')) settle(); }, true);   // the menu's Group, the footer: arrive at the settled section
  }
  return { go };
}
