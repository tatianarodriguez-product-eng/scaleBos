import { ColourKeyCalendar } from '@/components/ui/ColourKeyCalendar';
import { COLOR_KEY, SHOW_ALL_LABEL, SORTED_WEEK } from '@/lib/content';

// The colour key is a row of pills above the week. The week shows all three colours first;
// clicking a pill leaves only that colour, so "Only 10 hours really need you" proves itself.

export function HowToFix() {
  return (
    <section aria-labelledby="fix-title" className="mx-auto w-full max-w-page px-5 md:px-8 py-14 lg:py-24">
      {/* Same layout as The real problem: centred heading, then the colour key, then the calendar */}
      <div className="lg:text-center">
        <p className="text-tag font-bold uppercase text-primary">How to fix it</p>
        <h2 id="fix-title" className="text-h2 lg:text-h2-lg font-bold text-pretty mt-3 text-foreground lg:mx-auto lg:mt-4 lg:max-w-192">
          Start by organizing your week<br className="hidden lg:block" /> into 3 colors
        </h2>
      </div>

      <ColourKeyCalendar colourKey={COLOR_KEY} showAllLabel={SHOW_ALL_LABEL} calendar={SORTED_WEEK} />
    </section>
  );
}
