import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
    Component,
    DestroyRef,
    effect,
    EnvironmentInjector,
    untracked,
} from '@angular/core';
import { dismissToast, Toast, toasts } from 'libs/common/src/lib/notifications';
import { ApplicationIcon } from 'libs/common/src/lib/types';
import { IconComponent } from '../icon.component';

/** Icon for each toast type. Other types use the info icon */
const TOAST_ICONS: Readonly<Record<string, ApplicationIcon>> = {
    success: { type: 'icon', content: 'done' },
    info: { type: 'icon', content: 'info' },
    error: { type: 'icon', content: 'error' },
    warn: { type: 'icon', content: 'warning' },
    warning: { type: 'icon', content: 'warning' },
    pending: { type: 'icon', content: 'pending' },
};

/** List of the toasts on screen */
@Component({
    selector: 'app-toast-stack',
    template: `
        @for (toast of list(); track toast.id) {
            <div class="toast" [class]="toast.type">
                <div class="toast-icon">
                    <icon [icon]="iconFor(toast.type)" />
                </div>
                <span class="toast-message">{{ toast.message }}</span>
                @if (toast.action) {
                    <button type="button" (click)="act(toast)">
                        {{ toast.action }}
                    </button>
                }
            </div>
        }
    `,
    host: { class: 'toast-stack' },
    imports: [IconComponent],
})
export class ToastStackComponent {
    public readonly list = toasts;

    /** Icon to show at the start of a toast of the given type */
    public iconFor(type: string) {
        return TOAST_ICONS[type] ?? TOAST_ICONS['info'];
    }

    public act(toast: Toast) {
        toast.on_action();
        dismissToast(toast.id);
    }
}

/**
 * Show the toasts made with `notify()` in a CDK overlay pane at the bottom
 * of the screen. It shows above open dialogs. Screen readers get each
 * message from the live announcer; errors interrupt at once.
 * `provideControls()` calls it on the first toast.
 */
export function attachToastOutlet(injector: EnvironmentInjector) {
    const overlay = injector.get(Overlay);
    const announcer = injector.get(LiveAnnouncer);
    const overlay_ref = overlay.create({
        positionStrategy: overlay
            .position()
            .global()
            .centerHorizontally()
            .bottom('0'),
        panelClass: 'toast-pane',
    });
    const portal = new ComponentPortal(ToastStackComponent, null, injector);
    /** Id of the newest toast shown so far */
    let last_id = -1;
    const watcher = effect(
        () => {
            const list = toasts();
            const newest = list[list.length - 1];
            if (!newest) {
                overlay_ref.detach();
                return;
            }
            if (newest.id === last_id) return;
            last_id = newest.id;
            // Attach again when another overlay, e.g. a dialog, opened after
            // the toasts, so the toasts stay above it
            const host = overlay_ref.hostElement;
            const on_top = host.parentElement?.lastElementChild === host;
            if (overlay_ref.hasAttached() && !on_top) overlay_ref.detach();
            if (!overlay_ref.hasAttached()) overlay_ref.attach(portal);
            untracked(() =>
                announcer.announce(
                    newest.message,
                    newest.type === 'error' ? 'assertive' : 'polite',
                ),
            );
        },
        { injector },
    );
    injector.get(DestroyRef).onDestroy(() => {
        watcher.destroy();
        overlay_ref.dispose();
    });
}
