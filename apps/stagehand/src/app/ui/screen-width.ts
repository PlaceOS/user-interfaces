import { Signal, signal } from '@angular/core';

/** Tailwind breakpoints, in pixels, that the Stagehand layout changes at */
export const BREAKPOINTS = { sm: 640, md: 768, lg: 1024 } as const;
export type Breakpoint = keyof typeof BREAKPOINTS;

const _signals = new Map<Breakpoint, Signal<boolean>>();

/**
 * Signal that is true while the window is narrower than the breakpoint.
 * It updates when the width changes, for example when a foldable phone
 * opens or closes. Tables use it to hide less important columns.
 */
export function widthBelow(breakpoint: Breakpoint): Signal<boolean> {
    const existing = _signals.get(breakpoint);
    if (existing) return existing;
    const query =
        typeof matchMedia === 'function'
            ? matchMedia(`(max-width: ${BREAKPOINTS[breakpoint] - 1}px)`)
            : null;
    const below = signal(!!query?.matches);
    query?.addEventListener('change', (event) => below.set(event.matches));
    const readonly = below.asReadonly();
    _signals.set(breakpoint, readonly);
    return readonly;
}
