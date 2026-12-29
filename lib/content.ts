export const niches = ["Fitness", "Nutrition", "Health", "Hybrid / other"] as const;

export const revenueRanges = [
  "€10k–€20k/mo",
  "€20k–€50k/mo",
  "€50k–€100k/mo",
  "€100k+/mo",
] as const;

export const teamSizes = [
  "Just me (building a team)",
  "2–5 people",
  "6–10 people",
  "10+ people",
] as const;

export const testimonials = [
  {
    id: "rocco",
    name: "Rocco",
    business: "RokYourBody",
    role: "Fitness coach",
    quote: "“Since my team moved onto the new system, I don’t want to say I do nothing anymore, but I do very little compared to before.”",
    cover: "/images/testimonials/rocco-cover-v4.jpg",
    videoSrc: "https://player.vimeo.com/video/1245084933?h=0ad24aa31b",
    videoShape: "landscape",
  },
  {
    id: "letizia",
    name: "Letizia",
    business: "Balance Consulting",
    role: "Nutrition coach",
    quote: "“My team doesn’t come to me asking ‘where is this?’ anymore. They find everything by themselves, and that’s the best part.”",
    cover: "/images/testimonials/letizia-cover-v4.jpg",
    videoSrc: "https://player.vimeo.com/video/1245084932?h=06fc8ec043",
    videoShape: "landscape",
  },
  {
    id: "marco",
    name: "Marco",
    business: "Marco Alive",
    role: "Health coach",
    quote: "“With the entire program and all the videos in one place, my clients work through it more easily, and they’re even more motivated.”",
    cover: "/images/testimonials/marco-cover-v5.jpg",
    videoSrc: "https://player.vimeo.com/video/1245084934?h=640b45686e",
    videoShape: "portrait",
  },
] as const;

export const steps = [
  {
    week: "WEEK 1",
    title: "Map the business",
    description: "One call where you walk me through your workflows and tools, so I can see where things get stuck.",
  },
  {
    week: "WEEKS 2–3",
    title: "Build the system",
    description: "I build your system, move all your clients, payments, and content in, and connect it to your AI Brain.",
  },
  {
    week: "WEEK 4",
    title: "Train you and the team",
    description: "Every team member gets their own workspace. Next, I train you and your team separately, so nobody is left behind.",
  },
  {
    week: "WEEKS 5–12",
    title: "Hands-on support",
    description: "For 60 days after delivery, I remove any friction and answer every question until your team settles in.",
  }
] as const;

// Where the roadmap arrives: the last card in the roadmap zigzag, marked with a blue dot + outline
export const roadmapOutcome = {
  label: "THE RESULT",
  title: "Ready to scale",
  // Rendered with coloured words in Roadmap.tsx (his copy 1 Dec); this plain version is for anything that needs text only
  description: "From here, you stop spending your week on yellow and green and focus on growing the business.",
} as const;

// "\n" = Figma's desktop line break (mobile wraps naturally)
export const idealFit = [
  "You run a fitness, nutrition, or health\ncoaching business making over €10k/mo",
  "You have a team (or you're building one),\nand you've become its bottleneck",
  "You sign new clients every month, so your\ndemand is already proven",
  "You're ready to organize your business so it\ncan run without you"
] as const;

export const notFit = [
  "You're under €10k/mo, so the chaos isn't\ncosting you enough yet",
  "You're a solo coach or PT with no plans to\nbuild a team yet",
  "Your income comes mainly from brand deals\ninstead of coaching clients",
  "You want a template, a shortcut, or a\nbuild‑it‑yourself solution"
] as const;

export const BOOKING_FORM_OPTIONS = {
  niches: [
    { value: "fitness", label: "Fitness" },
    { value: "nutrition", label: "Nutrition" },
    { value: "health", label: "Health" },
    { value: "other", label: "Other" }
  ],
  revenues: [
    { value: "under10k", label: "Under €10k/mo" },
    { value: "10k-25k", label: "€10k–€25k/mo" },
    { value: "25k-50k", label: "€25k–€50k/mo" },
    { value: "50k-100k", label: "€50k–€100k/mo" },
    { value: "over100k", label: "Over €100k/mo" }
  ],
  teamSizes: [
    { value: "solo", label: "Just me" },
    { value: "2-5", label: "2–5 members" },
    { value: "6-15", label: "6–15 members" },
    { value: "16+", label: "16+ members" }
  ]
};

