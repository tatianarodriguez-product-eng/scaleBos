import { type RefObject, useEffect } from 'react';

// Desktop: seconds one screen takes to pass (11s on 9 Dec, faster on his note 10 Dec)
const SECONDS_PER_SCREEN = 8;
// Phones: one screen at a time. It holds centred, then the row slides fast to the next; left and right only (10 Dec)
const STEP_SLIDE_AT_MS = 2600;
const STEP_SLIDE_MS = 600;
const SNAP_MS = 350;
const DESKTOP = '(min-width: 1024px)';
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
// Pointer movement before a press counts as a drag, not a tap
const DRAG_THRESHOLD = 4;
// Phones: a swipe this long (px) goes to the next or previous screen, whatever its length (13 Dec: short swipes used to snap back)
const SWIPE_MIN = 40;
// Touch: wait this long after a drag before drifting again
const TOUCH_RESUME_MS = 2000;
// Start loading every screen when the row is this close to the screen
const PRELOAD_MARGIN = '100% 0px';

// The drift (and its tap handling) is off for visitors who prefer reduced motion
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Moves the track right to left forever (the track holds the screens twice, so it loops without a jump).
// Desktop drifts at a steady speed; phones step one centred screen at a time: data-active marks the centred screen
// (onActive gets its index) and the next one turns active as the slide starts. Every slide aims at a screen's centre,
// so a resize or rotation never leaves a screen off-centre.
// Starts with the first screen centred, pauses while a mouse is over it, can be dragged (phones snap to the nearest
// screen), and calls onTap with the tapped screen's index. Does nothing when the visitor prefers reduced motion.
// While pausedRef is true (a screen is open big) the row freezes where it is, so closing lands on the same screen (his note 10 Dec).
export function useDriftRow(
  rowRef: RefObject<HTMLDivElement | null>,
  trackRef: RefObject<HTMLDivElement | null>,
  onTap: (index: number) => void,
  onActive?: (index: number) => void,
  pausedRef?: RefObject<boolean>,
) {
  useEffect(() => {
    const row = rowRef.current;
    const track = trackRef.current;
    if (!row || !track || prefersReducedMotion()) return;

    const items = Array.from(track.children) as HTMLElement[];
    // Lazy images only load as each screen slides into view, so screens (worst: the CEO copy after the last screen)
    // arrived as empty cards on phones. Load them all once the row comes near the screen (his note 15 Dec).
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      track.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
      preload.disconnect();
    }, { rootMargin: PRELOAD_MARGIN });
    preload.observe(row);
    const loopWidth = () => items[items.length / 2].offsetLeft - items[0].offsetLeft;
    const step = () => items[1].offsetLeft - items[0].offsetLeft;
    const speed = () => step() / SECONDS_PER_SCREEN;
    const desktop = matchMedia(DESKTOP);
    const centreOf = (i: number) => items[i].offsetLeft + items[i].offsetWidth / 2 - row.clientWidth / 2;
    const nearest = () => {
      const i = Math.round((pos - centreOf(0)) / step());
      return ((i % items.length) + items.length) % items.length;
    };
    let pos = 0;
    const wrap = () => {
      const w = loopWidth();
      pos = ((pos % w) + w) % w;
    };
    pos = items[0].offsetLeft + items[0].offsetWidth / 2 - row.clientWidth / 2;
    wrap();

    let last = performance.now();
    let hover = false;
    let resumeAt = 0;
    let drag: { x: number; y: number; start: number; from: number; id: number; moved: boolean } | null = null;
    let raf = 0;
    let pausedAt = 0;
    // Phones: when the current hold started, and the slide in progress (from, to, start time, length)
    let holdFrom = performance.now();
    let slide: { from: number; to: number; at: number; ms: number } | null = null;
    let active: HTMLElement | null = null;
    const activate = (el: HTMLElement | null) => {
      if (active === el) return;
      if (active) delete active.dataset.active;
      active = el;
      if (el) {
        el.dataset.active = 'true';
        onActive?.(Number(el.dataset.screen));
      }
    };

    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = true; };
    const leave = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = false; };
    const down = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY, start: pos, from: nearest(), id: e.pointerId, moved: false }; };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      // A mostly vertical swipe is the page scrolling: leave the row where it is
      if (!drag.moved && Math.abs(dy) > DRAG_THRESHOLD && Math.abs(dy) > Math.abs(dx)) {
        drag = null;
        return;
      }
      if (!drag.moved && Math.abs(dx) > DRAG_THRESHOLD) {
        drag.moved = true;
        row.setPointerCapture(e.pointerId);
        row.dataset.dragging = 'true';
      }
      if (drag.moved) {
        pos = drag.start - dx;
        wrap();
      }
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const tapped = !drag.moved && e.type === 'pointerup';
      const swiped = e.clientX - drag.x;
      const from = drag.from;
      drag = null;
      delete row.dataset.dragging;
      const now = performance.now();
      resumeAt = now + (e.pointerType === 'mouse' ? 0 : TOUCH_RESUME_MS);
      if (!desktop.matches && !tapped) {
        // Snap to the next or previous screen in the swipe's direction (the nearest one for a short drag); the next step starts after the resume wait
        const to = Math.abs(swiped) >= SWIPE_MIN ? (from + (swiped < 0 ? 1 : -1) + items.length) % items.length : nearest();
        const w = loopWidth();
        const target = pos + ((((centreOf(to) - pos + w / 2) % w) + w) % w) - w / 2;
        activate(items[to]);
        slide = { from: pos, to: target, at: now, ms: SNAP_MS };
        holdFrom = resumeAt;
      }
      const screen = (e.target as HTMLElement).closest<HTMLElement>('[data-screen]');
      if (tapped && screen) onTap(Number(screen.dataset.screen));
    };
    const frame = (now: number) => {
      if (pausedRef?.current) {
        pausedAt ||= now;
        raf = requestAnimationFrame(frame);
        return;
      }
      if (pausedAt) {
        // Back from the open screen: finish any slide from where it froze, and give the screen a full hold before moving on
        const away = now - pausedAt;
        if (slide) slide.at += away;
        else holdFrom = now;
        resumeAt += away;
        pausedAt = 0;
        last = now;
      }
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (desktop.matches) {
        slide = null;
        activate(null);
        if (!hover && !drag && now >= resumeAt) {
          pos += speed() * dt;
          wrap();
        }
      } else if (drag) {
        slide = null;
        activate(items[nearest()]);
      } else if (slide) {
        const t = Math.min(1, (now - slide.at) / slide.ms);
        pos = slide.from + (slide.to - slide.from) * easeInOut(t);
        if (t === 1) {
          slide = null;
          wrap();
          // The wrap can swap the second copy of a screen for the first: mark the one now in view, or it fades out for a moment (his note 15 Dec)
          activate(items[nearest()]);
          holdFrom = Math.max(now, holdFrom);
        }
      } else if (now >= resumeAt && now >= holdFrom) {
        const i = nearest();
        const off = centreOf(i) - pos;
        activate(items[i]);
        if (Math.abs(off) > 1) {
          // Off-centre after a resize: glide back to the centre first
          slide = { from: pos, to: pos + off, at: now, ms: SNAP_MS };
        } else if (now - holdFrom >= STEP_SLIDE_AT_MS) {
          slide = { from: pos, to: pos + off + step(), at: now, ms: STEP_SLIDE_MS };
          activate(items[(i + 1) % items.length]);
          holdFrom = now + STEP_SLIDE_MS;
        }
      }
      // Phones: neighbours show only while the row moves (at rest their slivers read as cropped lines, his note 10 Dec)
      if (!desktop.matches && (drag?.moved || slide)) row.dataset.moving = 'true';
      else delete row.dataset.moving;
      track.style.transform = `translateX(${-pos}px)`;
      raf = requestAnimationFrame(frame);
    };

    row.addEventListener('pointerenter', enter);
    row.addEventListener('pointerleave', leave);
    row.addEventListener('pointerdown', down);
    row.addEventListener('pointermove', move);
    row.addEventListener('pointerup', up);
    row.addEventListener('pointercancel', up);
    raf = requestAnimationFrame(frame);
    return () => {
      preload.disconnect();
      cancelAnimationFrame(raf);
      activate(null);
      row.removeEventListener('pointerenter', enter);
      row.removeEventListener('pointerleave', leave);
      row.removeEventListener('pointerdown', down);
      row.removeEventListener('pointermove', move);
      row.removeEventListener('pointerup', up);
      row.removeEventListener('pointercancel', up);
    };
  }, [rowRef, trackRef, onTap, onActive, pausedRef]);
}
