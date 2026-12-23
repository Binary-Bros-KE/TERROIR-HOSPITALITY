// The order ticket on the home page. The result travels to the contact page in sessionStorage.
import {$, $$, still} from './lib.js';
import {DISC} from './data/content.js';

const Q = [
  ['venue', 'What kind of venue?', ['Restaurant or bar', 'Hotel', 'Safari lodge', 'Coastal resort', 'Restaurant group', 'Corporate'], 0],
  ['team', 'How many people?', ['Up to 10', '11 to 30', '31 to 60', 'More than 60'], 1],
  ['need', 'What do you need?', ['Get ready to open', 'Improve a working team', 'Regular visits', 'One-day masterclass'], 1],
];
export function suggest(o) {
  if (o.need == 'Get ready to open') return ['Pre-Opening Team Training', 'The whole team ready before your doors open.'];
  if (o.need == 'Regular visits') return ['Monthly Training Retainer', 'New staff trained and existing teams refreshed.'];
  if (o.need == 'One-day masterclass') return ['Specialist masterclass', o.focus.length > 1 ? 'One day fits one discipline best. We can plan one for each.' : 'A focused day on one discipline.'];
  if (o.focus.length == 1 && o.focus[0] == 'Leadership') return ['Supervisor and Manager Program', 'Coaching, cost control and shift management.'];
  return ['All-Round Skills Program', o.focus.includes('Leadership') ? 'With supervisor training added on.' : 'Hands-on over several days, in quiet hours.'];
}
export function startOrder() {
  const f = $('#oform');
  f.innerHTML = Q.map(([k, l, o, d]) => `<fieldset><legend>${l}</legend><div class="opts">${o.map((v, i) => `<label><input type="radio" name="${k}" id="o-${k}-${i}" value="${v}"${i == d ? ' checked' : ''}>${v}</label>`).join('')}</div></fieldset>`).join('') +
    `<fieldset><legend>Which disciplines?</legend><div class="opts">${DISC.map((d, i) => `<label><input type="checkbox" name="focus" id="o-focus-${i}" value="${d.n}"${i == 1 || i == 3 ? ' checked' : ''}>${d.n}</label>`).join('')}</div></fieldset>`;
  const D = $('#docket');
  const draw = () => {
    const g = k => $(`[name=${k}]:checked`, f).value, o = {venue: g('venue'), team: g('team'), need: g('need'), focus: $$('[name=focus]:checked', f).map(i => i.value)};
    const [n, why] = suggest(o);
    D.innerHTML = `<h3>Training order</h3><p>Served at your venue</p><hr><dl><dt>Venue</dt><dd>${o.venue}</dd><dt>People</dt><dd>${o.team}</dd><dt>Need</dt><dd>${o.need}</dd><dt>Focus</dt><dd>${o.focus.length ? o.focus.map(x => '1 x ' + x).join('<br>') : 'Not sure yet'}</dd></dl><hr><p>We suggest</p><p class="sug">${n}</p><p>${why}</p><a class="btn" href="/contact/">Send this order</a>`;
    try { sessionStorage.setItem('terroir-draft', `${n}. ${o.venue}, ${o.team.toLowerCase()} people. ${o.need}. ${o.focus.length ? o.focus.join(', ') : 'Disciplines not decided'}.`); } catch {}
  };
  f.onchange = () => { draw(); if (!still) { D.classList.remove('sway'); void D.offsetWidth; D.classList.add('sway'); } };
  f.onsubmit = e => e.preventDefault();
  D.addEventListener('click', e => { if (e.target.closest('a')) try { sessionStorage.setItem('terroir-order', sessionStorage.getItem('terroir-draft')); } catch {} });
  draw();
}
// TODO: post the form to a real endpoint. Nothing is sent yet.
export function startContact() {
  let o = null; try { o = sessionStorage.getItem('terroir-order'); } catch {}
  const b = $('#fromorder');
  b.hidden = !o;
  if (o) $('p', b).textContent = o;
  $('button', b).onclick = () => { b.hidden = true; try { sessionStorage.removeItem('terroir-order'); } catch {} };
  $('#cform').onsubmit = e => {
    e.preventDefault();
    const d = $('#done');
    $('h2', d).textContent = `Thank you, ${$('#cfname').value.trim()}`;
    $('p', d).textContent = 'On the live site this reaches the Terroir team. This is a prototype, so nothing was sent.';
    d.hidden = false; e.target.reset(); d.focus();
  };
}
