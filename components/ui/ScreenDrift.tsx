'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SCREEN_DRAG_HINT, SYSTEM_SCREENS } from '@/lib/content';
import { prefersReducedMotion, useDriftRow } from '@/lib/drift-row';
import { CloseIcon, ZoomIcon } from '@/components/ui/UiIcons';

const longSrc = (id: string) => `/images/what-you-get/long-${id}.jpg`;
const fullSrc = (id: string) => `/images/what-you-get/full-${id}.jpg`;

// Operating System tab: the long system screens drift right to left. The row's padding (cancelled by a negative margin) leaves room for the hover zoom, so its edges aren't clipped (his note 10 Dec). Phones: one whole screen at a time, never cropped;
// only the centred one shows (neighbours hidden: their slivers read as cropped lines, his note 10 Dec), no glow behind, and only "Tap to open" sits under it (hub name dropped, his note 10 Dec). Hover pauses (mouse), drag scrolls,
// click / tap / Enter opens the screen big. The list is rendered twice so the drift loops without a jump.
export function ScreenDrift() {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  // The row freezes while a screen is open, so closing returns to the same screen (his note 10 Dec)
  const openRef = useRef(false);
  const openScreen = useCallback((index: number) => {
    openRef.current = true;
    setOpen(index);
  }, []);
  // Stable on purpose: the drift re-renders this row every time the active screen changes, and a new onClose would restart the
  // lightbox's effect, snapping the big screen back to its start mid-drag (his note 10 Dec: "impossible to move").
  const closeScreen = useCallback(() => {
    openRef.current = false;
    setOpen(null);
  }, []);
  useDriftRow(rowRef, trackRef, openScreen, setActive, openRef);

  return (
    <div className="flex h-full flex-col justify-center gap-6">
      <div
        ref={rowRef}
        className="group/row -my-4 flex flex-none cursor-grab touch-pan-y items-center overflow-clip py-4 select-none lg:-my-6 lg:py-6 data-dragging:cursor-grabbing motion-reduce:cursor-auto motion-reduce:overflow-x-auto"
      >
        <div ref={trackRef} className="flex w-max gap-2 px-4 will-change-transform lg:gap-6 lg:px-6">
          {[0, 1].map((copy) =>
            SYSTEM_SCREENS.map((screen, index) => (
              <button
                key={`${copy}-${screen.id}`}
                type="button"
                data-screen={index}
                aria-hidden={copy === 1 || undefined}
                tabIndex={copy === 1 ? -1 : 0}
                aria-label={`Open the ${screen.name} hub full size`}
                onClick={(e) => (e.detail === 0 || prefersReducedMotion()) && openScreen(index)}
                className="group/screen relative aspect-[651/900] w-[calc(100vw-4.5rem)] flex-none max-lg:motion-safe:not-data-active:pointer-events-none max-lg:motion-safe:not-data-active:opacity-0 lg:h-[35.9375rem] lg:w-auto cursor-zoom-in overflow-hidden rounded-xl border-[0.09375rem] border-white/28 bg-slate shadow-screen transition group-hover/row:opacity-50 group-data-dragging/row:opacity-100 hover:z-10 hover:scale-107 hover:border-white/55 hover:opacity-100! hover:shadow-screen-hover group-data-dragging/row:hover:scale-100 duration-700 lg:duration-300 focus-visible:outline-2 focus-visible:outline-primary-bright"
              >
                <Image src={longSrc(screen.id)} alt={copy === 1 ? '' : `${screen.name} hub, full page`} fill sizes="(min-width: 1024px) 26rem, 32rem" quality={85} draggable={false} className="object-cover" />
                <span className="absolute right-2.5 bottom-2.5 flex items-center max-lg:hidden gap-1.5 rounded-full bg-ink/85 px-2.5 py-1.5 text-small font-semibold text-white opacity-0 transition-opacity group-hover/screen:opacity-100">
                  <ZoomIcon className="size-3.5" />
                  Click to open
                </span>
              </button>
            )),
          )}
        </div>
      </div>
      <div className="flex flex-col items-center gap-3 lg:hidden" aria-hidden="true">
        <p className="flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-1 text-small font-medium text-white/80">
          <ZoomIcon className="size-3" />
          Tap to open
        </p>
        <span className="flex gap-1.5">
          {SYSTEM_SCREENS.map((screen, index) => (
            <span key={screen.id} className={`h-1.5 rounded-full transition-all duration-500 ${index === active ? 'w-5 bg-white' : 'w-1.5 bg-white/30'}`} />
          ))}
        </span>
      </div>
      {open !== null && <ScreenLightbox index={open} onClose={closeScreen} />}
    </div>
  );
}

