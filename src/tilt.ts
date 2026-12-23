import type { PointerEvent } from 'react';

const set = (el: HTMLElement, x: number, y: number) => {
  el.style.setProperty('--tx', x.toFixed(3));
  el.style.setProperty('--ty', y.toFixed(3));
};

/** Spread on an element with the `tilt` class: it leans toward the mouse and catches the light. */
export const tilt = {
  onPointerMove: (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    set(e.currentTarget, ((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1);
  },
  onPointerLeave: (e: PointerEvent<HTMLElement>) => set(e.currentTarget, 0, 0),
};
