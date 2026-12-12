import { CostCard } from "@/components/ui/CostCard";
import { FigmaGrowth, FigmaHealth, FigmaMoney } from "@/components/ui/FigmaIcons";
import { COSTS } from "@/lib/content";

// Icon per card (copy lives in lib/content.ts)
const COST_ICONS = {
  money: <FigmaMoney className="h-5.75 w-8" />,
  growth: <FigmaGrowth className="h-8 w-8" />,
  health: <FigmaHealth className="h-8 w-8" />,
} as const;

// Figma: desktop centred · mobile left-aligned
export function HiddenCost() {
  // lg: at least one full screen tall, content centred, so no light section peeks in above or below while it is on screen
  return (
    <section aria-labelledby="cost-title" className="bg-navy text-white lg:flex lg:min-h-[min(100svh,64rem)] lg:items-center">
      <div className="mx-auto w-full max-w-page px-5 md:px-8 py-14 lg:py-24 lg:text-center">
        <p className="text-tag font-bold uppercase text-primary-soft">The hidden cost</p>
        <h2 id="cost-title" className="text-h2 lg:text-h2-lg font-bold text-pretty mt-3 text-white lg:mx-auto lg:mt-4 lg:max-w-192">
          You didn&apos;t start a business<br className="hidden lg:block" /> to become its 24/7 employee
        </h2>
        <div className="text-body lg:text-body-lg mt-6 space-y-4 text-white/65 lg:mx-auto lg:max-w-147 [&_strong]:font-bold [&_strong]:text-white">
          <p>
            You&apos;re <strong>working 12-hour days</strong>, mostly on repetitive<br className="hidden lg:block" /> manual work that barely
            moves the business forward.
          </p>
          <p>
            You&apos;ve tried joining <strong>coaching programs, hiring assistants,<br className="hidden lg:block" /> and paying for
            tools</strong> that were supposed to help.
          </p>
          <p>
            But <strong>nothing has changed</strong>, and it&apos;s quietly costing you:
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 text-left md:grid md:grid-cols-3 lg:mx-auto lg:mt-12 lg:max-w-290 lg:gap-6">
          {COSTS.map(({ id, title, body }) => (
            <CostCard key={id} title={title} body={body} icon={COST_ICONS[id]} />
          ))}
        </div>
      </div>
    </section>
  );
}
