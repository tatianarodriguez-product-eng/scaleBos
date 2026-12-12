import { AuditButton } from "@/components/ui/AuditButton";
import { WhatYouGetTabs } from "@/components/ui/WhatYouGetTabs";

// What you get: 3 tabs (Operating System, AI Brain, Power of both; tab 3 was "Connect the two", then "Your week", until 9 Dec), his picks 9 Dec (review pages what-you-get-v10 + connect-links)
export function WhatYouGet() {
  return (
    <section id="hubs" aria-labelledby="hubs-title" className="bg-primary-soft">
      <div className="mx-auto w-full max-w-page px-5 md:px-8 py-14 lg:py-24">
        <div className="lg:mx-auto lg:max-w-192 lg:text-center">
          <p className="text-tag font-bold uppercase text-primary">What you get</p>
          <h2 id="hubs-title" className="text-h2 lg:text-h2-lg font-bold text-pretty text-foreground mt-3 lg:mt-4">
            An AI-powered operating system<br className="hidden lg:block" /> for coaching businesses
          </h2>
        </div>

        <WhatYouGetTabs />

        <div className="mt-8 flex justify-center lg:mt-14">
          <AuditButton />
        </div>
      </div>
    </section>
  );
}
