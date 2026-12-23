export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const COL = {wine: '#7A1733', coffee: '#5B3526', orange: '#CF4520', brass: '#DDA83A', green: '#17443B', ink: '#17120F'};
