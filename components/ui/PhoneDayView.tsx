"use client";

import { type CSSProperties, useState } from "react";
import {
  type CalendarDay,
  type CalendarEvent,
  type CalendarTone,
  EVENT_TONES,
  hourLabel,
  timeRange,
} from "@/lib/week-calendar";

type PhoneDayViewProps = {
  days: readonly CalendarDay[];
  events: readonly CalendarEvent[];
  startHour: number;
  endHour: number;
  showTones: boolean;
  /** set: only blocks of this colour stay, the rest fade out in place (How to fix colour buttons) */
  visibleTone: CalendarTone | null;
  hint: string;
};

// Phones only: the week's day row becomes tabs and one day shows at a time, small enough
// that 7 am to 7 pm fits without scrolling. Tablet and desktop keep the full week (WeekCalendar).
export function PhoneDayView({
  days,
  events,
  startHour,
  endHour,
  showTones,
  visibleTone,
  hint,
}: PhoneDayViewProps) {
  const [picked, setPicked] = useState(() =>
    Math.max(0, days.findIndex((day) => day.today)),
  );
  const hours = Array.from(
    { length: endHour - startHour },
    (_, i) => startHour + i,
  );
  const row = (hour: number) => hour - startHour + 1;
  const pickedDay = days[picked];
  const dayStyle = {
    gridTemplateRows: `repeat(${hours.length}, 2.125rem)`,
  } as CSSProperties;

  return (
    <div className="md:hidden">
      <div
        className="grid border-b border-border-soft pr-2"
        style={{ gridTemplateColumns: `2.75rem repeat(${days.length}, minmax(0, 1fr))` }}
      >
        {days.map((day, i) => (
          <button
            key={day.name}
            type="button"
            onClick={() => setPicked(i)}
            aria-pressed={i === picked}
            className={`group flex flex-col items-center gap-0.5 py-2 text-small font-semibold uppercase ${i === picked ? "text-primary" : "text-subtle"}`}
            style={{ gridColumn: i + 2 }}
          >
            {day.name}
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-body font-semibold motion-safe:transition-colors ${i === picked ? "bg-primary text-primary-foreground" : "text-foreground group-hover:bg-primary-soft"}`}
            >
              {day.date}
            </span>
          </button>
        ))}
      </div>

      <div
        className="grid grid-cols-[2.75rem_minmax(0,1fr)] pr-2 pb-1"
        style={dayStyle}
        aria-hidden="true"
      >
        {hours.map((hour) => (
          <div key={hour} className="contents">
            <span
              className="col-start-1 whitespace-nowrap pr-1.5 pt-0.5 text-right text-mini leading-none text-subtle tabular-nums"
              style={{ gridRow: row(hour) }}
            >
              {hourLabel(hour)}
            </span>
            <div
              className={`col-start-2 border-t border-border ${pickedDay.weekend ? "bg-background" : ""}`}
              style={{ gridRow: row(hour) }}
            />
          </div>
        ))}

        {events
          .filter(([day]) => day === picked)
          .map(([, start, length, label, tone = "neutral"]) => (
            <div
              key={`${picked}-${start}`}
              className={`col-start-2 z-10 m-0.5 flex overflow-hidden rounded-md border-l-3 px-2 text-small font-semibold leading-tight text-foreground ${EVENT_TONES[showTones ? tone : "neutral"]} ${length === 1 ? "items-center" : "flex-col pt-1.5"} motion-safe:transition-all motion-safe:duration-300 ${visibleTone && tone !== visibleTone ? "scale-95 opacity-0" : ""}`}
              style={{ gridRow: `${row(start)} / span ${length}` }}
            >
              {label}
              {length > 1 && (
                <span className="mt-0.5 text-mini font-medium text-subtle tabular-nums">
                  {timeRange(start, length)}
                </span>
              )}
            </div>
          ))}
      </div>

      <p className="border-t border-border-soft py-2.5 text-center text-small font-semibold text-primary">
        {hint}
      </p>
    </div>
  );
}
