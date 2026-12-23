import {$, $$, COL, still} from './lib.js';
import {DISC, PROG, OPEN} from './data/content.js';

const STEPS = [
  ['Assess', 'We observe the team in action and score skills and service.', [38, 46, 41, 57, 44], 'Baseline', 'Where the team stands before any training.'],
  ['Design', "A training plan built around the venue's menu and goals.", [38, 46, 41, 57, 44], 'Priorities', 'The lowest scores get the most time. Here that is wine and mixology.'],
  ['Train', 'Hands-on sessions on site, in quiet hours or before opening.', [64, 68, 66, 74, 61], 'During training', 'The black mark shows where each score started.'],
  ['Certify', 'We assess every trainee and award Terroir certificates.', [82, 85, 81, 88, 77], 'Final assessment', 'Same test, same people, new scores.'],
  ['Follow up', 'Refresher visits and mystery-guest checks.', [84, 84, 85, 90, 83], 'Three months on', 'Checked during a real service, without warning.'],
];
const WHO = [
  ['New openings', 'Hotels and restaurants that need a team ready for the first guest.', 'glasses|4:3|Table set for opening night|wine'],
  ['Safari lodges', 'Remote teams who look after guests from early coffee to the last nightcap.', 'lodge|4:3|Sundowners on a lodge deck|brass'],
  ['Coastal resorts', 'Busy bars and long breakfasts, in season and out of it.', 'coast|4:3|Beach bar at a coastal resort|orange'],
  ['Restaurant groups', 'One standard across every branch, and a way to check it.', 'bar|4:3|Bar team in a city restaurant|orange'],
  ['Corporate hospitality', 'Client lounges and executive dining with hotel-level service.', 'tray|4:3|Service in a client lounge|green'],
  ['Investors building venues', 'Skills planning while the building is still going up.', 'team|4:3|Planning session with a project team|green'],
];
const press = (list, b) => list.forEach(o => o.setAttribute('aria-pressed', o === b));

export function buildHome() {
  $('#tabs').innerHTML = DISC.map((d, i) => `<button aria-pressed="${i == OPEN}">${d.n}</button>`).join('');
  $('#tabtext').textContent = DISC[OPEN].x;
  $('#mlist').innerHTML = PROG.map((p, i) => `<button aria-pressed="${!i}"><span class="n"><span>${p.n}</span><i>${p.w}</i></span><span class="d">${p.x}</span></button>`).join('');
  $('#mshots').innerHTML = PROG.map((p, i) => `<figure class="ph${i ? '' : ' on'}" data-id="program-${i + 1}" data-p="${p.p}"></figure>`).join('');
  $('#wlist').innerHTML = WHO.map((w, i) => `<button aria-pressed="${i == 1}">${w[0]}<span><i>${w[1]}</i></span></button>`).join('');
  $('#wshots').innerHTML = WHO.map((w, i) => `<figure class="ph${i == 1 ? ' on' : ''}" data-id="who-${i + 1}" data-p="${w[2]}"></figure>`).join('');
  $('#steps').innerHTML = STEPS.map((s, i) => `<li><button aria-pressed="${!i}"><b>${s[0]}</b><span>${s[1]}</span></button></li>`).join('');
  $('#bars').innerHTML = DISC.map((d, i) => `<div class="bar" style="--c:${d.c};--w:0%;--b:${STEPS[0][2][i]}%"><b>${d.n}</b><div><i></i><u></u></div><em></em></div>`).join('');
  $('#stamp').innerHTML = `<g fill="none" stroke="${COL.wine}"><circle cx="100" cy="100" r="92" stroke-width="6"/><circle cx="100" cy="100" r="62" stroke-width="3"/></g><path id="arc" d="M27 100a73 73 0 0 1 146 0" fill="none"/><path id="arc2" d="M19 100a81 81 0 0 0 162 0" fill="none"/><g fill="${COL.wine}" font-family="Young Serif,Georgia,serif"><text font-size="19" text-anchor="middle"><textPath href="#arc" startOffset="50%">Assessed</textPath></text><text font-size="17" text-anchor="middle"><textPath href="#arc2" startOffset="50%">Terroir standard</textPath></text></g><g transform="translate(100 100) scale(.17) translate(-305 -420)" fill="${COL.wine}"><path d="M88 405C78 320 110 265 165 266H528V370C515 310 470 288 420 288H358V360L283 388V290C190 280 120 300 88 405Z"/><path d="M150 585C150 480 230 420 330 395 400 375 440 350 470 315 465 390 420 420 340 440 240 465 180 510 150 585Z"/><path d="M283 475 358 448V540Q362 556 392 560V568H246V560Q280 556 283 540Z"/></g>`;
}

export function startHome() {
  const swap = (btns, shots) => btns.forEach((b, i) => b.onclick = () => { press(btns, b); shots.forEach((s, j) => s.classList.toggle('on', i == j)); });
  swap($$('#mlist button'), $$('#mshots .ph'));
  swap($$('#wlist button'), $$('#wshots .ph'));
  const sb = $$('#steps button'), bars = $$('#bars .bar');
  const show = i => {
    const s = STEPS[i];
    press(sb, sb[i]);
    $('#stitle').textContent = s[3];
    $('#snote').textContent = s[4];
    bars.forEach((b, j) => { b.style.setProperty('--w', s[2][j] + '%'); $('em', b).textContent = s[2][j]; b.classList.toggle('focus', i == 1 && (j == 0 || j == 2)); });
    $('.sheet').classList.toggle('after', i > 1);
    $('#stamp').classList.toggle('on', i == 3);
  };
  sb.forEach((b, i) => b.onclick = () => show(i));
  show(0);
}

