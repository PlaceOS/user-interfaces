import { DOCUMENT } from '@angular/common';
import {
    effect,
    EnvironmentInjector,
    inject,
    makeEnvironmentProviders,
    provideEnvironmentInitializer,
} from '@angular/core';
import { toasts } from 'libs/common/src/lib/notifications';
import { installMenuEscapeGuard } from './menu-escape';
import { installRipple } from './ripple';

/**
 * Set up the shared controls of an application. Add it to the providers in
 * `app.config.ts`. It turns on the `ripple` attribute, keeps an Escape that
 * closes a menu from closing its dialog, and shows the toasts made with
 * `notify()`. The toast code loads on the first toast, so it is
 * not in the initial bundle.
 */
export function provideControls() {
    return makeEnvironmentProviders([
        provideEnvironmentInitializer(() => {
            const doc = inject(DOCUMENT);
            installRipple(doc);
            installMenuEscapeGuard(doc);
            const injector = inject(EnvironmentInjector);
            const watcher = effect(
                () => {
                    if (!toasts().length) return;
                    watcher.destroy();
                    import('./toast-outlet').then(
                        ({ attachToastOutlet }) => attachToastOutlet(injector),
                        (error) =>
                            console.error('Failed to load the toasts', error),
                    );
                },
                { injector },
            );
        }),
    ]);
}
