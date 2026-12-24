// Short muted clips from src/media. <video data-v="name" data-loop> plays while on screen;
// without data-loop it waits for the visitor to press play. Loops stay still under reduced motion.
import {$$, still} from './lib.js';

const MEDIA = Object.fromEntries(Object.entries(import.meta.glob('./media/*.{mp4,webp}', {eager: true, query: '?url', import: 'default'})).map(([p, url]) => [p.split('/').pop(), url]));

export function startFilms() {
  const loops = $$('video[data-loop]'), shown = new Set();
  const run = v => { if (!still && shown.has(v)) v.play().catch(() => {}); else v.pause(); };
  // only visible clips are fetched, so a phone loads one hero clip, not three
  const load = () => $$('video[data-v]').forEach(v => {
    if (v.src || !v.offsetWidth) return;
    v.poster = MEDIA[v.dataset.v + '.webp'];
    v.src = MEDIA[v.dataset.v + '.mp4'];
    if (v.dataset.loop != null) run(v);
  });
  const io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? shown.add(e.target) : shown.delete(e.target); run(e.target); }));
  loops.forEach(v => { v.muted = true; io.observe(v); });
  load();
  addEventListener('resize', load);
}
