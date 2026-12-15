'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SCREEN_DRAG_HINT, SYSTEM_SCREENS } from '@/lib/content';
import { prefersReducedMotion, useDriftRow } from '@/lib/drift-row';
import { zoomPanOnPhone } from '@/lib/zoom-pan';
import { CloseIcon, ZoomIcon } from '@/components/ui/UiIcons';

const longSrc = (id: string) => `/images/what-you-get/long-${id}.jpg`;
const fullSrc = (id: string) => `/images/what-you-get/full-${id}.jpg`;

// Operating System tab: the long system screens drift right to left. The row's padding (cancelled by a negative margin) leaves room for the hover zoom, so its edges aren't clipped (his note 10 Dec). Phones: one whole screen at a time, never cropped;
// only the centred one shows at rest (neighbours hidden: their slivers read as cropped lines, his note 10 Dec; they show while the row moves, so a swipe never reveals an empty half, 13 Dec), no glow behind, and only "Tap to open" sits under it (hub name dropped, his note 10 Dec). Hover pauses (mouse), drag scrolls,
// click / tap / Enter opens the screen big. The list is rendered twice so the drift loops without a jump. Tablets: the screen is capped at 24rem wide so it fits the frame whole (15 Dec).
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
                className="group/screen relative aspect-[651/900] w-[min(calc(100vw-4.5rem),24rem)] flex-none max-lg:motion-safe:not-data-active:pointer-events-none max-lg:motion-safe:not-data-active:opacity-0 max-lg:group-data-moving/row:opacity-100! max-lg:group-data-moving/row:duration-0 lg:h-[35.9375rem] lg:w-auto cursor-zoom-in overflow-hidden rounded-xl border-[0.09375rem] border-white/28 bg-slate shadow-screen transition group-hover/row:opacity-50 group-data-dragging/row:opacity-100 hover:z-10 hover:scale-107 hover:border-white/55 hover:opacity-100! hover:shadow-screen-hover group-data-dragging/row:hover:scale-100 duration-300 focus-visible:outline-2 focus-visible:outline-primary-bright"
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

// Desktop: the whole screen fits the width, scroll down to read. Phones (his note 13 Dec): it opens fitted, the whole hub visible,
// pinch to zoom in and out, drag to move once zoomed (lib/zoom-pan); the X stays in the corner.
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
    // Focus moves without scrolling: the small screen is often half off-screen, and a plain focus() jumped the page to it (Tati's note 15 Dec)
    closeRef.current?.focus({ preventScroll: true });
    const stopPan = window.matchMedia('(max-width: 63.99rem)').matches && scrollRef.current && imageRef.current ? zoomPanOnPhone(scrollRef.current, imageRef.current, dragged) : undefined;
    return () => {
      stopPan?.();
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      before?.focus({ preventScroll: true });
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
