/* The AI Brain's map: one source for the desktop page (ai-brain.html) and the phone page (ai-brain-phone.html).
   Every line is real: it mirrors how the ScaleBos AI Brain itself is wired (audit 10 Dec 2026):
   k = the context an agent reads, tl = the tools it uses, HEADS = who the CEO hands work to,
   HANDOFFS = which heads brief the three crafts. Change a link here and both pages follow. */
/* eslint-disable @typescript-eslint/no-unused-vars -- these consts are globals read by ai-brain.html and ai-brain-phone.html */
const I = {
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 9a4 4 0 0 1 0 6"/><path d="M19.5 6.5a8 8 0 0 1 0 11"/>',
  handshake: '<path d="M5 3.5h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 13.5l5 2v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
  cog: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.1-1.6-1.1-2.7 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m10 9 5 3-5 3z"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 14 4-5"/><circle cx="12" cy="14" r="1.2"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .6 3.2 2.4 3.5 5.2"/>',
  wave: '<path d="M3 12h1M7 8v8M11 5v14M15 9v6M19 7v10"/>',
  stack: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  swatch: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
  database: '<ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v13c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-13"/><path d="M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="1.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  camera: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'
};

const K = {
  now:      { t: "Strategy",     i: "gauge",  d: "Your goals, numbers and priorities this month. Every agent reads it first." },
  offer:    { t: "Offer",        i: "tag",    d: "What you sell, for how much, and the proof behind it." },
  audience: { t: "Audience",     i: "users",  d: "Who you serve and the words they use." },
  voice:    { t: "Your voice",   i: "wave",   d: "How you actually talk, so nothing reads like AI." },
  content:  { t: "Past content", i: "stack",  d: "Every post and how it did. New ideas start from what worked." },
  brand:    { t: "Brand kit",    i: "swatch", d: "Colours, fonts and logos. Visuals are never designed from memory." }
};
const T = {
  notion:    { t: "Notion",    i: "database", d: "The data layer: clients, leads, content and numbers. Agents read and write it directly." },
  gmail:     { t: "Gmail",     i: "mail",     d: "Agents draft the emails. You press send." },
  calendar:  { t: "Calendar",  i: "calendar", d: "Calls and deadlines, so plans fit the week you actually have." },
  instagram: { t: "Instagram", i: "camera",   d: "Reads what's performing, yours and your competitors'." },
  meta:      { t: "Meta Ads",  i: "chart",    d: "Builds campaigns and reads the numbers every day." },
  scheduler: { t: "Scheduler", i: "clock",    d: "Approved posts go out on time." }
};
const A = {
  ceo:       { t: "CEO",          i: "compass",   job: "Plans your week and sends work to the right person.", wk: ["Monday plan", "Today's top three", "Friday review"], open: ["Price for the next intake", "Calls before content"], k: ["now","offer","audience"], tl: ["notion","gmail","calendar"] },
  marketing: { t: "Marketing",    i: "megaphone", job: "Decides what content to make next.", wk: ["Reads last week's numbers", "Briefs five ideas", "Hands winners to Ads"], open: ["Brief three reels", "Pick the next guide"], k: ["now","offer","audience","voice","content"], tl: ["notion","instagram","scheduler"] },
  sales:     { t: "Sales",        i: "handshake", job: "Preps every call. Chases every lead.", wk: ["Brief before each call", "Debrief after it", "Pipeline review"], open: ["Follow up Tuesday's lead", "Proposal for call two"], k: ["now","offer","audience"], tl: ["notion","gmail","calendar"] },
  ads:       { t: "Ads",          i: "target",    job: "Runs your ads for one number: cost per booked call.", wk: ["Checks the numbers", "Kills losers, scales winners", "Two new creatives"], open: ["Launch the hook test", "Budget decision Friday"], k: ["now","offer","audience","content"], tl: ["meta","instagram","notion"] },
  ops:       { t: "Operations",   i: "cog",       job: "Keeps every client on track.", wk: ["Onboards new clients", "Checks milestones", "Flags quiet clients"], open: ["Send the onboarding pack", "Kickoff agenda"], k: ["now","offer","audience"], tl: ["notion"] },
  writer:    { t: "Writer",       i: "pen",       job: "Writes everything in your voice.", wk: ["Reel scripts", "Captions and newsletter", "DM replies"], open: ["Scripts for reels 4–6", "Newsletter draft"], k: ["now","offer","audience","voice","content"], tl: ["notion"] },
  designer:  { t: "Designer",     i: "palette",   job: "Turns copy into on-brand visuals.", wk: ["Carousels", "Reel covers", "Sales deck updates"], open: ["Carousel #4, round two", "Covers for next week"], k: ["now","audience","content","brand"], tl: ["notion"] },
  editor:    { t: "Video editor", i: "film",      job: "Turns raw footage into finished reels.", wk: ["Cuts your recordings", "Captions and motion", "Ad versions for Ads"], open: ["Three reels from Monday", "Two ad cuts"], k: ["now","brand"], tl: ["notion","instagram"] }
};
const HEADS = ["marketing","sales","ads","ops"];
const CRAFTS = ["writer","designer","editor"];
const HANDOFFS = { marketing: ["writer","designer","editor"], sales: ["writer","designer"], ads: ["writer","designer","editor"] };
