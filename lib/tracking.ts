// Meta Pixel, Google Analytics 4 and Microsoft Clarity. Nothing here loads before the visitor accepts cookies.
import { getConsent, onConsentGranted, onConsentWithdrawnElsewhere } from '@/lib/consent';

// Set in Netlify. NEXT_PUBLIC_ because the browser needs them to load each tool; a tool without its ID stays off
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

// Only the live site is measured: local copies and Netlify previews would pollute the numbers
const LIVE_HOSTS = ['scalebos.net', 'www.scalebos.net'];

// Sent by the booking form and the booking calendar
export const LEAD_SUBMITTED_EVENT = 'sb:lead-submitted';
export const BOOKING_SCHEDULED_EVENT = 'sb:booking-scheduled';

// First-party cookies the three tools leave behind
const TRACKING_COOKIE_PATTERN = /^(_fbp|_fbc|_ga|_ga_.+|_clck|_clsk)$/;

type Queue = (...args: unknown[]) => void;
type MetaPixel = Queue & { queue: unknown[]; callMethod?: Queue; push: Queue; loaded: boolean; version: string };
type Clarity = Queue & { q: unknown[] };

declare global {
  interface Window {
    fbq?: MetaPixel;
    _fbq?: MetaPixel;
    dataLayer?: unknown[];
    gtag?: Queue;
    clarity?: Clarity;
  }
}

function loadScript(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

// Each tool gets a small queue first, so calls made before its script arrives are kept
function loadMetaPixel() {
  if (!META_PIXEL_ID) return;
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as MetaPixel;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  window.fbq = fbq;
  window._fbq = fbq;
  loadScript('https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

function loadAnalytics() {
  if (!GA4_ID) return;
  const dataLayer: unknown[] = (window.dataLayer ??= []);
  // Google only reads `arguments` objects from this queue, not plain arrays
  const gtag: Queue = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  window.gtag = gtag;
  // Analytics yes, Google ads no: we don't run any
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', GA4_ID);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
}

function loadClarity() {
  if (!CLARITY_ID) return;
  const clarity = ((...args: unknown[]) => {
    clarity.q.push(args);
  }) as Clarity;
  clarity.q = [];
  window.clarity = clarity;
  // Clarity needs to be told about the consent for EU visitors
  clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
}

function trackLead() {
  window.fbq?.('track', 'Lead');
  window.gtag?.('event', 'generate_lead');
}

function trackBooking() {
  window.fbq?.('track', 'Schedule');
  window.gtag?.('event', 'booking_scheduled');
}

function clearTrackingCookies() {
  // Set on scalebos.net or on .scalebos.net, depending on the tool: expire both
  const domains = ['', `; domain=.${window.location.hostname.replace('www.', '')}`];
  document.cookie
    .split('; ')
    .map((cookie) => cookie.split('=')[0])
    .filter((name) => TRACKING_COOKIE_PATTERN.test(name))
    .forEach((name) => domains.forEach((domain) => {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }));
}

let started = false;

// Safe to call more than once: the tools load a single time per page view
export function startTracking() {
  if (started || !LIVE_HOSTS.includes(window.location.hostname)) return;
  started = true;
  // Rejecting after accepting reloads the page (lib/consent.ts), so leftovers are removed here
  if (getConsent() !== 'granted') clearTrackingCookies();
  onConsentGranted(() => {
    loadMetaPixel();
    loadAnalytics();
    loadClarity();
    // Once per page view: sending the form twice is still one lead
    window.addEventListener(LEAD_SUBMITTED_EVENT, trackLead, { once: true });
    window.addEventListener(BOOKING_SCHEDULED_EVENT, trackBooking);
    onConsentWithdrawnElsewhere(() => window.location.reload());
  });
}
