'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CONNECT_CARDS } from '@/lib/content';
import { ConnectArrow, ConnectDetail, ConnectLink, ConnectTile } from '@/components/ui/ConnectCards';

const CLOSE_MS = 300;

// Power of both tab (component name kept from "Connect the two"): 3 tiles on the dark stage, Operating System and AI Brain joined by
// the link node, each feeding down into Combine both. Each tile has a blue Open button; the card opens over the dimmed diagram,
// centred, one size for all three (option A, 10 Dec). The X, a tap on the dimmed diagram or Esc closes it
export function ConnectTheTwo() {
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const close = useRef<HTMLButtonElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);

  const show = (index: number) => {
    clearTimeout(timer.current);
    setCurrent(index);
    setOpen(true);
  };

  const shut = useCallback(() => {
    setOpen(false);
    timer.current = setTimeout(() => tiles.current[current]?.focus({ preventScroll: true }), CLOSE_MS);
  }, [current]);

  // Open: focus the close button, Esc closes
  useEffect(() => {
    if (!open) return;
    close.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && shut();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, shut]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const [team, ai, both] = CONNECT_CARDS;

  return (
    <div className="relative grid h-full place-items-center p-3 lg:p-0">
      <div inert={open} className="grid w-full grid-rows-[15.5rem_3rem_12rem] lg:w-[55rem] lg:grid-rows-[15.5rem_3.25rem_12.5rem]">
        <div className="relative grid grid-cols-2 gap-3 lg:gap-32">
          <ConnectTile card={team} index={0} onOpen={show} ref={(el) => { tiles.current[0] = el; }} />
          <ConnectTile card={ai} index={1} onOpen={show} ref={(el) => { tiles.current[1] = el; }} />
          <ConnectLink />
        </div>
        <div className="grid lg:grid-cols-2 lg:gap-32">
          <ConnectArrow />
          <ConnectArrow className="hidden lg:flex" />
        </div>
        <ConnectTile card={both} index={2} onOpen={show} ref={(el) => { tiles.current[2] = el; }} />
      </div>

      {/* The dimmed diagram behind the open card; a tap on it closes */}
      <div aria-hidden="true" onClick={shut} className={`absolute inset-0 z-10 bg-ink/72 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />

      {/* All three cards sit in one grid cell, so the box is always the tallest one; only the current one shows */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={CONNECT_CARDS[current].title}
        inert={!open}
        className={`absolute z-20 grid w-[calc(100%-1.5rem)] rounded-2xl bg-card px-4 py-5 transition duration-300 ease-out motion-reduce:transition-none lg:w-[32.5rem] lg:rounded-3xl lg:px-8 lg:py-8 ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-92 opacity-0'}`}
      >
        {CONNECT_CARDS.map((card, index) => (
          <div key={card.title} inert={index !== current} className={`col-start-1 row-start-1 ${index === current ? '' : 'invisible'}`}>
            <ConnectDetail card={card} onClose={shut} ref={index === current ? close : undefined} />
          </div>
        ))}
      </div>
    </div>
  );
}