// The 3 steps of the free audit call, shown in the hero and in the booking section
export const AUDIT_STEPS = [
  "Share how you run your business",
  "See where you lose the most time",
  "Leave knowing what to fix first",
] as const;

// Calendar pop-up subtitle. "Saved" only shows when the lead really reached the Leads CRM
const PICK_A_SLOT = "Please select a time slot below.";
export const BOOKING_CALENDAR_SUBTITLE = {
  saved: `Your details have been saved. ${PICK_A_SLOT}`,
  default: PICK_A_SLOT,
} as const;

export const BOOKING_CALENDAR_LOADING = "Loading the calendar...";

// Under the form button, so the calendar step doesn't come as a surprise
export const BOOKING_NEXT_STEP = "Next, you'll pick a time for your call.";

export const BOOKING_SUBMIT_ERROR =
  "Something went wrong saving your details. Please try again, or email przemek@scalebos.net.";

export const BOOKING_ERROR_MESSAGES = {
  fullName: {
    required: "Full name is required.",
    invalid: "Please enter a valid first and last name."
  },
  email: {
    required: "Email address is required.",
    invalid: "Please enter a valid email address."
  },
  niche: {
    required: "Please select your coaching niche."
  },
  revenue: {
    required: "Please select your monthly revenue."
  },
  teamSize: {
    required: "Please select your team size."
  },
  handle: {
    required: "Instagram handle or website is required.",
    invalid: "Please enter a valid handle or URL (no spaces allowed)."
  }
};

// Interfaces
interface FaqItem {
  question: string;
  answer: string | React.ReactNode;
}

// Datos de las FAQs
export const faqData: FaqItem[] = [
  {
    question: "How is this different?",
    answer: "Most solutions give you an app, a template, or an AI chatbot that you have to set up yourself. I build everything for you, so your team works from one place and your AI\u00A0Brain takes the manual work off your plate."
  },
  {
    question: "Couldn't I just build this myself?",
    answer: "You could, but you'd have to map out how your whole business runs, build the system around it, move all your data in, set up the AI, and train your team, which usually takes months."
  },
  {
    question: "Do I need to be technical to use it?",
    answer: "No, I build and connect everything for you. Then I train you and your team and stay with you for 60 days, until you run your business from the system without even thinking about it."
  },
  {
    question: "How long does it take?",
    answer: "An install takes around 4 weeks, depending on your team size and how much data you have. It goes fastest when you send me every client file, payment record, and Google Doc in the first few days."
  },
  {
    question: "Will this disrupt my business?",
    answer: "No, you keep working exactly as you do now while I build the system. Once everything's ready, I train you and your team, and everyone moves over with every client, payment, and document already inside."
  },
  {
    question: "Aren't we too small for this?",
    answer: "It's easiest to set up while your team is small. If you wait, you'll have more clients, more files, and more team members to move over, so the install takes longer and costs more."
  }
] as const;
// "By the numbers" section (between Is this for you? and About me). Number in blue + rest of the heading, then one line.
export const numbers = [
  { id: "money", value: "€80k+", label: "saved per year", line: "On average, that's the assistant, VAs, and specialists you don't hire, plus apps you cancel." },
  { id: "time", value: "120h+", label: "saved per month", line: "On average, 30 hours a week, as your team works independently and AI removes the manual work." },
  { id: "retention", value: "90%", label: "client retention rate", line: "On average, 9 in 10 coaching clients stay, with every check-in and renewal date tracked." },
  { id: "tools", value: "5+ tools", label: "replaced", line: "On average, your separate apps for clients, sales, and content move into one workspace." },
] as const;

// Back of the 90% card: every renewal date tracked; a renewal still ahead means a check-in is due.
export const numbersClients = [
  { name: "Client 1", date: "Renewal last week", renewed: true },
  { name: "Client 2", date: "Renewal this week", renewed: true },
  { name: "Client 3", date: "Renewal in 3 weeks", renewed: false },
] as const;

