'use client';

import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { ClickIcon } from '@/components/ui/UiIcons';
import { type CalendarTone, WeekCalendar } from '@/components/ui/WeekCalendar';

type KeyItem = { readonly tone: CalendarTone; readonly text: string; readonly shortText: string };

// Pill colours: filled while its colour shows in the week, grey once another colour is picked.
const PILL_TONES: Partial<Record<CalendarTone, string>> = {
  blue: 'border-primary bg-primary-soft',
  yellow: 'border-warning bg-warning-soft',
  green: 'border-success bg-success-soft',
};

// The thick bottom border makes every key button look pressable; a picked pill sinks into it (11 Dec, his option E).
// The two bottom widths never sit on one button together, so the picked one really drops to the thin edge.
const PILL_BASE = 'border-2 motion-safe:transition-all';
const RAISED = 'border-b-4';
const PRESSED = 'translate-y-0.5 border-b-2';

const ICON_SIZE = 'h-4 w-4';

// Tablet and desktop: big pills above the calendar. Phones: a row of 3 short buttons inside the card (10 Dec, his option E).
const PILL_SIZE = 'rounded-full px-3.5 py-1.5 gap-2 text-body';
const KEY_SIZES = {
  pill: PILL_SIZE,
  phone: 'justify-center rounded-xl px-1 py-2.5 gap-1.5 whitespace-nowrap text-small',
} as const;

// "Show all": a solid dark pill. Desktop: same size as the colour pills, at the end of their row. Phones: small, in the calendar's toolbar.
// It fades and shrinks in and out (11 Dec: the instant pop felt odd).
const SHOW_ALL_SIZES = {
  pill: PILL_SIZE,
  phone: 'rounded-full px-3 py-1 gap-1.5 text-small',
} as const;

type ColourKeyCalendarProps = {
  colourKey: readonly KeyItem[];
  showAllLabel: string;
  calendar: ComponentProps<typeof WeekCalendar>;
};

// The week shows all its colours first. Clicking a colour keeps only that colour in the week;
// clicking it again, "Show all", a click anywhere outside the key and the week, or Esc brings the whole week back.
// The click icons nudge in a stagger so the buttons read as clickable (black on the colour pills, white on Show all).
export function ColourKeyCalendar({ colourKey, showAllLabel, calendar }: ColourKeyCalendarProps) {
  const [picked, setPicked] = useState<CalendarTone | null>(null);
  const keyAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (picked === null) return;
    // click, not pointerdown: a finger starting a scroll on a phone must not reset the week
    const resetOnOutsideClick = (event: MouseEvent) => {
      if (!keyAreaRef.current?.contains(event.target as Node)) setPicked(null);
    };
    // Esc that another part of the page already handled (a dialog, a field) leaves the week as it is
    const resetOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) setPicked(null);
    };
    document.addEventListener('click', resetOnOutsideClick);
    document.addEventListener('keydown', resetOnEscape);
    return () => {
      document.removeEventListener('click', resetOnOutsideClick);
      document.removeEventListener('keydown', resetOnEscape);
    };
  }, [picked]);

  const nudge = (i: number) => ({
    className: 'block shrink-0 motion-safe:animate-click-nudge',
    style: { animationDelay: `${i * 0.2}s` },
  });

  // After "Show all" hides itself, focus moves to the first colour button that's on screen, so keyboard users keep their place
  const showAll = () => {
    setPicked(null);
    const keys = keyAreaRef.current?.querySelectorAll<HTMLButtonElement>('button[aria-pressed]') ?? [];
    Array.from(keys).find((key) => key.offsetParent !== null)?.focus();
  };

  const keyButtons = (size: keyof typeof KEY_SIZES) =>
    colourKey.map(({ tone, text, shortText }, i) => {
      const out = picked !== null && picked !== tone;
      return (
        <button
          key={tone}
          type="button"
          aria-pressed={picked === tone}
          onClick={() => {
            setPicked(picked === tone ? null : tone);
          }}
          className={`flex cursor-pointer items-center font-semibold hover:brightness-97 ${PILL_BASE} motion-safe:duration-200 ${KEY_SIZES[size]} ${picked === tone ? PRESSED : RAISED} ${out ? 'border-border bg-card text-subtle' : `text-foreground ${PILL_TONES[tone]}`}`}
        >
          <span {...nudge(i)}>
            <ClickIcon className={`${ICON_SIZE} ${out ? 'text-subtle' : 'text-foreground'}`} />
          </span>
          {size === 'phone' ? shortText : text}
        </button>
      );
    });

  // Always in place (faded out until a colour is picked) so nothing around it shifts
  const showAllButton = (size: keyof typeof SHOW_ALL_SIZES) => (
    <button
      type="button"
      onClick={showAll}
      aria-hidden={!picked}
      tabIndex={picked ? 0 : -1}
      className={`flex shrink-0 cursor-pointer items-center border-foreground bg-foreground font-semibold text-card shadow-card hover:bg-muted motion-safe:duration-300 ${PILL_BASE} ${RAISED} ${SHOW_ALL_SIZES[size]} ${picked ? '' : 'pointer-events-none scale-90 opacity-0'}`}
    >
      <span {...nudge(colourKey.length)}>
        <ClickIcon className={ICON_SIZE} />
      </span>
      {showAllLabel}
    </button>
  );

  return (
    <div ref={keyAreaRef}>
      <div className="mt-8 hidden flex-wrap items-center gap-3 md:flex lg:mt-12 lg:justify-center">
        {keyButtons('pill')}
        {showAllButton('pill')}
      </div>

      <div className="mt-8 md:mt-4 lg:mx-auto lg:mt-6 lg:w-(--media-width)">
        <WeekCalendar
          {...calendar}
          visibleTone={picked}
          phoneTopRow={<div className="grid grid-cols-3 gap-1.5">{keyButtons('phone')}</div>}
          toolbarAction={<div className="md:hidden">{showAllButton('phone')}</div>}
        />
      </div>
    </div>
  );
}
