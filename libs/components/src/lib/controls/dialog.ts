import {
    CdkDialogContainer,
    Dialog,
    DialogConfig,
    DialogRef,
} from '@angular/cdk/dialog';
import { createGlobalPositionStrategy } from '@angular/cdk/overlay';
import { ComponentType } from '@angular/cdk/portal';
import {
    Directive,
    inject,
    Injectable,
    Injector,
    input,
    OnDestroy,
    OnInit,
} from '@angular/core';

/**
 * Close the dialog that the element is in on click.
 * The value of `appDialogClose` is the result of the dialog.
 * A bare attribute closes it with an empty string.
 */
@Directive({
    selector: '[appDialogClose]',
    host: {
        '[attr.type]': 'type()',
        '(click)': 'close()',
    },
})
export class DialogCloseDirective<R = unknown> {
    private readonly _ref = inject<DialogRef<R>>(DialogRef, {
        optional: true,
    });

    /** Result of the dialog */
    public readonly result = input<R>(undefined, {
        alias: 'appDialogClose',
    });
    public readonly type = input<'button' | 'submit' | 'reset'>('button');

    public close() {
        this._ref?.close(this.result());
    }
}

let next_title_id = 0;

/**
 * Use the element as the accessible name of the dialog it is in.
 * Put it on the dialog heading. Outside a dialog it does nothing.
 */
@Directive({
    selector: '[appDialogTitle]',
    host: { '[id]': 'id' },
})
export class DialogTitleDirective implements OnInit, OnDestroy {
    public readonly id = `app-dialog-title-${next_title_id++}`;
    private readonly _container = inject(DialogRef, { optional: true })
        ?.containerInstance as CdkDialogContainer | undefined;

    // Deferred so the dialog's host binding does not change while it is
    // being checked
    public ngOnInit() {
        Promise.resolve().then(() =>
            this._container?._addAriaLabelledBy(this.id),
        );
    }

    public ngOnDestroy() {
        Promise.resolve().then(() =>
            this._container?._removeAriaLabelledBy(this.id),
        );
    }
}

/**
 * Opens a dialog as a sheet along the bottom of the screen.
 * It returns a normal CDK `DialogRef`. The `.bottom-sheet` styles in
 * application.css set its width: the full screen on phones, and from
 * 384px to the screen width less 128px on larger screens.
 */
@Injectable({ providedIn: 'root' })
export class BottomSheet {
    private readonly _dialog = inject(Dialog);
    private readonly _injector = inject(Injector);

    public open<R = unknown, D = unknown, C = unknown>(
        component: ComponentType<C>,
        config: DialogConfig<D, DialogRef<R, C>> = {},
    ): DialogRef<R, C> {
        const extra = config.panelClass ?? [];
        return this._dialog.open<R, D, C>(component, {
            positionStrategy: createGlobalPositionStrategy(this._injector)
                .bottom('0')
                .centerHorizontally(),
            ...config,
            panelClass: [
                'bottom-sheet',
                ...(Array.isArray(extra) ? extra : [extra]),
            ],
        });
    }
}
