import { CALENDLY_URL, UTM_KEYS, type SavedLead, type UtmParams } from '@/lib/leads';

type CalendlyPrefill = Pick<SavedLead, 'name' | 'email'>;

// Minimal typing for Calendly's embed script (assets.calendly.com)
interface CalendlyApi {
  initInlineWidget: (opts: {
    url: string;
    parentElement: HTMLElement;
    prefill?: { name?: string; email?: string };
    utm?: Record<string, string>;
  }) => void;
}
declare global {
  interface Window { Calendly?: CalendlyApi }
}

const CALENDLY_ORIGIN = 'https://calendly.com';
const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';
const CALENDLY_CSS = 'https://assets.calendly.com/assets/external/widget.css';
const MAX_PARAM_LENGTH = 200; // keeps the link from growing too long
const CALENDLY_EMBED_URL = `${CALENDLY_URL}?hide_gdpr_banner=1&hide_event_type_details=1&hide_landing_page_details=1`;

// Calendly's widget takes camelCase UTM keys: utm_source -> utmSource
const toCamelCase = (key: string) => key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase());

function loadCalendly(): Promise<CalendlyApi> {
  return new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${CALENDLY_CSS}"]`)) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = CALENDLY_CSS;
      document.head.appendChild(css);
    }
    if (window.Calendly) return resolve(window.Calendly);
    let script = document.querySelector<HTMLScriptElement>(`script[src="${CALENDLY_SCRIPT}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = CALENDLY_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', () => (window.Calendly ? resolve(window.Calendly) : reject()));
    script.addEventListener('error', () => {
      script.remove(); // so the next attempt loads it again instead of waiting on a dead script
      reject();
    });
  });
}

// Only tags that have a value: empty ones make Calendly hang on its loading screen
function toCalendlyUtm(utm: UtmParams): Record<string, string> {
  return Object.fromEntries(
    UTM_KEYS.map((key) => [toCamelCase(key), utm[key]]).filter(([, value]) => value),
  );
}

// Loads Calendly and draws the booking calendar inside `container`. Rejects if Calendly is blocked or offline.
export async function showCalendlyCalendar(
  container: HTMLElement,
  prefill: CalendlyPrefill,
  utm: UtmParams,
): Promise<void> {
  const calendly = await loadCalendly();
  container.replaceChildren();
  calendly.initInlineWidget({ url: CALENDLY_EMBED_URL, parentElement: container, prefill, utm: toCalendlyUtm(utm) });
}

// Calendly's widget sends the name and email to its iframe only once, right after it loads. If the iframe misses
// that message (it reloads, or starts late), the fields stay empty: send it again on each Calendly step.
// The message format is copied from Calendly's widget.js (as of 1 Dec 2026): check it there if the fields are ever empty again.
export function resendCalendlyPrefill(container: HTMLElement | null, { name, email }: CalendlyPrefill): void {
  const iframe = container?.querySelector('iframe');
  iframe?.contentWindow?.postMessage({ event: 'calendly.prefill', payload: { name, email } }, CALENDLY_ORIGIN);
}

// Opens the calendar on calendly.com in a new tab, with the lead's name, email and UTM tags already filled in
export function openCalendlyTab({ name, email, utm }: SavedLead): void {
  const url = new URL(CALENDLY_URL);
  const utmTags = UTM_KEYS.map((key) => [key, utm[key]]);
  [['name', name], ['email', email], ...utmTags].forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value.slice(0, MAX_PARAM_LENGTH));
  });
  url.search = url.search.replaceAll('+', '%20'); // spaces as %20: a "+" could end up in the name (a typed "+" is already %2B)
  window.open(url, '_blank', 'noopener,noreferrer');
}

// True when a window message is Calendly saying the calendar is on screen
export function isCalendlyShown(event: MessageEvent): boolean {
  return event.origin === CALENDLY_ORIGIN && event.data?.event === 'calendly.event_type_viewed';
}

// True when a window message is Calendly saying the calendar or the details step is on screen, ready for the name and email
export function isCalendlyReadyForPrefill(event: MessageEvent): boolean {
  return isCalendlyShown(event) || (event.origin === CALENDLY_ORIGIN && event.data?.event === 'calendly.date_and_time_selected');
}

// True when a window message is Calendly saying a time was booked
export function isCalendlyBooking(event: MessageEvent): boolean {
  return event.origin === CALENDLY_ORIGIN && event.data?.event === 'calendly.event_scheduled';
}
