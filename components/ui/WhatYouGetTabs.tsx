'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import { WHAT_YOU_GET_TABS } from '@/lib/content';
import { ConnectTheTwo } from '@/components/ui/ConnectTheTwo';
import { ScreenDrift } from '@/components/ui/ScreenDrift';
import { LinkIcon, OfficeIcon, SparkleIcon } from '@/components/ui/UiIcons';

type TabId = (typeof WHAT_YOU_GET_TABS)[number]['id'];

const TAB_ICONS = { os: OfficeIcon, ai: SparkleIcon, connect: LinkIcon } as const;

// The AI Brain is a live page of its own: public/ai-brain.html on desktop, public/ai-brain-phone.html (the same map, laid out top to bottom) below lg.
// Both draw from public/ai-brain-map.js. The phone page is 600px tall at every phone width (compacted 10 Dec: smaller orbs, tighter gaps), so its frame is fixed at that height
// and sits centred in the panel; no tap hint under it (dropped 10 Dec, his note)
function AiBrain() {
  return (
    <>
      <iframe src="/ai-brain.html" title="The AI Brain: context, agents and tools" loading="lazy" className="hidden size-full border-0 lg:block" />
      <iframe src="/ai-brain-phone.html" title="The AI Brain: context, agents and tools" loading="lazy" className="block h-[37.5rem] w-full border-0 lg:hidden" />
    </>
  );
}

const PANELS: Record<TabId, () => React.JSX.Element> = { os: ScreenDrift, ai: AiBrain, connect: ConnectTheTwo };

// Three tabs, one dark frame the size of the page's calendars; Operating System opens first.
// Phones: one fixed height for all three, set by the AI Brain (645px), so switching tabs never moves the page (10 Dec).
// Under 360px it can grow instead, so Power of both is never cut off
export function WhatYouGetTabs() {
  const [active, setActive] = useState<TabId>('os');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const Panel = PANELS[active];

  // Arrow keys move between tabs (the standard tablist pattern)
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (index + step + WHAT_YOU_GET_TABS.length) % WHAT_YOU_GET_TABS.length;
    setActive(WHAT_YOU_GET_TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div className="mt-7 flex justify-center lg:mt-10">
        <div role="tablist" aria-label="What you get" className="grid w-full grid-cols-[auto_auto_auto] gap-0.5 rounded-full bg-card p-1 shadow-card lg:inline-grid lg:grid-cols-3 lg:w-auto lg:gap-1 lg:p-1.5">
          {WHAT_YOU_GET_TABS.map(({ id, label }, index) => {
            const Icon = TAB_ICONS[id];
            const selected = id === active;
            return (
              <button
                key={id}
                ref={(el) => { tabRefs.current[index] = el; }}
                type="button"
                role="tab"
                id={`wyg-tab-${id}`}
                aria-controls="wyg-panel"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(id)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className={`flex h-11 items-center justify-center gap-2.5 rounded-full px-2 text-center text-small leading-tight font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-13 lg:px-7 lg:text-body-lg lg:whitespace-nowrap ${selected ? 'bg-primary text-primary-foreground shadow-tab' : 'text-muted hover:bg-navy-muted hover:text-foreground'}`}
              >
                <Icon className="hidden size-5.5 flex-none lg:block" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={active}
        role="tabpanel"
        id="wyg-panel"
        aria-labelledby={`wyg-tab-${active}`}
        className="mx-auto mt-6 w-full animate-panel-in overflow-hidden rounded-2xl border border-frame-edge bg-navy text-left shadow-stage motion-reduce:animate-none content-center max-lg:min-h-[40.3125rem] min-[22.5rem]:max-lg:h-[40.3125rem] lg:mt-10 lg:h-[42.1875rem] lg:max-w-[68.75rem]"
      >
        <Panel />
      </div>
    </>
  );
}
