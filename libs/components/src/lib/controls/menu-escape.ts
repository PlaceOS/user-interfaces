/** Documents that already have the listener */
const _installed = new WeakSet<Document>();

/**
 * Keep an Escape that closes a CDK menu from also closing the dialog that
 * the menu is in. `provideControls()` calls it at startup.
 *
 * The CDK menu closes on Escape and calls `preventDefault()`, but the event
 * continues to `body`. There the CDK overlay keyboard dispatcher gives it to
 * the top overlay that listens for keys, which is the dialog, because the
 * menu overlay has closed. The dialog then closes too. `app-select` and
 * `app-autocomplete` stop their Escape for the same reason.
 *
 * The listener is on `body` and is added before the first overlay opens, so
 * it runs before the dispatcher, which adds its own listener on `body` when
 * an overlay opens.
 */
export function installMenuEscapeGuard(doc: Document) {
    if (_installed.has(doc)) return;
    _installed.add(doc);
    doc.body.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !event.defaultPrevented) return;
        const target = event.target as Element | null;
        if (target?.closest?.('.cdk-menu, .cdk-menu-bar')) {
            event.stopImmediatePropagation();
        }
    });
}
