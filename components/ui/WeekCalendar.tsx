import type { CSSProperties, ReactNode } from "react";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/UiIcons";
import { PhoneDayView } from "@/components/ui/PhoneDayView";
import {
  type CalendarDay,
  type CalendarEvent,
  type CalendarTone,
  EVENT_TONES,
  hourLabel,
  timeRange,
} from "@/lib/week-calendar";

export type { CalendarTone };

type Stat = {
  readonly label: string;
  readonly shortLabel?: string;
  readonly value: string;
  readonly tone?: CalendarTone;
};

type WeekCalendarProps = {
  title: string;
  /** optional: calendar 1 (The real problem) has none since 9 Dec */
  stats?: readonly Stat[];
  month: string;
  summary: string;
  startHour: number;
  endHour: number;
  days: readonly CalendarDay[];
  events: readonly CalendarEvent[];
  /** false draws every block in the neutral colour, even when the events carry a tone (calendar 1 = the unsorted week) */
  showTones?: boolean;
  /** set: only blocks of this colour stay, the rest fade out in place (How to fix colour key) */
  visibleTone?: CalendarTone | null;
  /** optional control at the right of the Today / month row (How to fix: "Show all colors") */
  toolbarAction?: ReactNode;
  /** set: phones show one day at a time (tap a day in the header), with this hint under it; tablet and desktop keep the week */
  phoneDayHint?: string;
  /** phones only: a row between the title and the Today / month row (How to fix: the colour buttons) */
  phoneTopRow?: ReactNode;
};

// Stat boxes tinted like the ad's legend
const STAT_TONES: Record<CalendarTone, string> = {
  neutral: "border-border-soft bg-background",
  blue: "border-primary/25 bg-primary-soft",
  red: "border-danger/25 bg-danger-soft",
  yellow: "border-warning/40 bg-warning-soft",
  green: "border-success/25 bg-success-soft",
};

const DOT_TONES: Record<CalendarTone, string> = {
  neutral: "bg-primary",
  blue: "bg-primary",
  red: "bg-danger",
  yellow: "bg-warning",
  green: "bg-success",
};

// About 3 days fit on a phone; the rest of the week swipes sideways.
const PHONE_DAYS_IN_VIEW = 3;