/* Pour test: the glass is a real profile (cm), so the level matches the volume. */
export function startPour() {
  const prof = [[0, .3], [.4, 1.7], [1, 2.75], [2, 3.7], [3, 4.2], [4.2, 4.45], [5.5, 4.4], [7, 4.15], [9, 3.75], [11.5, 3.25]], S = 25, X = 220, BY = 400;
  const sl = i => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)]; return (b[1] - a[1]) / (b[0] - a[0]); };
  const r = h => { for (let i = 1; i < prof.length; i++) if (h <= prof[i][0]) { const [a, p] = prof[i - 1], [b, q] = prof[i], d = b - a, t = (h - a) / d; return (2 * t ** 3 - 3 * t * t + 1) * p + (t ** 3 - 2 * t * t + t) * d * sl(i - 1) + (3 * t * t - 2 * t ** 3) * q + (t ** 3 - t * t) * d * sl(i); } return 3.25; };
  const vol = [0]; for (let i = 1; i <= 1150; i++) vol[i] = vol[i - 1] + Math.PI * r(i / 100) ** 2 * .01;
  const level = v => { let i = 0; while (i < 1150 && vol[i] < v) i++; return i / 100; };
  const side = (h0, h1, k = 0) => { let a = [], b = []; for (let h = h0; h <= h1 + .001; h += .1) { a.push(`${(X - (r(h) - k) * S).toFixed(1)} ${(BY - h * S).toFixed(1)}`); b.unshift(`${(X + (r(h) - k) * S).toFixed(1)} ${(BY - h * S).toFixed(1)}`); } return 'M' + a.join('L') + 'L' + b.join('L') + 'Z'; };
  const top = level(150), ty = BY - top * S;
  $('#glass').innerHTML = `<ellipse cx="${X}" cy="606" rx="150" ry="10" fill="#17120F" opacity=".16"/><path fill="#fff" opacity=".5" d="${side(0, 11.5)}"/><path id="wine" fill="${COL.wine}"/><ellipse id="surf" fill="#A8324F" cx="${X}" ry="9"/><rect id="stream" x="${X - 4}" y="0" width="8" height="0" rx="4" fill="${COL.wine}"/><path fill="none" stroke="#17120F" stroke-width="5" stroke-linejoin="round" d="${side(0, 11.5)}"/><ellipse cx="${X}" cy="${BY - 11.5 * S}" rx="${3.25 * S}" ry="9" fill="#fff" stroke="#17120F" stroke-width="5" fill-opacity=".35"/><path fill="#fff" stroke="#17120F" stroke-width="5" stroke-linejoin="round" d="M212 398h16v150q4 38 90 52v6H122v-6q86-14 90-52z"/><path d="M${X - 78} 170Q${X - 100} 240 ${X - 92} 300" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><g id="mark" opacity="0"><path d="M${X - 112} ${ty}h224" stroke="#17120F" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/><text x="${X + 122}" y="${ty + 7}" font-family="Hanken Grotesk Variable,Hanken Grotesk,Arial" font-weight="600" font-size="20" fill="#17120F">150 ml</text></g>`;
  const btn = $('#pbtn'), out = $('#pout'), rs = $('#preset'), wine = $('#wine'), surf = $('#surf'), st = $('#stream');
  let v = 0, on = false, last = 0, done = false;
  const draw = () => { const h = level(v), y = BY - h * S; wine.setAttribute('d', h > .1 ? side(0, h, .1) : ''); surf.setAttribute('cy', y); surf.setAttribute('rx', h > .1 ? Math.max(0, (r(h) - .1) * S) : 0); st.setAttribute('height', on ? y : 0); };
  const tick = t => { if (!on) return; const dt = Math.min(.05, (t - last) / 1000); last = t; v += 62 * dt; if (v >= 420) { v = 420; draw(); return end(); } draw(); requestAnimationFrame(tick); };
  const start = () => { if (on) return; if (done) reset(); on = true; last = performance.now(); btn.textContent = 'Pouring'; requestAnimationFrame(tick); };
  const end = () => {
    if (!on) return; on = false; draw(); btn.textContent = 'Hold to pour';
    if (v < 4) { v = 0; draw(); return; }
    done = true; rs.hidden = false; $('#mark').setAttribute('opacity', 1);
    const ml = Math.round(v), d = ml - 150, per = 750 / ml, a = Math.abs(d);
    const say = a <= 5 ? 'That is a professional pour. Now do it forty times in a row, on a busy Friday.' : d > 0 ? `${d} ml over. At this pour a bottle gives ${per.toFixed(1)} glasses, not 5. Over 100 bottles that is ${Math.round(500 - per * 100)} glasses you never sold.` : `${a} ml short. Your guest paid for a full glass, and will notice when the next table's is higher.`;
    out.innerHTML = `<b>${ml} ml</b><p>${say}</p>`;
  };
  const reset = () => { v = 0; done = false; rs.hidden = true; out.innerHTML = ''; $('#mark').setAttribute('opacity', 0); draw(); };
  btn.addEventListener('pointerdown', e => { if (e.button) return; btn.setPointerCapture(e.pointerId); start(); });
  for (const n of ['pointerup', 'pointercancel', 'blur']) btn.addEventListener(n, end);
  btn.addEventListener('keydown', e => { if (e.key == ' ' || e.key == 'Enter') { e.preventDefault(); if (!e.repeat) start(); } });
  btn.addEventListener('keyup', e => { if (e.key == ' ' || e.key == 'Enter') end(); });
  btn.addEventListener('contextmenu', e => e.preventDefault());
  rs.onclick = () => { reset(); btn.focus(); };
  draw();
}
