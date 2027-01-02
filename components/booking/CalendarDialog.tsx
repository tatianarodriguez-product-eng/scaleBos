'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from '@/components/ui/UiIcons';
import { BOOKING_CALENDAR_LOADING, BOOKING_CALENDAR_SUBTITLE } from '@/lib/content';
import {
  isCalendlyBooking,
  isCalendlyReadyForPrefill,
  isCalendlyShown,
  openCalendlyTab,
  resendCalendlyPrefill,
  showCalendlyCalendar,
} from '@/lib/calendly';
import { markLeadBooked } from '@/lib/lead-api';
import { CALENDLY_URL, type SavedLead } from '@/lib/leads';
import { BOOKING_SCHEDULED_EVENT } from '@/lib/tracking';

// Pop-up with the Calendly calendar; opens every time a new lead is saved
export function CalendarDialog({ lead }: { lead: SavedLead | null }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  // The lead whose calendar is on screen: until it matches `lead`, a loader covers the empty space (Tati's note 15 Dec)
  const [shownFor, setShownFor] = useState<SavedLead | null>(null);
  const isLoading = lead !== null && shownFor !== lead;

  // Open the pop-up and draw the calendar, prefilled with the lead's name and email
  useEffect(() => {
    if (!lead || !calendarRef.current) return;
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    // Calendly blocked or offline: hide the loader, the "Open it in a new tab" link below still works
    showCalendlyCalendar(calendarRef.current, { name: lead.name, email: lead.email }, lead.utm).catch(() => setShownFor(lead));
    const onMessage = (event: MessageEvent) => {
      if (isCalendlyShown(event)) setShownFor(lead);
      if (isCalendlyReadyForPrefill(event)) resendCalendlyPrefill(calendarRef.current, lead);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [lead]);

  // Calendly tells the page when a time is booked: count it, and mark the lead as Booked in Notion.
  // A booking counts even when the lead wasn't saved in Notion (no ID)
  useEffect(() => {
    if (!lead) return;
    let isCounted = false; // one booking per lead, even if Calendly reports it twice
    const onMessage = (event: MessageEvent) => {
      if (isCounted || !isCalendlyBooking(event)) return;
      isCounted = true;
      if (lead.id) markLeadBooked(lead.id);
      // Heard by lib/tracking.ts (Meta Pixel 'Schedule', GA4), only if the visitor accepted cookies
      window.dispatchEvent(new Event(BOOKING_SCHEDULED_EVENT));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [lead]);

  return (
    <dialog ref={dialogRef} className="booking-dialog bg-card rounded-2xl shadow-2xl overflow-hidden">
      <div className="bg-card w-full h-[min(90dvh,50rem)] flex flex-col items-center p-5 pt-10 relative lg:p-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-4 right-4 p-2 text-muted hover:text-foreground bg-background rounded-full transition-colors"
          aria-label="Close calendar"
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        <h3 className="text-title font-bold text-foreground mb-2 lg:text-title-lg text-center">
          Pick a time for your audit
        </h3>
        <p className="text-muted text-center mb-4">
          {lead?.id ? BOOKING_CALENDAR_SUBTITLE.saved : BOOKING_CALENDAR_SUBTITLE.default}
        </p>

        <div className="relative w-full min-h-0 flex-1">
          <div ref={calendarRef} className="relative h-full overflow-hidden rounded-xl" />
          {isLoading && (
            <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl bg-card text-muted">
              <span className="size-8 animate-spin rounded-full border-2 border-primary-soft border-t-primary" />
              {BOOKING_CALENDAR_LOADING}
            </div>
          )}
        </div>
        {/* The href stays plain: analytics tools record link addresses, so the name and email are only added on click */}
        <Link
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            if (!lead) return;
            event.preventDefault();
            openCalendlyTab(lead);
          }}
          className="mt-3 text-small text-muted underline hover:text-foreground"
        >
          Calendar not loading? Open it in a new tab
        </Link>
      </div>
    </dialog>
  );
}
