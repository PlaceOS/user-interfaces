/** Time a ripple stays in the DOM. It matches the `ripple` animation in application.css */
const RIPPLE_MS = 500;

/** Documents that already have the listener */
const _installed = new WeakSet<Document>();

/**
 * Show a ripple from the pointer on press of any element with a `ripple`
 * attribute. One listener on the document serves the whole app, so elements
 * only need the attribute. `provideControls()` calls it at startup.
 * Set `ripple="false"` (or bind `[attr.ripple]`) to turn it off for an element.
 */
export function installRipple(doc: Document) {
    if (_installed.has(doc)) return;
    _installed.add(doc);
    const reduce_motion = doc.defaultView?.matchMedia?.(
        '(prefers-reduced-motion: reduce)',
    );
    doc.addEventListener(
        'pointerdown',
        (event) => {
            const target = event.target as Element | null;
            const host = target?.closest?.<HTMLElement>('[ripple]');
            if (
                !host ||
                host.getAttribute('ripple') === 'false' ||
                host.matches(':disabled, [disabled]:not([disabled="false"])') ||
                reduce_motion?.matches
            ) {
                return;
            }
            const rect = host.getBoundingClientRect();
            // Big enough to cover the element from any start point
            const size = Math.hypot(rect.width, rect.height) * 2;
            const wave = doc.createElement('span');
            wave.className = 'ripple-wave';
            wave.style.width = wave.style.height = `${size}px`;
            wave.style.left = `${event.clientX - rect.left - size / 2}px`;
            wave.style.top = `${event.clientY - rect.top - size / 2}px`;
            host.appendChild(wave);
            setTimeout(() => wave.remove(), RIPPLE_MS);
        },
        { passive: true },
    );
}
