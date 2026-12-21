import { Fragment } from 'react';
import { WeekCalendar } from '@/components/ui/WeekCalendar';
import { COACH_WEEK, PROBLEM_STEPS } from '@/lib/content';

// Bold marker in the content lines: **text**
const BOLD_MARKER = /\*\*(.+?)\*\*/;

function StepLine({ line }: { line: string }) {
  return line.split(BOLD_MARKER).map((part, i) => (i % 2 === 1 ? <strong key={part}>{part}</strong> : part));
}

export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="mx-auto w-full max-w-page px-5 md:px-8 pt-14 pb-14 lg:pt-24 lg:pb-24">
      {/* Desktop: centred like The hidden cost, the story under the heading, then the calendar */}
      <div className="lg:text-center">
        <p className="text-tag font-bold uppercase text-primary">The real problem</p>
        <h2 id="problem-title" className="text-h2 lg:text-h2-lg font-bold text-pretty mt-3 text-foreground lg:mx-auto lg:mt-4 lg:max-w-192">
          Your business grew,<br /> and so did the chaos <span className="whitespace-nowrap">behind it</span>
        </h2>
      </div>

      {/* The story in three steps: one white card (11 Dec: white like the other cards), three columns, fixed desktop line breaks so every column is 3 lines; each text block is centred in its column so the gaps either side of a divider match */}
      <ol className="mt-8 grid rounded-3xl bg-card p-6 shadow-subtle lg:mx-auto lg:mt-12 lg:w-(--media-width) lg:grid-cols-3 lg:px-0 lg:py-10">
        {PROBLEM_STEPS.map((step) => (
          <li
            key={step.id}
            className="border-b border-indigo-soft py-5 first:pt-0 last:border-b-0 last:pb-0 lg:border-b-0 lg:border-r lg:px-8 lg:py-0 lg:last:border-r-0"
          >
            <p className="text-pretty lg:mx-auto lg:w-fit text-body lg:text-body-lg text-muted [&_strong]:font-semibold [&_strong]:text-foreground">
              {step.lines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && <br className="hidden xl:block" />}
                  {i > 0 && ' '}
                  <StepLine line={line} />
                </Fragment>
              ))}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 lg:mx-auto lg:mt-12 lg:w-(--media-width)">
        <WeekCalendar {...COACH_WEEK} />
      </div>
    </section>
  );
}