// Desktop: the whole screen fits the width, scroll down to read. Phones (his note 10 Dec): it opens at desktop size (62.5rem wide), so the
// text reads like on a laptop; drag any way to explore, it opens where the hub's content starts (phoneStart), and the X stays in the corner.
// The drag is our own (panOnPhone), not the browser's scroll: iPhone scroll locks each swipe to one direction, which felt jumpy (his note 10 Dec).
function ScreenLightbox({ index, onClose }: { index: number; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dragged = useRef(false);
  const screen = SYSTEM_SCREENS[index];

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const stopPan = window.matchMedia('(max-width: 63.99rem)').matches && scrollRef.current && imageRef.current ? panOnPhone(scrollRef.current, imageRef.current, screen.phoneStart, dragged) : undefined;
    return () => {
      stopPan?.();
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      before?.focus();
    };
  }, [onClose, screen]);

  return (
    <div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${screen.name} hub`}
      onClick={(e) => e.target === e.currentTarget && !dragged.current && onClose()}
      className="fixed inset-0 z-100 animate-panel-in overflow-auto overscroll-contain max-lg:touch-none max-lg:overflow-hidden bg-ink/90 lg:flex lg:justify-center lg:overflow-x-hidden lg:px-4 lg:py-14"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="fixed top-3.5 right-4 z-10 grid size-11 place-items-center rounded-full bg-card text-foreground shadow-panel-lg focus-visible:outline-2 focus-visible:outline-primary"
      >
        <CloseIcon className="size-5" />
      </button>
      <Image
        ref={imageRef}
        src={fullSrc(screen.id)}
        alt={`${screen.name} hub, full page`}
        width={2650}
        height={3662}
        sizes="62.5rem"
        quality={85}
        draggable={false}
        className="block h-auto w-250 max-w-none will-change-transform max-lg:absolute max-lg:top-0 max-lg:left-0 rounded-2xl border-[0.09375rem] border-white/28 lg:m-0 lg:w-full lg:max-w-250 lg:self-start"
      />
      <p
        aria-hidden="true"
        className="pointer-events-none fixed bottom-6 left-1/2 flex -translate-x-1/2 animate-hint-out items-center gap-1.5 rounded-full bg-card px-4 py-2 text-small font-semibold text-foreground shadow-panel-lg lg:hidden"
      >
        {SCREEN_DRAG_HINT}
      </p>
    </div>
  );
}

// Phones: the big screen follows the finger in any direction and glides to a stop on release, held inside the screen's edges.
// Returns a cleanup. `dragged` tells the backdrop click a drag just happened, so lifting a finger after a drag doesn't close.
function panOnPhone(box: HTMLElement, image: HTMLElement, start: readonly [number, number], dragged: { current: boolean }) {
  const pad = 16;
  const top = 72;
  const bounds = () => ({
    minX: Math.min(pad, box.clientWidth - image.offsetWidth - pad),
    minY: Math.min(top, box.clientHeight - image.offsetHeight - pad),
  });
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
  let x = 0;
  let y = 0;
  const place = (nx: number, ny: number) => {
    const { minX, minY } = bounds();
    x = clamp(nx, minX, pad);
    y = clamp(ny, minY, top);
    image.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  place(pad - start[0] * image.offsetWidth, top - start[1] * image.offsetHeight);

  let last: { x: number; y: number; t: number } | null = null;
  let vx = 0;
  let vy = 0;
  let travel = 0;
  let frame = 0;
  const down = (e: PointerEvent) => {
    cancelAnimationFrame(frame);
    if (e.pointerType === 'mouse') e.preventDefault(); // a mouse would start the browser's own image drag and steal the pan
    last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    vx = vy = travel = 0;
    dragged.current = false;
  };
  const move = (e: PointerEvent) => {
    if (!last) return;
    const dx = e.clientX - last.x;
    const dy = e.clientY - last.y;
    const dt = Math.max(1, e.timeStamp - last.t);
    vx = 0.8 * (dx / dt) + 0.2 * vx;
    vy = 0.8 * (dy / dt) + 0.2 * vy;
    travel += Math.abs(dx) + Math.abs(dy);
    // Capture only once it is a drag: a captured tap would send its click to the backdrop and close the screen (Android Chrome)
    if (travel > 6 && !dragged.current) {
      dragged.current = true;
      box.setPointerCapture(e.pointerId);
    }
    last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    place(x + dx, y + dy);
  };
  const up = () => {
    if (!last) return;
    last = null;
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
  return () => {
    cancelAnimationFrame(frame);
    box.removeEventListener('pointerdown', down);
    box.removeEventListener('pointermove', move);
    box.removeEventListener('pointerup', up);
    box.removeEventListener('pointercancel', up);
    image.style.transform = '';
  };
}
