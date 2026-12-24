import {$, $$} from './lib.js';
import {fillPhotos} from './photos.js';
import {startFilms} from './film.js';

const page = $('main').id;
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#top').classList.toggle('open'));
$$('#nav a').forEach(a => { if (a.getAttribute('href') === location.pathname) a.setAttribute('aria-current', 'page'); });

if (page === 'home') {
  const [h, o, s] = await Promise.all([import('./home.js'), import('./order.js'), import('./stage.js')]);
  h.buildHome(); fillPhotos(); startFilms(); h.startHome(); h.startPour(); o.startOrder();
  const [three] = await Promise.all([import('three'), document.fonts.load('40px "Young Serif"')]);
  s.startStage(three);
} else {
  const p = await import('./pages.js');
  ({training: p.buildTraining, programs: p.buildPrograms, about: p.buildAbout, gallery: p.buildGallery})[page]?.();
  fillPhotos(); startFilms();
  if (page === 'contact') (await import('./order.js')).startContact();
}
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
