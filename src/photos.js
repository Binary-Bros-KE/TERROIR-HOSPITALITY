// Photo slots. A slot shows the photo picked for it in USE below, or a file in
// src/photos named after the slot's data-id (src/photos/promise-lodge.jpg). See PHOTOS.md.
import {$$} from './lib.js';
import {scene} from './scenes.js';
import {GALLERY} from './data/content.js';

const urls = g => Object.fromEntries(Object.entries(g).map(([p, url]) => [p.split('/').pop().replace(/\.\w+$/, ''), url]));
export const PHOTOS = urls(import.meta.glob('./photos/*.{jpg,jpeg,png,webp,avif}', {eager: true, query: '?url', import: 'default'}));
export const THUMBS = urls(import.meta.glob('./photos/thumbs/*.webp', {eager: true, query: '?url', import: 'default'}));
const ALT = Object.fromEntries(GALLERY.map(g => [g[0], g[4]]));

const USE = {
  'promise-trainer': 'coffee-cupping', 'promise-lodge': 'service-team-bar', 'promise-bar': 'sparkling-talk',
  'program-1': 'hotel-cafe-team', 'program-2': 'bar-session-night', 'program-3': 'manager-briefing', 'program-4': 'coffee-meeting-room',
  'who-1': 'barista-class', 'who-2': 'coffee-origins-hall', 'who-3': 'zero-proof-drinks', 'who-4': 'wine-pour', 'who-5': 'coffee-brew-chart', 'who-6': 'hotel-cafe-siphon',
  'moment-1': 'sparkling-on-ice', 'moment-2': 'tasting-laughter', 'moment-3': 'wine-toast-close',
  'train-wine': 'wine-presenting', 'train-coffee': 'coffee-cupping', 'train-mixology': 'bar-session-night', 'train-hospitality': 'barista-class-table', 'train-leadership': 'manager-briefing',
  'programs-1': 'hotel-cafe-team', 'programs-2': 'wine-showcase-group', 'programs-3': 'manager-briefing', 'programs-4': 'coffee-brew-chart', 'programs-5': 'zero-proof-drinks',
  'about-session': 'wine-toast', 'about-hall': 'coffee-origins-hall', 'contact-welcome': 'wine-showcase-group',
};

export function fillPhotos(root = document) {
  $$('.ph', root).forEach((f, n) => {
    const [kind, ratio, caption, tone] = f.dataset.p.split('|');
    const name = PHOTOS[f.dataset.id] ? f.dataset.id : USE[f.dataset.id], src = PHOTOS[name];
    if (src) {
      const img = new Image();
      img.alt = ALT[name] || caption;
      img.decoding = 'async';
      if (n > 1) img.loading = 'lazy';
      img.src = src;
      f.replaceChildren(img);
      return;
    }
    const [a, b] = ratio.split(':');
    f.innerHTML = scene(kind, 500 * a / b, tone, n) + `<figcaption>Photo ${ratio}: ${caption}</figcaption>`;
  });
}
