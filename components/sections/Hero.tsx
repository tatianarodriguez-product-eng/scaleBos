import Image from "next/image";
import { AuditButton } from "@/components/ui/AuditButton";

export function Hero() {
  return (
    <div className="relative overflow-x-clip">
      <section id="hero" aria-labelledby="hero-title" className="mx-auto w-full max-w-page px-5 md:px-8 pt-8 pb-10 lg:py-16 lg:flex lg:min-h-[min(100svh_-_5rem,64rem)] lg:flex-col lg:justify-center">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,693fr)_minmax(0,483fr)] lg:items-center lg:gap-10">
          {/* Left: copy */}
          {/* Phones: headline to subhead 8px, so the visible gap matches tag to headline (20px each, 10 Dec, his note); subhead to button 16px, so its visible gap matches button to steps (10 Dec) */}
          <div className="flex flex-col gap-2 lg:gap-0">
            {/* Tag + headline: 12px apart on phones, 24px from lg (the same gap relative to the headline size) */}
            <div className="flex flex-col gap-3 lg:gap-6">
              <p className="text-tag font-bold uppercase text-primary max-sm:text-mini max-sm:tracking-wider">
                For fitness, nutrition, & health coaches
              </p>

              <h1
                id="hero-title"
                className="text-display font-extrabold text-foreground lg:text-display-lg"
              >
                Scale past €100k/mo
                <br />
                without <em className="text-gradient-chaos italic">operational chaos</em>
                <br /><span className="xl:whitespace-nowrap">and <span className="text-gradient-blue">save 30+ hours</span> a week</span>
              </h1>
            </div>

            {/* Phones: fixed 3-line shape, each line longer than the last; the size eases down on phones under 390px so the last line fits (30 Dec) */}
            <p className="text-body-lg leading-6.75 text-muted max-sm:text-[clamp(0.98rem,calc((100vw-2.5rem)/20.4),1.0625rem)] lg:mt-6 lg:max-w-170 lg:text-balance lg:text-title-lg lg:leading-9.5 lg:font-normal lg:tracking-normal">
              I install a done-for-you, <strong className="font-semibold text-foreground">AI-powered <br className="sm:hidden" />operating system</strong><br className="hidden xl:inline" /> <span className="xl:whitespace-nowrap">so your team and <br className="sm:hidden" />AI agents can free up your busy&nbsp;schedule.</span>
            </p>

            {/* Button + how the free audit works. Side by side from xl (1280px), stacked below that */}
            <div className="mt-2 flex flex-col gap-5 lg:mt-10 xl:flex-row xl:items-center xl:gap-4.5">
              <AuditButton className="self-start xl:shrink-0 xl:self-center" />
              {/* <ol className="flex flex-col gap-2.5 xl:border-l-2 xl:border-primary-soft xl:pl-4.5">
                {AUDIT_STEPS.map((step, i) => (
                  <li key={step} className="flex items-center gap-2.5 text-body leading-5.5 text-foreground lg:text-body-lg xl:whitespace-nowrap">
                    <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-small font-bold text-primary" aria-hidden="true">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol> */}
            </div>
          </div>

          {/* Right: founder photo */}
          <div className="relative w-full md:mx-auto md:max-w-md lg:mx-0 lg:max-w-115 lg:justify-self-end">
            <div className="bg-(image:--gradient-photo-glow) pointer-events-none absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 lg:h-225 lg:w-225" aria-hidden="true" />
            <div className="relative rounded-2xl bg-card p-2 shadow-photo lg:p-3 lg:shadow-photo-lg">
              <div className="relative aspect-[334/322] overflow-hidden rounded-lg bg-slate lg:aspect-[436/470]">
                <Image
                  src="/images/przemek-hero.jpg"
                  alt="Przemek, founder of ScaleBos"
                  fill
                  priority
                  className="object-cover object-[center_40%]"
                  sizes="(max-width: 48rem) 92vw, 28rem"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-(image:--gradient-photo-fade) px-5 pt-10 pb-4.5 lg:gap-0 lg:px-4 lg:pb-4">
                  <p className="text-body leading-6 font-bold text-white lg:text-body-lg lg:leading-6.25">Przemek</p>
                  <p className="text-small leading-4.25 font-semibold text-white/90 lg:leading-4.5 lg:tracking-label">Founder of ScaleBos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