// Backs of the other number cards: the finance rows, the week legend and the tools that move into one workspace.
export const numbersFinance = [
  { label: "Operations assistant", value: "€36k" },
  { label: "Freelancers and VAs", value: "€27k" },
  { label: "Automation specialist", value: "€12k" },
  { label: "Separate CRM and apps", value: "€5k" },
] as const;
export const numbersDays = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;
export const numbersWeekLegend = { team: "Team on its own", ai: "AI Brain" } as const;
export const numbersTools = ["Clients", "Sales", "Content", "Docs", "Chats"] as const;

// Hidden cost cards: each body is split into its 3 desktop lines.
export const COSTS = [
  { id: "money", title: "Your money", body: ["Payments slip through, commissions", "come out wrong, and clients leave", "because nobody asks them to renew."] },
  { id: "growth", title: "Your growth", body: ["Taking on more clients or hiring feels", "impossible, because each one adds", "more to a plate that's already full."] },
  { id: "health", title: "Your health", body: ["Even on your days off you can't fully", "disconnect, so you feel anxious,", "exhausted, and close to burning out."] },
] as const;

// How to fix it: the colour key above the week. Blue = only you; red stays "cost" in Hidden cost.
export const COLOR_KEY = [
  { tone: "blue", text: "What only you should do", shortText: "Only you" },
  { tone: "yellow", text: "What your team should do", shortText: "Your team" },
  { tone: "green", text: "What AI agents should do", shortText: "AI agents" },
] as const;
// The button that brings the whole week back once a colour is picked.
export const SHOW_ALL_LABEL = "Show all";

// The ad's week (Mon–Fri 7am–7pm = 12 hours a day, plus Saturday), used by 3 calendars.
// Each event: day index (0 = Monday), start hour, length in hours, label, colour from the ad's sort
// (blue = only you, calendar 1's colour; yellow = your team; green = AI on its own; red stays "cost" in Hidden cost). 65 hours: 10 blue (only you), 35 yellow, 20 green (9 Dec: Writing scripts moved to AI).
// 9 Dec: the LP week no longer matches the ad (blocks changed); the ad catches up in the next ad round.
// Source: artifacts/ads/creative/v1-calendar (scalebos-repo).
const AD_WEEK = {
  month: "January 2027",
  startHour: 7,
  endHour: 19,
  days: [
    { name: "Mon", date: 11, today: true },
    { name: "Tue", date: 12 },
    { name: "Wed", date: 13 },
    { name: "Thu", date: 14 },
    { name: "Fri", date: 15 },
    { name: "Sat", date: 16, weekend: true },
  ],
} as const;

