// Hero: a turning table in three.js. Click a discipline or drag the table.
import {$, $$, COL, still} from './lib.js';
import {DISC, OPEN} from './data/content.js';

export function startStage(T) {
  const cv = $('#stage'), hero = $('#turn'), tabs = $$('#tabs button');
  const N = DISC.length, STEP = Math.PI * 2 / N;
  let pick = OPEN, target = -OPEN * STEP, rot = target - (still ? 0 : 2.6), drag = null;
  const choose = (i, turn = true) => {
    pick = i;
    tabs.forEach((b, j) => b.setAttribute('aria-pressed', i == j));
    $('#tabtext').textContent = DISC[i].x;
    hero.style.background = DISC[i].c; hero.style.color = DISC[i].t;
    if (turn) { const goal = -i * STEP; target = goal + Math.round((rot - goal) / (Math.PI * 2)) * Math.PI * 2; }
    if (!run && draw) for (let k = 0; k < (still ? 1 : 1); k++) draw(0);
  };
  tabs.forEach((b, i) => b.onclick = () => choose(i));
  let run = false, draw = null, rd;
  try { rd = new T.WebGLRenderer({canvas: cv, antialias: true}); } catch { return; }
  T.ColorManagement.legacyMode = false;
  rd.outputEncoding = T.sRGBEncoding; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFSoftShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 100), bg = new T.Color(DISC[OPEN].c), goalbg = new T.Color();
  sc.background = bg;
  // a small studio to reflect in the glass and brass
  const env = new T.Scene(); env.background = new T.Color('#3a3432');
  const panel = (w, h, x, y, z, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color: new T.Color(k, k, k), side: T.DoubleSide})); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(5, 9, -9, 5, 3, 7); panel(3, 9, 9, 4, 4, 4); panel(9, 5, 0, 10, 0, 3.5); panel(10, 2, 0, 2, 10, 1.6);
  sc.environment = new T.PMREMGenerator(rd).fromScene(env, .03).texture;
  const sun = new T.DirectionalLight('#fff4e4', 1.02); sun.position.set(-6, 12, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, {left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
  sc.add(sun, new T.HemisphereLight('#ffffff', '#a08a78', .3));
  const std = (c, o = {}) => new T.MeshStandardMaterial({color: c, roughness: .5, envMapIntensity: .7, ...o});
  const M = {
    white: std('#ffffff', {roughness: .35}), linen: std('#F7F3EC', {roughness: .85, envMapIntensity: .5}), brass: std('#D9A032', {metalness: 1, roughness: .2, envMapIntensity: 1.1}), steel: std('#dfe3e4', {metalness: 1, roughness: .16, envMapIntensity: 1.1}), black: std('#17120F', {roughness: .4}),
    glass: new T.MeshPhysicalMaterial({color: '#ffffff', roughness: .02, transparent: true, opacity: .2, envMapIntensity: 2.2, side: T.DoubleSide, depthWrite: false, clearcoat: 1}),
    rim: new T.MeshStandardMaterial({color: '#ffffff', roughness: .1, transparent: true, opacity: .75}),
    wine: std('#4E0519', {roughness: .12, envMapIntensity: .55}), winetop: std('#64091F', {roughness: .12, envMapIntensity: .45}), rail: std('#D39A2C', {metalness: .25, roughness: .35, envMapIntensity: .7}), drink: std('#F0702A', {roughness: .1}), crema: std('#C58342', {roughness: .5}), coffee: std('#4A2413', {roughness: .4}), bottle: std('#163026', {roughness: .1, envMapIntensity: 1.2}), peel: std('#F2A32B', {roughness: .5}),
  };
  const table = new T.Group(); sc.add(table);
  const mesh = (g, m, p = table, x = 0, y = 0, z = 0, sh = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; p.add(o); return o; };
  const V = a => a.map(([x, y]) => new T.Vector2(x, y)), smooth = (a, n = 60) => new T.SplineCurve(V(a)).getPoints(n), lathe = (pts, s = 72) => new T.LatheGeometry(pts, s), cyl = (a, b, h, s = 64) => new T.CylinderGeometry(a, b, h, s);
  const canvasTex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
  const tmark = (g, x, y, s, col) => { g.save(); g.translate(x, y); g.scale(s, s); g.translate(-305, -420); g.fillStyle = col; for (const d of ['M88 405C78 320 110 265 165 266H528V370C515 310 470 288 420 288H358V360L283 388V290C190 280 120 300 88 405Z', 'M150 585C150 480 230 420 330 395 400 375 440 350 470 315 465 390 420 420 340 440 240 465 180 510 150 585Z', 'M283 475 358 448V540Q362 556 392 560V568H246V560Q280 556 283 540Z']) g.fill(new Path2D(d)); g.restore(); };
  // the table: marked like a measuring dial
  mesh(cyl(3.6, 3.6, .22, 128), M.rail, table, 0, -.13, 0);
  const top = canvasTex(2048, 2048, g => { g.fillStyle = '#F8F4ED'; g.fillRect(0, 0, 2048, 2048); g.translate(1024, 1024); g.strokeStyle = '#17120F'; for (let i = 0; i < 100; i++) { g.lineWidth = i % 5 ? 3 : 7; g.beginPath(); g.moveTo(0, -1000); g.lineTo(0, i % 5 ? -968 : i % 20 ? -950 : -920); g.stroke(); g.rotate(Math.PI / 50); } g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 1000, 0, 7); g.stroke(); g.fillStyle = '#17120F'; g.font = '64px "Young Serif",Georgia,serif'; g.textAlign = 'center'; DISC.forEach((d, i) => { g.save(); g.rotate(Math.PI - i * STEP); g.translate(0, -850); g.rotate(Math.PI); g.fillText(d.n, 0, 22); g.restore(); }); });
  const tt = mesh(new T.CircleGeometry(3.55, 128), new T.MeshStandardMaterial({map: top, roughness: .8, envMapIntensity: .5}), table, 0, 0, 0, false); tt.rotation.x = -Math.PI / 2;
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({opacity: .28})); floor.rotation.x = -Math.PI / 2; floor.position.y = -.9; floor.receiveShadow = true; sc.add(floor);
  mesh(cyl(.5, 1.3, .7), M.black, sc, 0, -.55, 0);
  const seat = DISC.map((_, i) => { const g = new T.Group(), a = i * STEP; g.position.set(Math.sin(a) * 2.02, .005, Math.cos(a) * 2.02); g.rotation.y = a; table.add(g); return g; });
  const stem = (g, base, h, r) => mesh(lathe(smooth([[.001, .05], [.05, .05], [r * .7, .035], [r, .012], [r, 0], [.001, 0]], 40)), M.rim, g) && mesh(lathe(V([[.034, h], [.024, h * .7], [.024, h * .3], [.05, .08], [.09, .04]])), M.rim, g);
  // wine
  { const g = seat[0], P = [[.03, 1.0], [.2, 1.05], [.42, 1.24], [.525, 1.52], [.5, 1.85], [.4, 2.3]], pts = smooth(P, 60); stem(g, 0, 1.02, .44); mesh(lathe(pts), M.glass, g, 0, 0, 0, false).renderOrder = 3; mesh(new T.TorusGeometry(.4, .009, 8, 72), M.rim, g, 0, 2.3, 0).rotation.x = Math.PI / 2; const liq = pts.filter(p => p.y < 1.55).map(p => new T.Vector2(Math.max(.001, p.x - .018), p.y + .012)); mesh(lathe([new T.Vector2(.001, 1.012), ...liq]), M.wine, g); mesh(new T.CircleGeometry(liq.at(-1).x, 64), M.winetop, g, 0, liq.at(-1).y, 0, false).rotation.x = -Math.PI / 2; const c = mesh(cyl(.09, .09, .32, 24), std('#C99B66', {roughness: .9}), g, .72, .09, .2); c.rotation.set(Math.PI / 2, 0, .8); }
  // coffee
  { const g = seat[1]; mesh(lathe(smooth([[.001, .05], [.3, .05], [.62, .13], [.78, .19], [.78, .16], [.6, .08], [.34, 0], [.001, 0]], 60)), M.white, g); mesh(lathe(smooth([[.001, .09], [.2, .09], [.33, .2], [.42, .44], [.46, .72], [.43, .72], [.39, .45], [.3, .24], [.001, .2]], 70)), M.white, g); mesh(new T.CircleGeometry(.425, 64), M.crema, g, 0, .64, 0, false).rotation.x = -Math.PI / 2; const ring = mesh(new T.RingGeometry(.36, .425, 64), M.coffee, g, 0, .643, 0, false); ring.rotation.x = -Math.PI / 2; const h = mesh(new T.TorusGeometry(.17, .045, 16, 40, Math.PI * 1.25), M.white, g, .46, .46, 0); h.rotation.z = -Math.PI * .6; const sp = mesh(new T.CapsuleGeometry(.025, .8, 6, 12), M.steel, g, -.2, .21, .56); sp.rotation.z = Math.PI / 2; sp.rotation.y = .3; const s2 = mesh(new T.SphereGeometry(.1, 24, 16), M.steel, g, .24, .2, .44); s2.scale.set(1.35, .35, .8); for (const [x, z, r] of [[-.95, .35, .4], [-.85, .6, 1.8], [-1.08, .62, 2.6]]) { const b = mesh(new T.SphereGeometry(.09, 20, 14), M.coffee, g, x, .05, z); b.scale.set(1.25, .6, .85); b.rotation.y = r; } }
  // mixology
  { const g = seat[2], pts = smooth([[.03, .98], [.3, 1.02], [.56, 1.18], [.66, 1.42], [.67, 1.52]], 50); stem(g, 0, 1, .42); mesh(lathe(pts), M.glass, g, 0, 0, 0, false).renderOrder = 3; mesh(new T.TorusGeometry(.67, .009, 8, 72), M.rim, g, 0, 1.52, 0).rotation.x = Math.PI / 2; const liq = pts.filter(p => p.y < 1.42).map(p => new T.Vector2(Math.max(.001, p.x - .018), p.y + .012)); mesh(lathe([new T.Vector2(.001, .995), ...liq]), M.drink, g); mesh(new T.CircleGeometry(liq.at(-1).x, 64), std('#FF8F45', {roughness: .1}), g, 0, liq.at(-1).y, 0, false).rotation.x = -Math.PI / 2; const curl = new T.CatmullRomCurve3(Array.from({length: 40}, (_, i) => { const t = i / 39; return new T.Vector3(.5 + Math.cos(t * 9) * .13, 1.62 - t * .55, .3 + Math.sin(t * 9) * .13); })); mesh(new T.TubeGeometry(curl, 120, .035, 8), M.peel, g); mesh(lathe(V([[.001, 0], [.13, 0], [.2, .32], [.05, .36], [.15, .6], [.13, .6], [.03, .37], [.001, .37]])), M.steel, g, -.9, 0, .15); }
  // hospitality: the service bell
  { const g = seat[3]; mesh(cyl(.72, .78, .12), M.black, g, 0, .06, 0); mesh(lathe(smooth([[.68, .16], [.7, .2], [.64, .42], [.46, .64], [.2, .75], [.001, .77]], 60)), M.brass, g); mesh(cyl(.68, .68, .03), M.brass, g, 0, .15, 0); mesh(cyl(.05, .05, .2, 24), M.steel, g, 0, .84, 0); mesh(new T.SphereGeometry(.1, 32, 20), M.brass, g, 0, .96, 0).scale.y = .7; }
  // leadership: tickets on the spike
  { const g = seat[4]; mesh(cyl(.42, .46, .12), M.brass, g, 0, .06, 0); mesh(new T.ConeGeometry(.03, 1.75, 16), M.steel, g, 0, .98, 0); const paper = canvasTex(256, 384, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 384); c.fillStyle = '#17120F'; c.font = '34px "Young Serif",Georgia'; c.fillText('Table 12', 24, 52); [90, 130, 170, 210, 290, 330].forEach((y, i) => c.fillRect(24, y, [190, 150, 176, 110, 200, 90][i], 9)); }); const col = ['#ffffff', '#F9DE9A', '#ffffff', '#F6C1B4', '#ffffff', '#ffffff']; col.forEach((c, i) => { const m = mesh(new T.BoxGeometry(.86, .012, 1.25), std(c, {map: paper, roughness: .9, envMapIntensity: .5}), g, .08 * Math.sin(i * 2), .2 + i * .1, .12 + .06 * Math.cos(i * 3)); m.rotation.set(.05 * Math.sin(i), .7 * Math.sin(i * 1.9) - (i == 5 ? .4 : 0), .05 * Math.cos(i * 2)); }); }
  // the bottle in the middle
  { const g = new T.Group(); table.add(g); mesh(lathe(smooth([[.001, .02], [.4, .02], [.44, .08], [.44, 1.2], [.44, 1.78], [.38, 2.04], [.18, 2.3], [.155, 2.5], [.155, 3.02]], 120)), M.bottle, g); mesh(cyl(.17, .17, .5), M.rail, g, 0, 2.86, 0); const lab = canvasTex(1024, 512, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 1024, 512); for (const x of [256, 768]) { tmark(c, x, 190, .5, '#7A1733'); c.fillStyle = '#17120F'; c.textAlign = 'center'; c.font = '62px "Young Serif",Georgia'; c.fillText('Terroir', x, 385); c.font = '27px "Young Serif",Georgia'; c.fillText('Hospitality Group', x, 430); } }); mesh(new T.CylinderGeometry(.446, .446, .95, 96, 1, true), new T.MeshStandardMaterial({map: lab, roughness: .8, envMapIntensity: .5}), g, 0, 1.18, 0); g.name = 'bottle'; }
  const bottle = table.getObjectByName('bottle');
  let W, H, wide, px = 0, sx = 0, idle = 0;
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; wide = innerWidth > 860; rd.setPixelRatio(Math.min(devicePixelRatio, wide ? 1.75 : 2)); rd.setSize(W, H, false); cam.aspect = W / H; if (wide) cam.setViewOffset(W, H, -W * .235, -H * .015, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); if (!run) draw(0); };
  draw = dt => {
    if (!W) return;
    const k = still ? 1 : 1 - Math.exp(-dt * 4.2);
    if (!drag) rot += (target - rot) * k;
    bg.lerp(goalbg.set(DISC[pick].c), still ? 1 : 1 - Math.exp(-dt * 6));
    idle += dt; sx += (px - sx) * .05;
    table.rotation.y = rot - .34 + (still ? 0 : Math.sin(idle * .5) * .035);
    bottle.rotation.y = -table.rotation.y - .5 * Math.PI + .42 + sx * .15;
    seat.forEach((g, i) => { const d = Math.cos(i * STEP + rot), s = 1 + .16 * Math.max(0, (d - .6) / .4); g.scale.setScalar(s); });
    const D = wide ? 12.6 * Math.max(1, 1.5 / cam.aspect) : 13.8 * Math.max(1, 1.02 / cam.aspect);
    cam.position.set(sx * .7, D * .46, D * .9); cam.lookAt(0, wide ? .72 : .85, 0);
    rd.render(sc, cam);
  };
  let t0 = 0, seen = true;
  const loop = n => { if (!run) return; const dt = Math.min(.05, (n - (t0 || n)) / 1000); t0 = n; draw(dt); requestAnimationFrame(loop); };
  const gate = () => { const go = !still && seen && !document.hidden && cv.clientWidth > 0; if (go == run) return; run = go; if (go) { t0 = 0; requestAnimationFrame(loop); } };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; gate(); }).observe(cv); document.addEventListener('visibilitychange', gate);
  cv.addEventListener('pointerdown', e => { drag = {x: e.clientX, r: rot}; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; if (!drag) return; rot = drag.r + (e.clientX - drag.x) / Math.min(W, 900) * 3.6; target = rot; const i = ((Math.round(-rot / STEP) % N) + N) % N; if (i != pick) choose(i, false); if (!run) draw(0); });
  const drop = () => { if (!drag) return; drag = null; target = Math.round(rot / STEP) * STEP; if (still) rot = target; if (!run) draw(0); };
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, drop);
  size(); const ro = new ResizeObserver(size); ro.observe(cv);
  choose(OPEN); gate();
}
