import { type Ref } from 'react';
import { CONNECT_CARDS, CONNECT_HOURS_UNIT, CONNECT_OPEN_LABEL } from '@/lib/content';
import { CloseIcon, LinkIcon, LongArrowDownIcon, OfficeIcon, PlusIcon, SparkleIcon } from '@/components/ui/UiIcons';

export type ConnectCard = (typeof CONNECT_CARDS)[number];

// Colours follow the How to fix calendar: yellow = the team, green = AI, blue = you
const TONES = {
  yellow: { icon: 'bg-warning-soft text-warning-deep', block: 'bg-warning-soft border-warning', hours: 'text-warning-deep', Icon: OfficeIcon },
  green: { icon: 'bg-success-soft text-success-deep', block: 'bg-success-soft border-success', hours: 'text-success-deep', Icon: SparkleIcon },
  blue: { icon: 'bg-primary-soft text-primary', block: 'bg-primary-soft border-primary', hours: 'text-primary', Icon: LinkIcon },
} as const;

const BLOCK = 'flex h-11 items-center justify-between gap-3 rounded-lg border-l-3 px-3.5 text-body font-semibold text-foreground lg:h-12';

// Closed: icon, name and a blue Open button (10 Dec: the corner plus was missed). The buttons pulse 3 times when the tab opens
export function ConnectTile({ card, index, onOpen, ref }: { card: ConnectCard; index: number; onOpen: (index: number) => void; ref: Ref<HTMLButtonElement> }) {
  const { icon, Icon } = TONES[card.tone];
  return (
    <button
      ref={ref}
      type="button"
      aria-haspopup="dialog"
      aria-label={`${CONNECT_OPEN_LABEL} ${card.title}`}
      onClick={() => onOpen(index)}
      className="group flex flex-col items-center justify-center gap-3.5 rounded-2xl bg-card px-3 py-4 text-center transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-bright active:scale-97 lg:gap-4 lg:hover:-translate-y-1 lg:hover:shadow-tile-hover"
    >
      <span className={`grid size-15 place-items-center rounded-2xl lg:size-16 ${icon}`}>
        <Icon className="size-7 lg:size-7.5" />
      </span>
      <span className="text-title font-bold text-foreground lg:text-title-lg">
        {card.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
      <span className="inline-flex animate-open-nudge items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-small font-semibold text-primary-foreground transition-colors group-hover:bg-primary-deep motion-reduce:animate-none lg:px-3.5 lg:text-body">
        <PlusIcon className="size-3 lg:size-3.5" />
        {CONNECT_OPEN_LABEL}
      </span>
    </button>
  );
}

// Open: header (icon, name, close), the sentence (phones: the bold half runs on after the grey, 3 lines; desktop: on its own line, 10 Dec his note),
// three blocks, the hours under a hairline.
// All three cards share one box (the tallest); spare room spreads evenly between the parts
export function ConnectDetail({ card, onClose, ref }: { card: ConnectCard; onClose: () => void; ref?: Ref<HTMLButtonElement> }) {
  const { icon, block, hours, Icon } = TONES[card.tone];
  return (
    <div className="flex h-full flex-col justify-between gap-4 lg:gap-5">
      <div className="flex items-center gap-3">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${icon}`}>
          <Icon className="size-5" />
        </span>
        <h3 className="flex-1 text-title font-bold text-foreground">{card.title}</h3>
        <button
          ref={ref}
          type="button"
          onClick={onClose}
          aria-label={`Close ${card.title}`}
          className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-close transition-colors hover:bg-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-bright"
        >
          <CloseIcon className="size-4" />
        </button>
      </div>
      <p className="text-body text-balance text-muted lg:text-body-lg">
        {card.lead}{' '}
        <strong className="font-semibold text-foreground lg:block">{card.bold.join(' ')}</strong>
      </p>
      <ul className="grid gap-2.5">
        {card.blocks.map(([task, time]) => (
          <li key={task} className={`${BLOCK} ${block}`}>
            {task}
            <span className="whitespace-nowrap text-small font-medium text-subtle">{time}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3.5 border-t border-border pt-4 lg:pt-5">
        <span className={`min-w-[1.2em] pb-0.5 text-hours font-extrabold tabular-nums ${hours}`}>{card.hours}</span>
        <p className="text-body leading-snug text-muted">
          <strong className="block font-bold text-foreground">{CONNECT_HOURS_UNIT}</strong>
          {card.after}
        </p>
      </div>
    </div>
  );
}

// The link between the two tiles, level with their icons. Desktop: a line from tile to tile, plugged into each with a small port, a dot
// running each way along it, the node in the middle. Phones: the node alone (the tiles sit 12px apart). The node sends out a soft ring
export function ConnectLink() {
  return (
    <span aria-hidden="true" className="absolute top-[4.1875rem] left-1/2 z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center lg:top-[3.625rem] lg:h-12 lg:w-32">
      <span className="absolute inset-x-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-primary-bright lg:block" />
      <span className="absolute top-1/2 -left-1 hidden size-2 -translate-y-1/2 rounded-full bg-primary-bright lg:block" />
      <span className="absolute top-1/2 -right-1 hidden size-2 -translate-y-1/2 rounded-full bg-primary-bright lg:block" />
      <span className="absolute inset-x-1.5 top-1/2 hidden lg:block">
        <span className="absolute top-0 size-1.5 -translate-y-1/2 animate-dot-right rounded-full bg-primary-bright shadow-link-dot motion-reduce:hidden" />
        <span className="absolute top-0 size-1.5 -translate-y-1/2 animate-dot-left rounded-full bg-primary-bright shadow-link-dot motion-reduce:hidden" />
      </span>
      <span className="relative grid size-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-link-node lg:size-12">
        <span className="absolute inset-0 animate-link-pulse rounded-full bg-primary-bright motion-reduce:hidden" />
        <LinkIcon className="relative size-4.5 lg:size-5.5" />
      </span>
    </span>
  );
}

// Down arrow into Combine both: one under each top tile on desktop, one in the middle on phones
export function ConnectArrow({ className = 'flex' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`items-center justify-center text-primary-bright ${className}`}>
      <LongArrowDownIcon className="h-6 w-3.5 animate-bob motion-reduce:animate-none lg:h-8 lg:w-4" />
    </span>
  );
}
