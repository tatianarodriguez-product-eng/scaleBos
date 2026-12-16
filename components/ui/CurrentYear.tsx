'use client';

import { useSyncExternalStore } from 'react';

const noSubscribe = () => () => {};
const thisYear = () => new Date().getFullYear();
const noYearOnServer = () => null;

// The footer year, read in the visitor's browser (not at build time) so it never goes stale between deploys
export function CurrentYear() {
  return <>{useSyncExternalStore(noSubscribe, thisYear, noYearOnServer)}</>;
}
