import type { MouseEvent } from 'react';
import { prefersReducedMotion } from '@/lib/drift-row';

// Same-page links (#booking): next/link ignores a click when the URL already holds that hash,
// so after the first click every other button went dead. Scroll to the section on every click instead:
// smooth, or a jump for visitors who prefer reduced motion.
export function scrollToSection(e: MouseEvent<HTMLAnchorElement>, id: string) {
  // Cmd / Ctrl / Shift / Alt or a middle click keep the browser's own behaviour (new tab, new window)
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  history.replaceState(null, '', `#${id}`);
}
