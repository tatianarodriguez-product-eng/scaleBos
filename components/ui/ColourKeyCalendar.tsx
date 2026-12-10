'use client';

import { type ComponentProps, useState } from 'react';
import { ClickIcon } from '@/components/ui/UiIcons';
import { type CalendarTone, WeekCalendar } from '@/components/ui/WeekCalendar';

type KeyItem = { readonly tone: CalendarTone; readonly text: string; readonly shortText: string };

// Pill colours: filled while its colour shows in the week, grey once another colour is picked.
const PILL_TONES: Partial<Record<CalendarTone, { pill: string; icon: string }>> = {
  blue: { pill: 'border-primary bg-primary-soft', icon: 'text-primary' },
  yellow: { pill: 'border-warning bg-warning-soft', icon: 'text-warning-deep' },
  green: { pill: 'border-success bg-success-soft', icon: 'text-success-deep' },
};

// Tablet and desktop: big pills above the calendar. Phones: a row of 3 short buttons inside the card (10 Dec, his option E).
const KEY_SIZES = {
  pill: { button: 'rounded-full px-4 py-2.5 gap-2.5 text-body lg:text-body-lg', icon: 'h-5 w-5' },
  phone: { button: 'justify-center rounded-xl px-1 py-2.5 gap-1.5 whitespace-nowrap text-small', icon: 'h-4 w-4' },
} as const;

type ColourKeyCalendarProps = {
  colourKey: readonly KeyItem[];
  calendar: ComponentProps<typeof WeekCalendar>;
};

// The week shows all its colours first. Clicking a colour keeps only that colour in the week;
// clicking it again, or "Show all colors" above the week, brings the whole week back. The icons nudge until the first click.
export function ColourKeyCalendar({ colourKey, calendar }: ColourKeyCalendarProps) {
  const [picked, setPicked] = useState<CalendarTone | null>(null);

  const keyButtons = (size: keyof typeof KEY_SIZES) =>
    colourKey.map(({ tone, text, shortText }, i) => {
      const out = picked !== null && picked !== tone;
      const colours = PILL_TONES[tone];
      return (
        <button
          key={tone}
          type="button"
          aria-pressed={picked === tone}
          onClick={() => {
            setPicked(picked === tone ? null : tone);
          }}
          className={`flex cursor-pointer items-center border-2 font-semibold motion-safe:transition-colors motion-safe:duration-300 hover:brightness-97 ${KEY_SIZES[size].button} ${out ? 'border-border bg-card text-subtle' : `text-foreground ${colours?.pill}`}`}
        >
          <span
            className={`block shrink-0 ${out ? 'text-subtle' : colours?.icon} motion-safe:animate-click-nudge`}
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            <ClickIcon className={KEY_SIZES[size].icon} />
          </span>
          {size === 'phone' ? shortText : text}
        </button>
      );
    });

  return (
    <>
      <div className="mt-8 hidden flex-wrap gap-3 md:flex lg:mt-12 lg:justify-center">{keyButtons('pill')}</div>

      <div className="mt-8 md:mt-4 lg:mx-auto lg:mt-6 lg:w-(--media-width)">
        <WeekCalendar
          {...calendar}
          visibleTone={picked}
          phoneTopRow={<div className="grid grid-cols-3 gap-1.5">{keyButtons('phone')}</div>}
          toolbarAction={
            // Always in place (invisible until a colour is picked) so the row never shifts
            <button
              type="button"
              onClick={() => setPicked(null)}
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border-soft px-3 py-1 text-small font-semibold text-primary hover:bg-primary-soft motion-safe:transition-colors ${picked ? "" : "invisible"}`}
            >
              {/* same click icon and loop as the pills, next in their stagger */}
              <span className="block shrink-0 motion-safe:animate-click-nudge" style={{ animationDelay: `${colourKey.length * 0.2}s` }}>
                <ClickIcon className="h-4 w-4" />
              </span>
              <span>
                Show all<span className="hidden md:inline"> colors</span>
              </span>
            </button>
          }
        />
      </div>
    </>
  );
}