const AD_WEEK_EVENTS = [
    [0, 7, 1, "Writing meal plans", "yellow"], [0, 8, 2, "Updating workouts", "yellow"], [0, 10, 1, "Updating payments", "green"],
    [0, 11, 1, "Sales team meeting", "blue"], [0, 12, 1, "Instagram DMs", "yellow"], [0, 13, 1, "Client calls", "yellow"],
    [0, 14, 3, "Sales calls", "yellow"], [0, 17, 1, "Sales follow-ups", "green"], [0, 18, 1, "Collecting testimonials", "green"],
    [1, 7, 1, "Calculating macros", "green"], [1, 8, 1, "New client setup", "green"], [1, 9, 1, "Onboarding call", "yellow"],
    [1, 10, 1, "Answering coaches", "yellow"], [1, 11, 1, "Writing scripts", "green"], [1, 12, 1, "Check-in reminders", "green"],
    [1, 13, 1, "Client calls", "yellow"], [1, 14, 3, "Sales calls", "yellow"], [1, 17, 1, "Updating pipeline", "green"],
    [1, 18, 1, "VIP client call", "blue"],
    [2, 7, 1, "Writing meal plans", "yellow"], [2, 8, 1, "Sending invoices", "green"], [2, 9, 1, "Sorting emails", "green"],
    [2, 10, 1, "Training new coach", "yellow"], [2, 11, 1, "Checking ads", "blue"], [2, 12, 1, "Instagram DMs", "yellow"],
    [2, 13, 1, "Client calls", "yellow"], [2, 14, 3, "Sales calls", "yellow"], [2, 17, 1, "Renewal reminders", "green"],
    [2, 18, 1, "Filming reels", "blue"],
    [3, 7, 1, "Writing captions", "green"], [3, 8, 1, "New client setup", "green"], [3, 9, 1, "Onboarding call", "yellow"],
    [3, 10, 1, "Answering coaches", "yellow"], [3, 11, 1, "Renewal calls", "yellow"], [3, 12, 1, "Group coaching call", "yellow"],
    [3, 13, 1, "Client calls", "yellow"], [3, 14, 2, "Sales calls", "yellow"], [3, 16, 1, "Closing big deal", "blue"],
    [3, 17, 1, "Researching leads", "green"], [3, 18, 1, "Editing reels", "yellow"],
    [4, 7, 1, "Head coach 1:1", "blue"], [4, 8, 2, "Revenue report", "green"], [4, 10, 1, "Team commissions", "green"],
    [4, 11, 1, "Progress reports", "green"], [4, 12, 1, "Instagram DMs", "yellow"], [4, 13, 1, "Client calls", "yellow"],
    [4, 14, 1, "Program launch", "blue"], [4, 15, 1, "Scheduling posts", "green"], [4, 16, 2, "Sales calls", "yellow"], [4, 18, 1, "Plan the week", "blue"],
    [5, 9, 2, "Weekly check-ins", "yellow"], [5, 11, 1, "Designing carousels", "green"], [5, 12, 2, "Filming reels", "blue"],
] as const;

// Calendar 1, "The real problem": the week before the sort, every block the same colour.
export const COACH_WEEK = {
  ...AD_WEEK,
  title: "Coach's calendar at €40k/mo",
  summary: "Monday to Friday booked from 7 am to 7 pm, plus Saturday: client calls, check-ins, sales calls, admin, team questions, and content, all done by the coach.",
  events: AD_WEEK_EVENTS,
  showTones: false,
  // Phones show one day at a time (10 Dec, Przemek's pick of the phone mock-ups)
  phoneDayHint: "Tap a day to see it",
} as const;

// Calendar 2, "How to fix it": the same week sorted into red, yellow and green.
export const SORTED_WEEK = {
  ...AD_WEEK,
  title: "Only 10 hours really need you",
  summary: "The same 65-hour week sorted by color: 10 hours only the coach should do, 35 hours the team should do, and 20 hours AI should do on its own.",
  events: AD_WEEK_EVENTS,
  // Phones: one day at a time like calendar 1, the colour buttons sit inside the card (10 Dec, his option E)
  phoneDayHint: "Tap a day or a color",
} as const;

// Calendar 3, "How to fix it": what's left once yellow and green are gone. 6 hours a day, 30 on growth (3× the 10 red hours).
// Calendar 3 (all red): parked 1 Dec, taken out of How to fix it; it moves to another section later.
// Its payoff line was: "6 hours a day instead of 12, and 3 times the hours on growth."
export const GROWTH_WEEK = {
  ...AD_WEEK,
  title: "A €100k/mo coach's calendar",
  summary: "Monday to Friday from 9 am to 3 pm, 30 hours in total, all on work only the coach can do: filming, a new program and its launch, a masterclass, partnerships, the numbers, and leading the team.",
  events: [
    [0, 9, 1, "Sales team meeting", "blue"], [0, 10, 3, "Filming reels", "blue"], [0, 13, 2, "Closing big deal", "blue"],
    [1, 9, 1, "VIP client call", "blue"], [1, 10, 2, "YouTube video", "blue"], [1, 12, 1, "Head coach 1:1", "blue"],
    [1, 13, 2, "Building new funnel", "blue"],
    [2, 9, 3, "Recording program", "blue"], [2, 12, 2, "Podcast guesting", "blue"], [2, 14, 1, "New sales manager", "blue"],
    [3, 9, 2, "Program launch", "blue"], [3, 11, 2, "Free masterclass", "blue"], [3, 13, 1, "Closer call review", "blue"],
    [3, 14, 1, "Financial modeling", "blue"],
    [4, 9, 1, "Instagram live", "blue"], [4, 10, 2, "Brand partnership", "blue"], [4, 12, 1, "Ad strategy", "blue"],
    [4, 13, 1, "Content planning", "blue"], [4, 14, 1, "Plan the week", "blue"],
  ],
  // Phones: one day at a time, the same as calendar 1 (10 Dec, his note)
  phoneDayHint: "Tap a day to see it",
} as const;

