'use client';

import { ArrowRightIcon } from '@/components/ui/UiIcons';
import Link from "next/link";
import { scrollToSection } from "@/lib/scroll-to-section";

type Props = {
  className?: string;
  variant?: "primary" | "onBlue";
};

// Mobile = hugs the label, 48px tall (full width + 56 felt oversized, 10 Dec) · desktop = 342x64, 17/24 · desktop = 342x64, 17/24
export function AuditButton({ className = "", variant = "primary" }: Props) {
  const styles =
    variant === "onBlue"
      ? "bg-white text-primary hover:bg-white/95"
      : "bg-primary text-primary-foreground hover:bg-primary-hover lg:shadow-cta";

  return (
    <Link
      href="#booking"
      onClick={(e) => scrollToSection(e, "booking")}
      className={`inline-flex h-12 w-auto items-center justify-center gap-2.5 rounded-lg px-6 text-body leading-5.5 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:h-16 lg:gap-3 lg:px-6 lg:text-body-lg lg:leading-6 lg:tracking-button ${styles} ${className}`}
    >
      Book your free system audit
      <ArrowRightIcon className="h-4 w-4 shrink-0" />
    </Link>
  );
}
