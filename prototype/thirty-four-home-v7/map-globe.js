/* ZT homepage v7 · the showroom map, variant ?map=globe (Alex, 9 Dec 2026: "SDELAJ ESHE VARIACIJU TAKUJU"). home.js loads it in place of map.js; map.js is not touched.
   Second round the same day ("mozhet glovus prizoomin sdeatj? i davaj v noch vse posadim"): closer, and at night.
   A real globe (NASA imagery, assets/map/globe/README.md), two places, one dark panel, one photograph. Choosing a place turns the globe until that place stands where the other stood.
   Role: MAIN of its block. Drawn by one fragment shader on a plain WebGL canvas: the sphere is solved per pixel, so the rim is smooth at any size and no 3D library is loaded.
   Budget: two pictures, under 0.6 MB, fetched when the block comes near; one draw per frame while turning, none otherwise; pixel ratio capped at 2 (1.5 on phones).
   Every word in the panel is read from the list in the page. No dragging, no scroll camera, no pins, arcs or counts. Reduced motion: cuts. No WebGL: a still of the same globe. */

const BASE = 'assets/map/globe/', V = '?v=32', D = Math.PI / 180;
/* ll: Charlotte's centre as projected in tools/map (bake-v7.py), the Minneapolis showroom from OpenStreetMap (geo-v7.py). */
const PLACES = {
  NC: { ll: [35.227, -80.843], coord: '35.23° N   80.84° W', pic: 'charlotte.webp', pos: '70% 50%', alt: 'A red McLaren under the lit McLaren sign at McLaren Charlotte' },
  MN: { ll: [44.9727, -93.3966], coord: '44.97° N   93.40° W', pic: 'minneapolis.webp', pos: '8% 60%', alt: 'The Twin Cities Performance Ferrari showroom on Wayzata Boulevard, red Ferraris in front' },
};
const MARK = { mclaren: ['mclaren', 'McLaren'], rr: ['rr', 'Rolls-Royce'], koenigsegg: ['koenigsegg', 'Koenigsegg'], czinger: ['czinger', 'Czinger'], ferrari: ['ferrari', 'Ferrari'] };
const SUN = [-.6, .72, .34], LOOK = [.05, .60, .62];   // the split's light: from beyond the horizon at the left; land in shade, land in light, the other cities
const ORDER = ['mclaren', 'koenigsegg', 'rr', 'czinger', 'ferrari'];

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;
uniform vec2 c, fade; uniform float R, H; uniform mat3 M;
uniform sampler2D world, america;
vec2 toLL(vec3 n){ vec3 e = M * n; return vec2(atan(e.x, e.z), asin(clamp(e.y, -1., 1.))) * 180. / 3.14159265; }
float hash(vec2 v){ return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 day(sampler2D t, vec2 uv){ vec3 a = texture2D(t, uv).rgb; float l = dot(a, vec3(.3, .59, .11));
  vec3 soft = texture2D(t, uv, 4.).rgb; return mix(vec3(dot(soft, vec3(.3, .59, .11))) * vec3(.96, 1.01, 1.04), a, smoothstep(.085, .125, l)); }   /* the water is a few grey levels: read soft and neutral, or its compression blocks show */
void main(){
  float y = H - gl_FragCoord.y; vec2 px = vec2(gl_FragCoord.x, H - gl_FragCoord.y) - c; vec2 q = vec2(px.x, -px.y) / R; float r = length(q);
  float aa = 1.2 / R; float disc = 1. - smoothstep(1. - aa, 1. + aa, r);
  /* the air at night: a thin neutral line on the horizon, gone within a fiftieth of the radius; no blue, no glow */
  float h = max(r - 1., 0.); float air = (.34 * exp(-h * 260.) + .10 * exp(-h * 60.)) * (1. - smoothstep(.04, .07, h));
  vec4 outC = vec4(vec3(.80, .82, .82) * air, air);
  if (r < 1. + aa) {
    vec2 s = q * min(1., .9995 / max(r, 1e-4)); vec3 n = vec3(s, sqrt(max(0., 1. - dot(s, s))));
    vec2 ll = toLL(n);
    vec3 col = texture2D(world, vec2(fract((ll.x + 180.) / 360.), (90. - ll.y) / 180.)).rgb;
    vec2 d = vec2((ll.x + 128.) / 68., (58. - ll.y) / 50.); vec2 e = min(d, 1. - d);
    col = mix(col, day(america, clamp(d, 0., 1.)), smoothstep(0., .08, min(e.x, e.y)));
    col *= mix(.62, 1.10, smoothstep(.0, .75, n.z));
    float rim = pow(1. - n.z, 5.); col = mix(col, vec3(.36, .375, .38), rim * .55);
    outC = vec4(col, 1.) * disc + outC * (1. - disc);
  }
  /* the ground is drawn here too: --ink at the head, --ink-2 at the foot, the exact colours of the sections above and below; the globe dissolves into it over a long eased fade, and a one-level dither keeps the darks from banding */
  float g = clamp((y / H - .40) / .58, 0., 1.); g = g * g * g * (g * (g * 6. - 15.) + 10.);
  vec3 ground = mix(vec3(11., 12., 13.), vec3(19., 21., 23.), g) / 255.;
  float f = clamp((y - fade.x) / (fade.y - fade.x), 0., 1.); f = 1. - f * f * f * (f * (f * 6. - 15.) + 10.);
  vec3 outRGB = outC.rgb * f + ground * (1. - outC.a * f);
  float edge = smoothstep(2., 26., y) * smoothstep(2., 26., H - y);
  outRGB += (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 37.7) - 1.) / 255. * edge;
  gl_FragColor = vec4(outRGB, 1.);
}`;

/* ?map=night draws the earth rather than photographing it: modelled relief, coast, contours and state lines (assets/map/globe/bake-night.py), the other cities held down, a low light over the horizon */
const NIGHT = `precision highp float;
uniform vec2 c, fade, side; uniform vec4 w0, w1; uniform float head, R, H, pick; uniform mat3 M; uniform vec3 p0, p1, sun, look;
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
    l = 1.7 * pow(l, 2.1) * (1. - max(quiet(w0, vec2(gl_FragCoord.x, y)), quiet(w1, vec2(gl_FragCoord.x, y))));   /* lights sink under a place's word; the land stays, so there is no plate */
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
  float g = soft((y / H - .40) / .58); vec3 ground = mix(vec3(11., 12., 13.), vec3(19., 21., 23.), g) / 255.;
  float f = 1. - soft((y - fade.x) / (fade.y - fade.x)); float sx = gl_FragCoord.x - side.x, sw = side.y - side.x; f *= 1. - soft(sx / sw);
  if (head > 0.) f *= soft(y / head);
  float calm = smoothstep(-sw * .06, sw * .30, sx);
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
  const mip = 'WebGL2RenderingContext' in window && gl instanceof WebGL2RenderingContext;
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const tex = (img, unit, name, whole) => { const gl2max = gl.getParameter(gl.MAX_TEXTURE_SIZE); let src = img;
    if (img.naturalWidth > gl2max) { src = document.createElement('canvas'); src.width = gl2max; src.height = Math.round(img.naturalHeight * gl2max / img.naturalWidth); src.getContext('2d').drawImage(img, 0, 0, src.width, src.height); }
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, mip && !whole ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    if (mip && !whole) gl.generateMipmap(gl.TEXTURE_2D);   // not on the whole earth, whose seam at the date line would show; WebGL 1 has none for sizes that are not powers of two
    if (aniso) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    gl.uniform1i(u[name], unit); };
  return { gl, u, tex };
}
const picture = src => { const i = new Image(); i.decoding = 'async'; i.src = src; return i.decode().then(() => i); };

