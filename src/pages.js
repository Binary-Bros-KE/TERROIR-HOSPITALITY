import {$, $$, COL} from './lib.js';
import {DISC, PROG, TAGS, GALLERY, FILMS} from './data/content.js';
import {PHOTOS, THUMBS} from './photos.js';
export function buildTraining() {
  $('#disc').innerHTML = DISC.map(d => `<section class="d1" id="${d.id}" style="--c:${d.c};--t:${d.t}"><figure class="ph" data-id="train-${d.id}" data-p="${d.p}"></figure><div><h2>${d.n}</h2><p class="x">${d.long}</p><ul>${d.li.map(l => `<li>${l}</li>`).join('')}</ul><p class="m"><b>How we measure it</b>${d.m}</p></div></section>`).join('');
}
export function buildPrograms() {
  const all = [...PROG, {n: 'One-day masterclass', x: 'A specialist day in a single discipline.', p: 'bar|4:3|Cocktail masterclass|orange', d: [['Suits', 'A team that needs one skill sharpened'], ['Covers', 'One discipline, in depth']]}];
  $('#progs').innerHTML = all.map((p, i) => `<section class="pg"><figure class="ph" data-id="programs-${i + 1}" data-p="${p.p.replace('4:5', '4:3')}"></figure><div><h2>${p.n}</h2><p class="x">${p.x}</p><dl>${p.d.map(a => `<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}</dl></div></section>`).join('');
}
export function buildAbout() {
  const T = (x, y, s, t, a = 'middle', f = COL.ink, w = 'Young Serif,Georgia,serif') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" fill="${f}" font-family="${w}">${t}</text>`, H = 'Hanken Grotesk Variable,Hanken Grotesk,Arial';
  $('#certart').innerHTML = `<path fill="#fff" d="M0 0h800v560H0z"/><path fill="#000" d="M0 0h800v150H0z"/><image href="/logo-head.webp" x="250" y="22" width="300" height="107"/>` + T(400, 214, 23, 'This certifies that', 'middle', COL.ink, H) + T(400, 276, 50, 'Trainee name') + T(400, 322, 21, 'was assessed on site and meets the Terroir standard in', 'middle', COL.ink, H) + T(400, 372, 34, 'Coffee', 'middle', COL.wine) + `<path stroke="${COL.ink}" stroke-width="2" d="M70 478h210M520 478h210"/>` + T(70, 506, 17, 'Lead trainer', 'start', COL.ink, H) + T(520, 506, 17, 'Date of assessment', 'start', COL.ink, H) + `<g transform="translate(400 462)">${Array.from({length: 24}, (_, i) => `<path transform="rotate(${i * 15})" fill="${COL.brass}" d="M-8-46 0-62 8-46Z"/>`).join('')}<circle r="50" fill="${COL.brass}"/><circle r="40" fill="none" stroke="${COL.ink}" stroke-width="2"/><g transform="scale(.105) translate(-305 -420)" fill="${COL.ink}"><path d="M88 405C78 320 110 265 165 266H528V370C515 310 470 288 420 288H358V360L283 388V290C190 280 120 300 88 405Z"/><path d="M150 585C150 480 230 420 330 395 400 375 440 350 470 315 465 390 420 420 340 440 240 465 180 510 150 585Z"/><path d="M283 475 358 448V540Q362 556 392 560V568H246V560Q280 556 283 540Z"/></g></g>` + T(780, 545, 14, 'Sample', 'end', COL.ink, H);
}
export function buildGallery() {
  const grid = $('#ggrid'), lb = $('#lb'), img = $('img', lb);
  $('#gtags').innerHTML = [['all', 'All'], ...TAGS].map(([k, n], i) => `<button type="button" aria-pressed="${!i}" data-t="${k}">${n}</button>`).join('');
  grid.innerHTML = GALLERY.map(([f, t, w, h, c], i) => `<figure data-t="${t}"><button type="button" data-i="${i}" aria-label="Open: ${c}"><img src="${THUMBS[f]}" width="${w}" height="${h}" alt="${c}" loading="${i < 6 ? 'eager' : 'lazy'}" decoding="async"></button><figcaption>${c}</figcaption></figure>`).join('');
  // the viewer steps through whatever the filter is showing
  let list = [], at = 0;
  const show = i => {
    at = (i + list.length) % list.length;
    const [f, , , , c] = GALLERY[list[at]];
    img.src = PHOTOS[f]; img.alt = c;
    $('figcaption', lb).textContent = c;
    $('#lbn').textContent = `${at + 1} of ${list.length}`;
  };
  grid.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    list = $$('figure:not([hidden]) button', grid).map(o => +o.dataset.i);
    show(list.indexOf(+b.dataset.i)); lb.showModal();
  };
  lb.onclick = e => { const g = e.target.closest('[data-go]'); if (g) show(at + +g.dataset.go); else if (e.target === lb) lb.close(); };
  lb.onkeydown = e => { if (e.key == 'ArrowRight') show(at + 1); if (e.key == 'ArrowLeft') show(at - 1); };
  $('#lbx').onclick = () => lb.close();
  $('#gtags').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#gtags button').forEach(o => o.setAttribute('aria-pressed', o === b));
    $$('figure', grid).forEach(f => f.hidden = b.dataset.t != 'all' && f.dataset.t != b.dataset.t);
  };
  $('#rgrid').innerHTML = FILMS.map(([v, c, wide]) => `<figure${wide ? ' class="w"' : ''}><video data-v="${v}" controls muted loop playsinline preload="none" aria-label="${c}"></video><figcaption>${c}</figcaption></figure>`).join('');
}
