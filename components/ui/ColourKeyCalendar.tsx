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

// The ring that leaves a key button when its icon clicks, in the button's own colour (read by the key-ring keyframes).
const RING_TONES: Partial<Record<CalendarTone, string>> = {
  blue: '[--key-ring:var(--primary)]',
  yellow: '[--key-ring:var(--warning)]',
  green: '[--key-ring:var(--success)]',
};

// Each key button starts this long after the one before it: a third of the 2.1s loop, so the beat stays even.
const KEY_STAGGER_SECONDS = 0.7;

// The thick bottom border makes every key button look pressable; a picked pill sinks into it (11 Dec, his option E).
// The two bottom widths never sit on one button together, so the picked one really drops to the thin edge.
const PILL_BASE = 'border-2 motion-safe:transition-all';
const RAISED = 'border-b-4';
const PRESSED = 'translate-y-0.5 border-b-2';

const ICON_SIZE = 'h-4 w-4';

// Tablet and desktop: big pills above the calendar. Phones: a row of 3 short buttons inside the card (10 Dec, his option E).
const KEY_SIZES = {
  pill: 'rounded-full px-3.5 py-1.5 gap-2 text-body',
  phone: 'justify-center rounded-xl px-1 py-2.5 gap-1.5 whitespace-nowrap text-small',
} as const;

// "Show all": a small solid dark pill in the calendar's toolbar beside "Week", on every screen (12 Dec: desktop now matches phones).
// It fades and shrinks in and out (11 Dec: the instant pop felt odd).
const SHOW_ALL_SIZE = 'rounded-full px-3 py-1 gap-1.5 text-small';

// Focus the first colour button that's on screen, so keyboard users keep their place once "Show all" hides itself.
// preventScroll: on desktop the pills sit above the card, so focusing them must not jump the page up.
function focusFirstKey(keyArea: HTMLElement | null) {
  const keys = keyArea?.querySelectorAll<HTMLButtonElement>('button[aria-pressed]') ?? [];
  Array.from(keys)
    .find((key) => key.offsetParent !== null)
    ?.focus({ preventScroll: true });
}

type ColourKeyCalendarProps = {
  colourKey: readonly KeyItem[];
  showAllLabel: string;
  calendar: ComponentProps<typeof WeekCalendar>;
};

// The week shows all its colours first. Clicking a colour keeps only that colour in the week;
// clicking it again, "Show all", a click anywhere that isn't a key button or the calendar card, or Esc brings the whole week back.
// Until the first pick, each key's icon clicks and a soft ring leaves the button at that moment, one key after the other,
// so the buttons read as clickable. The icon on "Show all" keeps its own gentle nudge.
export function ColourKeyCalendar({ colourKey, showAllLabel, calendar }: ColourKeyCalendarProps) {
  const [picked, setPicked] = useState<CalendarTone | null>(null);
  const [hasPicked, setHasPicked] = useState(false);
  const keyAreaRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const showAllRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (picked === null) return;
    // click, not pointerdown: a finger starting a scroll on a phone must not reset the week
    // The empty space around and between the pills counts as outside too (12 Dec, his note)
    const resetOnOutsideClick = (event: MouseEvent) => {
      const target = event.target as Element;
      const onKeyButton = keyAreaRef.current?.contains(target) && target.closest('button') !== null;
      if (!onKeyButton && !calendarRef.current?.contains(target)) setPicked(null);
    };
    // Esc that another part of the page already handled (a dialog, a field) leaves the week as it is.
    // Esc on "Show all" hides it, so focus moves off it like a click would.
    const resetOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setPicked(null);
      if (document.activeElement === showAllRef.current) focusFirstKey(keyAreaRef.current);
    };
    document.addEventListener('click', resetOnOutsideClick);
    document.addEventListener('keydown', resetOnEscape);
    return () => {
      document.removeEventListener('click', resetOnOutsideClick);
      document.removeEventListener('keydown', resetOnEscape);
    };
  }, [picked]);

  const showAll = () => {
    setPicked(null);
    focusFirstKey(keyAreaRef.current);
  };

  const keyButtons = (size: keyof typeof KEY_SIZES) =>
    colourKey.map(({ tone, text, shortText }, i) => {
      const out = picked !== null && picked !== tone;
      // The button and its icon share one delay, so the ring always starts on the click
      const hintDelay = { animationDelay: `${i * KEY_STAGGER_SECONDS}s` };
      return (
        <button
          key={tone}
          type="button"
          aria-pressed={picked === tone}
          onClick={() => {
            setPicked(picked === tone ? null : tone);
            setHasPicked(true);
          }}
          style={hintDelay}
          className={`flex cursor-pointer items-center font-semibold hover:brightness-97 ${PILL_BASE} motion-safe:duration-200 ${KEY_SIZES[size]} ${picked === tone ? PRESSED : RAISED} ${out ? 'border-border bg-card text-subtle' : `text-foreground ${PILL_TONES[tone]}`} ${hasPicked ? '' : `motion-safe:animate-key-ring ${RING_TONES[tone]}`}`}
        >
          <span className={`block shrink-0 ${hasPicked ? '' : 'motion-safe:animate-key-tap'}`} style={hintDelay}>
            <ClickIcon className={`${ICON_SIZE} ${out ? 'text-subtle' : 'text-foreground'}`} />
          </span>
          {size === 'phone' ? shortText : text}
        </button>
      );
    });

  // Always in place (faded out until a colour is picked) so nothing around it shifts
  const showAllButton = (
    <button
      ref={showAllRef}
      type="button"
      onClick={showAll}
      aria-hidden={!picked}
      tabIndex={picked ? 0 : -1}
      className={`flex shrink-0 cursor-pointer items-center border-foreground bg-foreground font-semibold text-card shadow-card hover:bg-muted motion-safe:duration-300 ${PILL_BASE} ${RAISED} ${SHOW_ALL_SIZE} ${picked ? '' : 'pointer-events-none scale-90 opacity-0'}`}
    >
      <span className="block shrink-0 motion-safe:animate-click-nudge">
        <ClickIcon className={ICON_SIZE} />
      </span>
      {showAllLabel}
    </button>
  );

  return (
    <div ref={keyAreaRef}>
      <div className="mt-8 hidden flex-wrap items-center gap-3 md:flex lg:mt-12 lg:justify-center">
        {keyButtons('pill')}
      </div>

      <div ref={calendarRef} className="mt-8 md:mt-4 lg:mx-auto lg:mt-6 lg:w-(--media-width)">
        <WeekCalendar
          {...calendar}
          visibleTone={picked}
          phoneTopRow={<div className="grid grid-cols-3 gap-1.5">{keyButtons('phone')}</div>}
          toolbarAction={showAllButton}
        />
      </div>
    </div>
  );
}