export async function mountAtlas(root, { gsap, motion }) {
  // ?map=night: the same globe, data and state in the compact split layout (map-night.css); ?map=globe is the panel over the globe
  const SPLIT = new URLSearchParams(location.search).get('map') === 'night';
  const host = root.closest('.group');
  await Promise.all(['map-globe.css', ...(SPLIT ? ['map-night.css'] : [])].map(f => new Promise((ok, no) => { const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = f + V; css.onload = ok; css.onerror = no; document.head.append(css); })));

  /* ---------- the panel, from the list in the page ---------- */
  const items = [...root.querySelectorAll('.atlas__side [data-li]')].filter(li => PLACES[li.dataset.li]);
  const keys = items.map(li => li.dataset.li); if (!keys.length) throw new Error('globe: no list');
  const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg>';
  const esc = t => t.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  const link = (a, label, arrow) => a ? `<a href="${esc(a.getAttribute('href'))}"${a.rel ? ` rel="${esc(a.rel)}"` : ''}${label ? ` aria-label="${esc(label)}"` : ''}>${esc(txt(a))}${arrow ? ARROW : ''}</a>` : '';
  const city = li => li.dataset.city, state = li => txt(li.querySelector('.atlas__state span'));
  const rooms = li => [...li.querySelectorAll('.atlas__group')].map(g => { const addr = txt(g.querySelector('.atlas__addr span'));
    return `<div class="globe__room"><p><span>${esc(addr)}</span>${link(g.querySelector('.atlas__addr a'), `Directions to ${addr}`, true)}</p><ul role="list">${[...g.querySelectorAll('li')].map(x => { const [site, tel] = x.querySelectorAll('a');
      return `<li>${link(site, '', true)}${link(tel, tel ? `${txt(site)}, call ${txt(tel)}` : '')}</li>`; }).join('')}</ul></div>`; }).join('');
  const marks = li => li.dataset.marks.split(' ').sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map(m => `<li class="mark mark--${MARK[m][0]}" role="img" aria-label="${MARK[m][1]}"></li>`).join('');
  const each = f => items.map((li, i) => f(li, li.dataset.li, i)).join('');
  const title = root.querySelector('.atlas__title'), box = document.createElement('div'); box.className = 'globe';
  box.innerHTML = `<h3 class="globe__title">${esc(txt(title))}</h3>
    <div class="globe__stage"><canvas aria-hidden="true"></canvas>${each((li, k) => `<button class="globe__dot" type="button" data-k="${k}" aria-pressed="false" aria-label="${esc(city(li))}, ${esc(state(li))}"><i></i><b>${esc(city(li))}</b></button>`)}</div>
    <div class="globe__panel">
      <div class="globe__arrows"><button class="globe__arrow globe__arrow--prev" type="button" data-step="-1" aria-label="Previous city"><svg viewBox="0 0 32 18" aria-hidden="true"><path d="M31 9H1M9 1 1 9l8 8"/></svg></button><button class="globe__arrow" type="button" data-step="1" aria-label="Next city"><svg viewBox="0 0 32 18" aria-hidden="true"><path d="M1 9h30M23 1l8 8-8 8"/></svg></button></div>
      <div class="globe__swap globe__marks">${each((li, k) => `<ul role="list" aria-label="Brands in ${esc(city(li))}" data-k="${k}">${marks(li)}</ul>`)}</div>
      <div class="globe__swap globe__place">${each((li, k) => `<div data-k="${k}"><p>${esc(state(li))}</p><h4>${esc(city(li))}</h4></div>`)}</div>
      <div class="globe__swap globe__rooms">${each((li, k) => `<div data-k="${k}">${rooms(li)}</div>`)}</div>
      <div class="globe__swap globe__foot">${each((li, k) => `<p data-k="${k}"><span class="globe__sr">Coordinates: </span>${PLACES[k].coord}</p>`)}</div>
      <div class="globe__pic">${(SPLIT ? [] : keys).map(k => `<img src="${BASE + PLACES[k].pic + V}" alt="${esc(PLACES[k].alt)}" data-k="${k}" style="--pos:${PLACES[k].pos}" decoding="async">`).join('')}</div>
      <p class="globe__sr" aria-live="polite"></p>
    </div>`;
  /* the split: one header row (heading, cities), the map at the left, the places at the right, grouped by street address; each dealership's row carries its brand's mark (Alex, 9 Dec 2026: "foto uberi, dobav logos dealer"), decorative beside the written name. */
  const groups = li => [...li.querySelectorAll('.atlas__group')].map(g => { const addr = txt(g.querySelector('.atlas__addr span')), dir = g.querySelector('.atlas__addr a'), rows = [...g.querySelectorAll('li')];
    return `<section class="split__group"><h5><a href="${esc(dir.getAttribute('href'))}" rel="${esc(dir.rel)}" aria-label="${esc(addr)}, directions"><span>${esc(addr)}</span></a></h5>
      <ul role="list">${rows.map(x => { const [site, tel] = x.querySelectorAll('a'), m = MARK[x.dataset.mark]; return `<li class="split__unit"><span class="split__slot">${m ? `<span class="split__logo mark mark--${m[0]}" aria-hidden="true"></span>` : ''}</span>${link(site, '', true)}${link(tel, tel ? `${txt(site)}, call ${txt(tel)}` : '')}</li>`; }).join('')}</ul></section>`; }).join('');
  if (SPLIT) {
    box.className = 'globe globe--split';
    box.innerHTML = `<h3 class="globe__title">${esc(txt(title))}</h3>
      <div class="split__cities" role="group" aria-label="Choose a city">${each((li, k) => `<button class="split__city" type="button" data-k="${k}" aria-pressed="false">${esc(city(li))}</button>`)}</div>
      <div class="globe__panel split__details"><div class="globe__swap">${each((li, k) => `<div data-k="${k}"><h4>${esc(city(li))}, ${esc(k)}</h4>${groups(li)}</div>`)}</div><p class="globe__sr" aria-live="polite"></p></div>
      <div class="globe__stage"><canvas aria-hidden="true"></canvas>${each((li, k) => `<button class="globe__dot" type="button" data-k="${k}" aria-pressed="false" aria-label="${esc(city(li))}, ${esc(state(li))}"><i></i><b>${esc(city(li))}</b></button>`)}</div>`;
  }
  if (title) { box.querySelector('.globe__title').id = title.id; title.removeAttribute('id'); }
  host.append(box); host.classList.add('has-globe');

  const stage = box.querySelector('.globe__stage'), panel = box.querySelector('.globe__panel'), live = box.querySelector('[aria-live]');
  const dots = [...stage.querySelectorAll('.globe__dot')], picks = [...box.querySelectorAll('button[data-k]')], swaps = [...panel.querySelectorAll('.globe__swap > [data-k], img[data-k]')];
  let canvas = stage.querySelector('canvas');
  /* ?map=night: a thin warm arc over the earth joins the two cities, and a light travels along it to the chosen one (Alex, 9 Dec 2026: "mozhet soeedinitj dugoj ih kakojto interwnoj glowy?").
     Only on a switch: the light draws the line behind it, the line holds a moment and goes out, so at rest nothing crosses the cities' names. Reduced motion or no WebGL: no arc. */
  const arcEl = SPLIT && keys.length === 2 ? document.createElement('canvas') : null, pen = arcEl && arcEl.getContext('2d');
  if (arcEl) { arcEl.setAttribute('aria-hidden', 'true'); canvas.after(arcEl); }
  const ARC = { n: 72, lift: .068, t0: -1e9, dur: 1.8 };   // seconds; gone at 2.4 times dur
  let current = keys.includes('NC') ? 'NC' : keys[0];
  const cam = { la: 0, lo: 0, sx: 0, sy: 0, zoom: 0, rim: 0, roll: 0, pick: 0 };   // the point of the earth in focus, where it stands on the screen, the radius (its logarithm) and the top of the horizon
  let run = null;
  let W = 0, H = 0, panelTop = 0, gl = null, seen = true, dirty = true, still = null;

  /* ---------- the crop: radius and centre in CSS pixels, and where each place stands when it is the chosen one; each format has its own.
     Close enough that the eastern half of the country fills the field, far enough that the horizon still bends. Both places stay clear of the panel in both views. ---------- */
  const splitFrame = () => { const t = panelTop, h = H - t;
    if (still) return innerWidth > 1024 ? { R: W * .84, x: W * .22, rim: t } : { R: W * (innerWidth > 640 ? 1.0 : 1.5), x: W * .46, rim: H * .13 };
    /* a place: where it stands, how close, how far from face-on (the sine), and the roll of the earth. Both places and their words are in the frame at both rests; the horizon shows only on the way. */
    return innerWidth > 1024 ? { R: W * .84, x: W * .08, rim: t, NC: [W * .395, t + h * .56, 2.1, t - 14, 4], MN: [W * .13, t + h * .40, 1.62, t - 14, -10] }
      : innerWidth > 640 ? { R: W, x: W * .46, rim: H * .13, NC: [W * .60, H * .70, 1.9, H * .13, 14], MN: [W * .30, H * .42, 2.05, H * .13, 4] }
      : { R: W * 1.5, x: W * .30, rim: H * .13, NC: [W * .56, H * .66, 2.0, H * .13, 20], MN: [W * .26, H * .40, 1.9, H * .13, 10] }; };
  const frame = () => SPLIT ? splitFrame() : innerWidth > 1024 ? { R: W * .93, x: W * .22, rim: H * .19, NC: [W * .235, H * .575], MN: [W * .16, H * .46] }
    : innerWidth > 640 ? { R: W * 1.15, x: W * .42, rim: W * .13, NC: [W * .40, W * .42], MN: [W * .27, W * .33] }
    : { R: W * 1.9, x: W * .45, rim: W * .34, NC: [W * .48, W * .76], MN: [W * .27, W * .58] };
  // where the camera rests on a place; the still has one pose for every format
  function rest(k) {
    const f = frame(), [la, lo] = PLACES[k].ll, [sx, sy, z = 1, rim = f.rim, roll = 0] = still ? [f.x + .01 * f.R, f.rim + .26 * f.R] : f[k];
    const R = f.R * z; return { la, lo, sx, sy, zoom: Math.log(R), rim, roll, pick: k === 'MN' ? 1 : 0 };
  }
  // the facing point that puts the point in focus at its spot on the screen
  function pose() {
    const R = Math.exp(cam.zoom), x = frame().x, y = cam.rim + R, ux = (cam.sx - x) / R, uy = (y - cam.sy) / R, cr = Math.cos(cam.roll * D), sr = Math.sin(cam.roll * D), dx = ux * cr - uy * sr, dy = ux * sr + uy * cr;
    const dl = Math.asin(dx / Math.cos(cam.la * D)), A = Math.sin(cam.la * D), B = Math.cos(cam.la * D) * Math.cos(dl);
    return { R, x, y, lat: (Math.atan2(A, B) - Math.asin(Math.min(1, dy / Math.hypot(A, B)))) / D, lon: cam.lo - dl / D, roll: cam.roll };
  }
  // a marker whose word would meet the edge or the text goes out; the city is still named in the header
  function fits(d, x, y) { const end = x + 18 + (d.wide || 0), wide = innerWidth > 1024; return x > 24 && y > 24 && y < H - 24 && end < (wide ? W * .50 + 12 : W - 8); }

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
    const f = pose(), R = f.R, A = face([f.lat, f.lon], f.roll);
    dots.forEach(d => { const v = vec(PLACES[d.dataset.k].ll); const x = f.x + dot(v, A.right) * R, y = f.y - dot(v, A.up) * R; d.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; d.at = [x, y]; if (SPLIT) d.classList.toggle('is-off', !fits(d, x, y)); });
    if (still) Object.assign(still.style, { width: R * 1.3 + 'px', left: f.x - R * .65 + 'px', top: f.y - R * 1.02 + 'px' }), still.style.setProperty('--cut', H - f.y + R * 1.02 + 'px');
    drawArc(f, A); if (!gl) return;
    const g = gl.gl, k = canvas.width / W;
    g.viewport(0, 0, canvas.width, canvas.height);
    g.uniform2f(gl.u.c, f.x * k, f.y * k); g.uniform1f(gl.u.R, R * k); g.uniform1f(gl.u.H, canvas.height);
    if (SPLIT) { dots.forEach((d, i) => { const on = !d.classList.contains('is-off'); g.uniform4f(gl.u['w' + i], (d.at[0] + 21 + d.wide / 2) * k, d.at[1] * k, (d.wide / 2) * k, on ? 20 * k : 0); }); g.uniform1f(gl.u.head, (innerWidth > 1024 ? panelTop + (H - panelTop) * .16 : H * .30) * k); }
    const wide = innerWidth > 1024, from = SPLIT ? (wide ? H * .70 : H * .72) : wide ? H * .65 : panelTop - 24, to = wide || SPLIT ? H - 6 : H - 24;
    g.uniform2f(gl.u.fade, from * k, to * k); if (SPLIT) { g.uniform2f(gl.u.side, (wide ? W * .40 : 1e5) * k, (wide ? W * .88 : 2e5) * k); g.uniform1f(gl.u.pick, cam.pick); g.uniform3f(gl.u.sun, ...SUN); g.uniform3f(gl.u.look, ...LOOK); g.uniform3f(gl.u.p0, ...vec(PLACES.NC.ll)); g.uniform3f(gl.u.p1, ...vec(PLACES.MN.ll)); }
    g.uniformMatrix3fv(gl.u.M, false, [...A.right, ...A.up, ...A.out]);
    g.drawArrays(g.TRIANGLES, 0, 3);
  }
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; W = w; H = h; panelTop = panel.offsetTop; dots.forEach(d => { d.wide = d.querySelector('b').offsetWidth; }); if (run) run.kill(), run = null; Object.assign(cam, rest(still ? 'NC' : current));
    const k = Math.min(devicePixelRatio || 1, innerWidth <= 640 ? 1.5 : 2), cw = Math.round(w * k), ch = Math.round(h * k);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    draw();
  }

  /* ---------- choosing a place ---------- */
  const moving = () => motion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mark(k, first) {
    picks.forEach(d => d.setAttribute('aria-pressed', d.dataset.k === k));
    swaps.forEach(el => { const on = el.dataset.k === k; if (el.matches('img')) { el.setAttribute('aria-hidden', !on); if (on && !first && moving()) el.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 1200, easing: 'cubic-bezier(.65, 0, .2, 1)' }); } el.classList.toggle('is-on', on); });
  }
  function go(k) {
    if (k === current) return; current = k; mark(k);
    live.textContent = `${city(items[keys.indexOf(k)])}, ${state(items[keys.indexOf(k)])}`;
    if (run) run.kill(), run = null;
    if (!moving() || still) { if (!still) Object.assign(cam, rest(k)); draw(); return; }
    // one move: a little back, a turn, then in on the city. It starts from wherever the camera is, so a click on the way only changes its mind.
    const a = { ...cam }, b = rest(k), t = { v: 0 }, soft = v => v * v * (3 - 2 * v), mix = (p, q, v) => p + (q - p) * v;
    const turn = v => soft(Math.min(1, v / .82)), APEX = .34, mid = turn(APEX), back = Math.min(0, Math.log(frame().R * (SPLIT ? 1.02 : .965)) - mix(a.zoom, b.zoom, mid)), lift = frame().rim - mix(a.rim, b.rim, mid);
    ARC.t0 = performance.now() / 1000;
    run = gsap.to(t, { v: 1, duration: 1.8, ease: 'none', onUpdate: () => { const v = t.v, e = turn(v);
      ['la', 'lo', 'sx', 'sy', 'roll', 'pick'].forEach(n => { cam[n] = mix(a[n], b[n], e); });
      const out = v < APEX ? soft(v / APEX) : 1 - soft(((v - APEX) / (1 - APEX)) ** .8); cam.zoom = mix(a.zoom, b.zoom, e) + back * out; cam.rim = mix(a.rim, b.rim, e) + lift * out; draw(); },
      onComplete: () => { run = null; } });
  }
  const step = n => go(keys[(keys.indexOf(current) + n + keys.length) % keys.length]);
  picks.forEach(d => d.addEventListener('click', () => go(d.dataset.k)));
  panel.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => step(+b.dataset.step)));
  box.addEventListener('keydown', e => { if (!e.target.closest('.globe__arrow, .globe__dot, .split__city') || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); if (document.activeElement.dataset.k) { const on = e.target.closest('.split__city') ? '.split__city' : '.globe__dot'; box.querySelector(`${on}[data-k="${current}"]`).focus(); } } });
  mark(current, true);

  /* ---------- the globe itself; if it cannot be drawn, its still ---------- */
  function useStill() {
    if (still) return; gl = null; if (run) run.kill(), run = null; still = new Image(); if (W) Object.assign(cam, rest('NC'));
    still.className = 'globe__still'; still.alt = ''; still.src = BASE + 'still.webp' + V; stage.prepend(still); box.classList.add('is-still'); draw();
  }
  new ResizeObserver(size).observe(stage); size();
  new IntersectionObserver(es => { seen = es.some(e => e.isIntersecting); if (seen && dirty) draw(); }, { rootMargin: '200px 0px' }).observe(stage);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); useStill(); });
  (async () => {
    try {
      const c = SPLIT ? context(canvas, NIGHT, ['c', 'fade', 'side', 'w0', 'w1', 'head', 'R', 'H', 'pick', 'M', 'p0', 'p1', 'sun', 'look', 'far', 'near', 'lights', 'states']) : context(canvas, FRAG, ['c', 'fade', 'R', 'H', 'M', 'world', 'america']);
      if (!c) return useStill();
      const set = SPLIT ? { far: 'ground-far', near: 'ground-near', lights: 'lights', states: 'states' } : { world: 'world-night', america: 'america-night' }, names = Object.keys(set);
      const pics = await Promise.all(names.map(n => picture(BASE + set[n] + '.webp' + V)));
      names.forEach((n, i) => c.tex(pics[i], i, n, n === 'world')); gl = c; seen = true; size(); box.classList.add('is-drawn');
    } catch (e) { useStill(); }
  })();
  return { go };
}
