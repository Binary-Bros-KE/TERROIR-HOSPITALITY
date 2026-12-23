// Photo slots. Save an image in src/photos named after the slot's data-id
// (src/photos/promise-lodge.jpg) and it replaces the illustration. See PHOTOS.md.
import {$$} from './lib.js';
import {scene} from './scenes.js';

const files = import.meta.glob('./photos/*.{jpg,jpeg,png,webp,avif}', {eager: true, query: '?url', import: 'default'});
const PHOTOS = Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split('/').pop().replace(/\.\w+$/, ''), url]));

export function fillPhotos(root = document) {
  $$('.ph', root).forEach((f, n) => {
    const [kind, ratio, caption, tone] = f.dataset.p.split('|');
    const src = PHOTOS[f.dataset.id];
    if (src) {
      const img = new Image();
      img.alt = caption;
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
