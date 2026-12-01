/** Time a ripple shows. It matches the `ripple` animation in application.css */
const RIPPLE_MS = 500;

/** Documents that already have the listener */
const _installed = new WeakSet<Document>();
/** Timer that ends the ripple of each element */
const _timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

/**
 * Show a ripple from the pointer on press of any element with a `ripple`
 * attribute. One listener on the document serves the whole app, so elements
 * only need the attribute. `provideControls()` calls it at startup.
 * Set `ripple="false"` (or bind `[attr.ripple]`) to turn it off for an element.
 *
 * The ripple is the `::after` of the element, not a child element, so
 * selectors such as `space-x-*` and `last:` do not change during a press.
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
            host.style.setProperty('--ripple-size', `${size}px`);
            host.style.setProperty(
                '--ripple-x',
                `${event.clientX - rect.left - size / 2}px`,
            );
            host.style.setProperty(
                '--ripple-y',
                `${event.clientY - rect.top - size / 2}px`,
            );
            // Remove the class and read the layout, so the animation starts again
            host.classList.remove('rippling');
            void host.offsetWidth;
            host.classList.add('rippling');
            clearTimeout(_timers.get(host));
            _timers.set(
                host,
                setTimeout(() => host.classList.remove('rippling'), RIPPLE_MS),
            );
        },
        { passive: true },
    );
}
