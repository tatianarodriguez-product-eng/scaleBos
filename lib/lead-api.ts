// Browser-side calls to /api/lead (the server saves the lead in the Notion Leads CRM)
import type { LeadDetails, UtmParams } from '@/lib/leads';

const LEAD_ENDPOINT = '/api/lead';

const BAD_REQUEST = 400; // the server refused the details themselves: the visitor has to fix them

// Saves the lead and returns its Notion page ID. Returns null when there is no row to update later:
// the server treated it as a bot, or saving failed on our side (Notion down, CRM changed, network).
// A failed save never blocks the booking: Calendly still collects the name and email.
export async function submitLead(details: LeadDetails, honeypot: string, utm: UtmParams): Promise<string | null> {
  let res: Response;
  try {
    res = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...details, website: honeypot, utm }),
    });
  } catch (err) {
    console.error('[lead] not saved, network error', err);
    return null;
  }
  if (res.status === BAD_REQUEST) throw new Error(`Lead rejected (${res.status})`);
  if (!res.ok) {
    console.error(`[lead] not saved (${res.status}), opening the calendar anyway`);
    return null;
  }
  const { id } = await res.json().catch(() => ({ id: null })); // unreadable reply: still open the calendar
  return id;
}

// Marks the lead as Booked once Calendly confirms. Fire and forget: the booking itself already happened.
export function markLeadBooked(id: string): void {
  fetch(LEAD_ENDPOINT, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  }).catch(() => {});
}
