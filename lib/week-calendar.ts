// Types, block colours and display helpers for the WeekCalendar illustration
// (components/ui/WeekCalendar.tsx and its phone day view, components/ui/PhoneDayView.tsx).

export type CalendarTone = "neutral" | "blue" | "red" | "yellow" | "green";
export type CalendarDay = {
  readonly name: string;
  readonly date: number;
  readonly today?: boolean;
  readonly weekend?: boolean;
};
export type CalendarEvent = readonly [
  day: number,
  start: number,
  hours: number,
  label: string,
  tone?: CalendarTone,
];

export const EVENT_TONES: Record<CalendarTone, string> = {
  neutral: "border-primary bg-primary-soft",
  blue: "border-primary bg-primary-soft",
  red: "border-danger bg-danger-soft",
  yellow: "border-warning bg-warning-soft",
  green: "border-success bg-success-soft",
};

/** 7 → "7 am", 12 → "12 pm", 13 → "1 pm" */
export function hourLabel(hour: number): string {
  return `${hour % 12 || 12} ${hour < 12 ? "am" : "pm"}`;
}

/** (8, 2) → "8 – 10 am", (11, 2) → "11 am – 1 pm": the same 12-hour format as the hour column */
export function timeRange(start: number, hours: number): string {
  const end = start + hours;
  const sameHalf = start < 12 === end < 12;
  return sameHalf ? `${start % 12 || 12} – ${hourLabel(end)}` : `${hourLabel(start)} – ${hourLabel(end)}`;
}
