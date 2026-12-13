import { prefersReducedMotion } from '@/lib/drift-row';

// Phones: the big screen opens fitted (the whole hub visible), pinch zooms in and out around the fingers, one finger moves it
// any way once zoomed, double tap zooms in on that spot or back out (his note 13 Dec). Our own gestures, not the browser's:
// iPhone page zoom would zoom the whole site, and its scroll locks each swipe to one direction, which felt jumpy (10 Dec).
// The image is laid out at desktop size (sharp when zoomed) and scaled down to fit with a transform.
const EDGE = 16;
// Room for the close button above the image once it is zoomed past the screen's height
const TOP = 72;
// How far past "fitted" a pinch can go: the hub's text reads like on a laptop at about 3×
const MAX_ZOOM = 4;
const DOUBLE_TAP_ZOOM = 2.5;
const DOUBLE_TAP_MS = 300;
const TAP_TRAVEL = 6;
const ZOOM_MS = 250;

type Point = { x: number; y: number };

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

// Returns a cleanup. `dragged` tells the backdrop click a gesture just happened, so lifting a finger after one doesn't close.
export function zoomPanOnPhone(box: HTMLElement, image: HTMLElement, dragged: { current: boolean }) {
  let fit = 1;
  let scale = 1;
  let x = 0;
  let y = 0;

  // Where the image may sit at this scale: centred on an axis where it is smaller than the screen, edges held otherwise
  const limits = (s: number) => {
    const axis = (size: number, room: number, start: number) =>
      size <= room - 2 * EDGE + 0.5 ? { min: (room - size) / 2, max: (room - size) / 2 } : { min: room - size - EDGE, max: start };
    return { x: axis(image.offsetWidth * s, box.clientWidth, EDGE), y: axis(image.offsetHeight * s, box.clientHeight, TOP) };
  };
  const place = (nx: number, ny: number, ns = scale) => {
    scale = clamp(ns, fit, fit * MAX_ZOOM);
    const { x: lx, y: ly } = limits(scale);
    x = clamp(nx, lx.min, lx.max);
    y = clamp(ny, ly.min, ly.max);
    image.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  };
  // Zoom to `ns`, keeping the screen point `at` over the same spot of the image
  const zoomAround = (at: Point, ns: number, from = { x, y, scale }) => {
    const s = clamp(ns, fit, fit * MAX_ZOOM);
    place(at.x - ((at.x - from.x) / from.scale) * s, at.y - ((at.y - from.y) / from.scale) * s, s);
  };
  const reset = () => {
    fit = Math.min((box.clientWidth - 2 * EDGE) / image.offsetWidth, (box.clientHeight - 2 * EDGE) / image.offsetHeight);
    place(0, 0, fit);
  };
  image.style.transformOrigin = '0 0';
  reset();

  let frame = 0;
  // Animated zoom for the double tap
  const animateZoom = (at: Point, to: number) => {
    const from = { x, y, scale };
    if (prefersReducedMotion()) return zoomAround(at, to, from);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ZOOM_MS);
      const eased = 1 - (1 - t) ** 3;
      zoomAround(at, from.scale + (to - from.scale) * eased, from);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  const pointers = new Map<number, Point>();
  let pinch: { dist: number; mid: Point; x: number; y: number; scale: number } | null = null;
  let last: { x: number; y: number; t: number } | null = null;
  let vx = 0;
  let vy = 0;
  let travel = 0;
  let lastTap: { at: Point; t: number } | null = null;

  const startPinch = () => {
    const [a, b] = [...pointers.values()];
    pinch = { dist: distance(a, b), mid: midpoint(a, b), x, y, scale };
  };
  const down = (e: PointerEvent) => {
    cancelAnimationFrame(frame);
    if (e.pointerType === 'mouse') e.preventDefault(); // a mouse would start the browser's own image drag and steal the pan
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      dragged.current = true;
      // Capture only for a gesture: a captured tap would send its click to the backdrop and close the screen (Android Chrome)
      pointers.forEach((_, id) => box.setPointerCapture(id));
      startPinch();
      last = null;
      return;
    }
    last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    vx = vy = travel = 0;
    dragged.current = false;
  };
  const move = (e: PointerEvent) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const mid = midpoint(a, b);
      const s = clamp((pinch.scale * distance(a, b)) / pinch.dist, fit, fit * MAX_ZOOM);
      // The image point that was under the fingers stays under them, and follows them as they move
      place(mid.x - ((pinch.mid.x - pinch.x) / pinch.scale) * s, mid.y - ((pinch.mid.y - pinch.y) / pinch.scale) * s, s);
      return;
    }
    if (!last) return;
    const dx = e.clientX - last.x;
    const dy = e.clientY - last.y;
    const dt = Math.max(1, e.timeStamp - last.t);
    vx = 0.8 * (dx / dt) + 0.2 * vx;
    vy = 0.8 * (dy / dt) + 0.2 * vy;
    travel += Math.abs(dx) + Math.abs(dy);
    if (travel > TAP_TRAVEL && !dragged.current) {
      dragged.current = true;
      box.setPointerCapture(e.pointerId);
    }
    last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    place(x + dx, y + dy);
  };
  const up = (e: PointerEvent) => {
    if (!pointers.delete(e.pointerId)) return;
    if (pinch) {
      // One finger left after a pinch: carry on moving with it, no glide
      pinch = null;
      const [rest] = [...pointers.entries()];
      last = rest ? { x: rest[1].x, y: rest[1].y, t: e.timeStamp } : null;
      vx = vy = 0;
      return;
    }
    if (!last) return;
    last = null;
    const at = { x: e.clientX, y: e.clientY };
    if (e.type === 'pointerup' && travel <= TAP_TRAVEL && e.target === image) {
      if (lastTap && e.timeStamp - lastTap.t < DOUBLE_TAP_MS && distance(lastTap.at, at) < 30) {
        lastTap = null;
        dragged.current = true;
        animateZoom(at, scale > fit * 1.05 ? fit : fit * DOUBLE_TAP_ZOOM);
        return;
      }
      lastTap = { at, t: e.timeStamp };
      return;
    }
    if (prefersReducedMotion()) return;
    vx = clamp(vx, -2.5, 2.5);
    vy = clamp(vy, -2.5, 2.5);
    let t = performance.now();
    const glide = (now: number) => {
      const dt = now - t;
      t = now;
      place(x + vx * dt, y + vy * dt);
      const decay = Math.pow(0.995, dt);
      vx *= decay;
      vy *= decay;
      if (Math.abs(vx) + Math.abs(vy) > 0.02) frame = requestAnimationFrame(glide);
    };
    frame = requestAnimationFrame(glide);
  };

  box.addEventListener('pointerdown', down);
  box.addEventListener('pointermove', move);
  box.addEventListener('pointerup', up);
  box.addEventListener('pointercancel', up);
  window.addEventListener('resize', reset);
  return () => {
    cancelAnimationFrame(frame);
    box.removeEventListener('pointerdown', down);
    box.removeEventListener('pointermove', move);
    box.removeEventListener('pointerup', up);
    box.removeEventListener('pointercancel', up);
    window.removeEventListener('resize', reset);
    image.style.transform = '';
    image.style.transformOrigin = '';
  };
}