// A static week view drawn like a calendar app. The grid is an illustration:
// screen readers get the one-line summary instead of 50 blocks.
// Grid size and every block's position come from the data, so they're set with inline styles.
export function WeekCalendar({
  title,
  stats = [],
  month,
  summary,
  startHour,
  endHour,
  days,
  events,
  showTones = true,
  visibleTone = null,
  toolbarAction,
  phoneDayHint,
  phoneTopRow,
}: WeekCalendarProps) {
  const hours = Array.from(
    { length: endHour - startHour },
    (_, i) => startHour + i,
  );
  const row = (hour: number) => hour - startHour + 2;
  const gridStyle = {
    gridTemplateColumns: `3.25rem repeat(${days.length}, minmax(0, 1fr))`,
    gridTemplateRows: `auto repeat(${hours.length}, minmax(2.5rem, auto))`,
    "--calendar-phone-width": `${(days.length / PHONE_DAYS_IN_VIEW) * 100}%`,
  } as CSSProperties;

  return (
    <figure className="overflow-hidden rounded-2xl border-2 border-primary bg-card shadow-panel">
      {/* One stat sits beside the title, even on phones. Several become a 3-across legend under it on phones. */}
      <div
        className={`flex items-center justify-between gap-3 border-b border-border-soft px-4 py-3.5 lg:gap-4 lg:px-5 lg:py-4 ${stats.length > 1 ? "flex-wrap" : ""}`}
      >
        <figcaption className="min-w-0 text-title lg:text-title-lg font-bold text-foreground text-balance">
          {title}
        </figcaption>
        {stats.length > 0 && (
          <div
            className={
              stats.length > 1
                ? "grid w-full auto-cols-fr grid-flow-col gap-2 md:flex md:w-auto md:flex-wrap"
                : "flex shrink-0 gap-2"
            }
          >
            {stats.map(({ label, shortLabel, value, tone = "neutral" }) => (
              <div
                key={label}
                className={`rounded-lg border px-2.5 py-1.5 md:px-3 ${STAT_TONES[tone]}`}
              >
                <p className="flex items-center gap-1.5 text-small font-semibold text-muted">
                  {tone !== "neutral" && (
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${DOT_TONES[tone]}`}
                      aria-hidden="true"
                    />
                  )}
                  {shortLabel ? (
                    <>
                      <span className="md:hidden">{shortLabel}</span>
                      <span className="hidden md:inline">{label}</span>
                    </>
                  ) : (
                    label
                  )}
                </p>
                <p className="text-title lg:text-title-lg font-extrabold leading-none text-foreground tabular-nums">
                  {value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {phoneTopRow && (
        <div className="border-b border-border-soft px-2.5 py-2.5 md:hidden">
          {phoneTopRow}
        </div>
      )}

      {/* Today, arrows, month and Week are decoration; only toolbarAction is a real control */}
      <div className="flex items-center gap-3 border-b border-border-soft px-4 py-2.5 lg:px-5">
        <span
          className="rounded-full border border-border-soft px-3 py-1 text-small font-medium text-foreground"
          aria-hidden="true"
        >
          Today
        </span>
        <ChevronLeftIcon className={`h-3 w-2 text-subtle ${toolbarAction ? "hidden md:block" : ""}`} />
        <ChevronRightIcon className={`h-3 w-2 text-subtle ${toolbarAction ? "hidden md:block" : ""}`} />
        <span
          className="whitespace-nowrap text-body lg:text-body-lg text-foreground"
          aria-hidden="true"
        >
          {month}
        </span>
        <div className="ml-auto flex items-center gap-3">
          {toolbarAction}
          <span
            className="hidden items-center gap-2 rounded-full md:flex border border-border-soft px-3 py-1 text-small font-medium text-foreground"
            aria-hidden="true"
          >
            Week
            <ChevronDownIcon className="h-1.5 w-2.5 text-subtle" />
          </span>
        </div>
      </div>

      <p className="sr-only">{summary}</p>
      {phoneDayHint && (
        <PhoneDayView
          days={days}
          events={events}
          startHour={startHour}
          endHour={endHour}
          showTones={showTones}
          visibleTone={visibleTone}
          hint={phoneDayHint}
        />
      )}
      <div
        className={`snap-x snap-mandatory scroll-pl-13 overflow-x-auto md:overflow-x-visible ${phoneDayHint ? "hidden md:block" : ""}`}
        aria-hidden="true"
      >
        <div
          className="grid min-w-(--calendar-phone-width) pr-1.5 pb-1.5 md:min-w-0"
          style={gridStyle}
        >
          <div className="sticky left-0 z-20 col-start-1 row-start-1 border-b border-border-soft bg-card" />
          {days.map((day, i) => (
            <div
              key={day.name}
              className="row-start-1 flex snap-start flex-col items-center gap-0.5 border-b border-border-soft py-2"
              style={{ gridColumn: i + 2 }}
            >
              <span
                className={`text-small font-semibold uppercase ${day.today ? "text-primary" : "text-subtle"}`}
              >
                {day.name}
              </span>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-body lg:text-body-lg font-semibold ${day.today ? "bg-primary text-primary-foreground" : "text-foreground"}`}
              >
                {day.date}
              </span>
            </div>
          ))}

          {hours.map((hour) => (
            <div key={hour} className="contents">
              <span
                className="sticky left-0 z-20 col-start-1 bg-card whitespace-nowrap pr-2 pt-1 text-right text-small leading-none text-subtle tabular-nums"
                style={{ gridRow: row(hour) }}
              >
                {hourLabel(hour)}
              </span>
              {days.map((day, i) => (
                <div
                  key={day.name}
                  className={`border-t border-border ${day.weekend ? "bg-background" : ""}`}
                  style={{ gridRow: row(hour), gridColumn: i + 2 }}
                />
              ))}
            </div>
          ))}

          {events.map(([day, start, length, label, tone = "neutral"]) => (
            <div
              key={`${day}-${start}`}
              className={`z-10 m-0.5 flex flex-col overflow-hidden rounded-md border-l-3 px-1.5 py-1 text-small font-semibold leading-tight text-foreground motion-safe:transition-all motion-safe:duration-300 lg:px-2 ${EVENT_TONES[showTones ? tone : "neutral"]} ${length === 1 ? "justify-center" : ""} ${visibleTone && tone !== visibleTone ? "scale-95 opacity-0" : ""}`}
              style={{
                gridColumn: day + 2,
                gridRow: `${row(start)} / span ${length}`,
              }}
            >
              {label}
              {length > 1 && (
                <span className="mt-0.5 font-medium text-subtle tabular-nums lg:whitespace-nowrap">
                  {timeRange(start, length)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
