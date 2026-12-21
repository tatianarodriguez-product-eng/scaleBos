import type { ReactNode } from 'react';

interface CostCardProps {
  title: string;
  body: readonly string[]; // lines; wide screens break between them, so every card reads as exactly 3 lines
  icon: ReactNode;
}

// Open card for The hidden cost (option C, his pick 9 Dec): the Roadmap card style, cost readable without a click.
// Red icon (it is a cost: his call 9 Dec) with the title beside it in one row, then the three lines.
export function CostCard({ title, body, icon }: CostCardProps) {
  return (
    <article className="flex flex-col rounded-2xl bg-white p-5 text-left shadow-cost-card lg:p-7">
      <div className="flex items-center gap-4 md:max-lg:flex-col md:max-lg:items-start">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-danger-soft/40 text-danger" aria-hidden="true">
          {icon}
        </span>
        <h3 className="text-title lg:text-title-lg font-bold text-foreground">{title}</h3>
      </div>
      <p className="text-body lg:text-body-lg mt-4 text-muted">
        {body.map((line, i) => (
          <span key={i}>
            {line}
            {i < body.length - 1 && (
              <>
                <span className="xl:hidden"> </span>
                <br className="hidden xl:block" />
              </>
            )}
          </span>
        ))}
      </p>
    </article>
  );
}
