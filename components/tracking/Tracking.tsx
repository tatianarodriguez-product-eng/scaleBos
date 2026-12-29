'use client';

import { useEffect } from 'react';
import { startTracking } from '@/lib/tracking';

// Renders nothing: starts the trackers in the browser, once the visitor accepts cookies
export function Tracking() {
  useEffect(() => startTracking(), []);
  return null;
}