// "The real problem" story, three steps. Each line is one desktop line (the columns are 3 lines each);
// on smaller screens the lines run together. **text** = bold.
export const PROBLEM_STEPS = [
  { id: 'beginning', lines: ['**At the beginning**, you coached', 'every client, scheduled every', 'sales call, and edited every reel.'] },
  { id: 'took-off', lines: ['**Then the business took off**, so', 'you hired your first coach,', 'setter, and video editor.'] },
  { id: 'busier', lines: ['But the more clients you signed', 'and the bigger your team got,', '**the busier your week became**.'] },
];

// What you get: 3 tabs (his picks 9 Dec, review pages what-you-get-v10 + connect-links). Copy: lp-copy-v5 §6
export const WHAT_YOU_GET_TABS = [
  { id: 'os', label: 'Operating System' },
  { id: 'ai', label: 'AI Brain' },
  { id: 'connect', label: 'Power of both' },
] as const;

// Long system screens that drift through the Operating System tab, CEO first
export const SYSTEM_SCREENS = [
  { id: 'ceo', name: 'CEO' },
  { id: 'marketing', name: 'Marketing' },
  { id: 'sales', name: 'Sales' },
  { id: 'clients', name: 'Clients' },
  { id: 'finance', name: 'Finance' },
  { id: 'team', name: 'Team' },
] as const;
export const SCREEN_DRAG_HINT = 'Pinch to zoom';

// Power of both tab (was "Connect the two", then "Your week", until 9 Dec): 3 tap cards (10 Dec, mock v4). Closed = icon + name
// (lines = how the name breaks on the tile); open = lead + bold (bold = its 2 phone lines, one line on desktop), 3 calendar blocks, hours line. Yellow = the team, green = AI agents,
// blue = you; the blocks and hours match the How to fix calendar (blue = calendar 2's own "only you" blocks, AD_WEEK_EVENTS)
// Power of both: the button on each tile, and the line under each card's hours
export const CONNECT_OPEN_LABEL = 'Open';
export const CONNECT_HOURS_UNIT = 'hours a week';

export const CONNECT_CARDS = [
  {
    tone: 'yellow',
    title: 'Operating System',
    lines: ['Operating', 'System'],
    lead: 'An organized workspace where your business lives',
    bold: ['to make your team', 'fully independent.'],
    blocks: [['Updating workouts', 'Mon · 8 am'], ['Writing meal plans', 'Wed · 7 am'], ['Weekly check-ins', 'Sat · 9 am']],
    hours: 35,
    after: 'handed to your team',
  },
  {
    tone: 'green',
    title: 'AI Brain',
    lines: ['AI', 'Brain'],
    lead: 'Your own AI agents connected to the operating system',
    bold: ['to take the manual', 'work off your plate.'],
    blocks: [['Sending invoices', 'Wed · 8 am'], ['Team commissions', 'Fri · 10 am'], ['Designing carousels', 'Sat · 11 am']],
    hours: 20,
    after: 'handed to AI agents',
  },
  {
    tone: 'blue',
    title: 'Combine both',
    lines: ['Combine both'],
    lead: 'Your team and your AI agents work from one system',
    bold: ['to free up your', 'busy schedule.'],
    blocks: [['Sales team meeting', 'Mon · 11 am'], ['Filming reels', 'Wed · 6 pm'], ['Closing big deal', 'Thu · 4 pm']],
    hours: 10,
    after: 'left that really need you',
  },
] as const;
