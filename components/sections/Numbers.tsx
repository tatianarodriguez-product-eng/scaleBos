import type { ReactNode } from "react";
import { numbers, numbersClients as clients, numbersDays as days, numbersFinance, numbersTools as tools, numbersWeekLegend as legend } from "@/lib/content";
import { NumberCard } from "@/components/ui/NumberCard";

// 4 flip cards, 2×2 on desktop (row by row: €80k+, 120h+ / 90%, 5+ tools), stacked on phones.
// Operating System = yellow, AI Brain = green: the same key as the ad calendars.
// Front = the number + what it means; back = a small screen from the workspace that shows it.

function Screen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="w-full max-w-95 overflow-hidden rounded-xl border border-border-soft bg-card text-small shadow-subtle" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-border-soft bg-screen-bar px-3 py-2.25 text-small font-bold text-foreground">
        <i className="h-1.75 w-1.75 rounded-full bg-screen-dot" />
        <i className="h-1.75 w-1.75 rounded-full bg-screen-dot" />
        <i className="h-1.75 w-1.75 rounded-full bg-screen-dot" />
        <span className="ml-1.5">{title}</span>
      </div>
      {children}
    </div>
  );
}

function Row({ label, value, total = false }: { label: string; value: ReactNode; total?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-screen-line px-3 py-2 text-muted last:border-b-0">
      {total ? <strong className="font-bold text-foreground">{label}</strong> : <span className="whitespace-nowrap">{label}</span>}
      {value}
    </div>
  );
}

const pill = "rounded-full px-2 py-0.75 text-mini font-bold";
const total = (v: string) => <span className={`${pill} bg-primary-soft font-extrabold text-primary`}>{v}</span>;
const renewed = <span className={`${pill} bg-success-soft text-success-deep`}>Renewed</span>;
// Costs you no longer pay / tools you drop: soft red, crossed out (red = the pain, as in the ad calendars).
const cut = (v: string) => <span className={`${pill} bg-danger-soft text-danger line-through decoration-danger/60`}>{v}</span>;
const due = <span className={`${pill} bg-warning-soft text-warning-deep`}>Check-in</span>;
const cellBase = "mt-1 block h-5.5 rounded-[0.3125rem] text-center text-mini font-bold leading-5.5";

const screens: Record<(typeof numbers)[number]["id"], ReactNode> = {
  money: (
    <Screen title="Finance">
      {numbersFinance.map((r) => (
        <Row key={r.label} label={r.label} value={cut(r.value)} />
      ))}
      <Row label="This year" value={total("€80k+")} total />
    </Screen>
  ),
  time: (
    <Screen title="Your week">
      <div className="grid grid-cols-5 gap-1.5 px-3 py-2.5">
        {days.map((d) => (
          <div key={d} className="text-center text-mini font-bold text-muted">
            {d}
            <span className={`${cellBase} bg-warning text-foreground`}>+3h</span>
            <span className={`${cellBase} bg-success text-white`}>+3h</span>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-4 px-3 pb-2.5 text-mini font-bold text-muted">
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-warning" />{legend.team}</span>
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-success" />{legend.ai}</span>
      </div>
      <Row label="Time back this week" value={total("30 hours")} total />
    </Screen>
  ),
  retention: (
    <Screen title="Clients">
      {clients.map((c) => (
        <Row key={c.name} label={c.name} value={<span className="flex items-center gap-2 whitespace-nowrap lg:gap-3">{c.date}{c.renewed ? renewed : due}</span>} />
      ))}
      <Row label="9 in 10 renew" value={total("90%")} total />
    </Screen>
  ),
  tools: (
    <Screen title="Your tools">
      <div className="grid grid-cols-5 gap-1.5 px-3 pt-2.5">
        {tools.map((t) => (
          <div key={t} className="text-center text-mini font-bold text-muted">
            {t}
            <span className={`${cellBase} bg-danger-soft text-danger`}>✕</span>
            <span className="mt-1 block h-5.5 text-small leading-5.5 text-primary">↓</span>
          </div>
        ))}
      </div>
      <div className="mx-3 mt-0 mb-2.5 h-5.5 rounded-[0.3125rem] bg-primary text-center text-mini font-bold leading-5.5 text-white">One AI-powered workspace</div>
      <Row label="Tools replaced" value={total("5+")} total />
    </Screen>
  ),
};

export default function NumbersSection() {
  return (
    <section aria-labelledby="numbers-title" className="bg-navy-muted">
      <div className="mx-auto w-full max-w-page px-5 md:px-8 py-14 lg:py-24">
        <div className="lg:mx-auto lg:max-w-192 lg:text-center">
          <p className="text-tag font-bold uppercase text-primary">By the numbers</p>
          <h2 id="numbers-title" className="text-h2 lg:text-h2-lg font-bold text-foreground mt-3 text-balance lg:mt-4">
            Different coaching niches,
            <br className="hidden lg:block" /> same outcomes
          </h2>
        </div>

        <ul className="mt-6 grid auto-rows-fr gap-4 md:grid-cols-2 lg:mt-14 lg:gap-6">
          {numbers.map((n, i) => (
            <li key={n.id}>
              <NumberCard value={n.value} label={n.label} line={n.line} index={i}>
                {screens[n.id]}
              </NumberCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
