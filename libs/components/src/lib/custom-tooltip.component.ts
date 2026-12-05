import { FocusTrap, FocusTrapFactory } from '@angular/cdk/a11y';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { CommonModule } from '@angular/common';
import {
    AfterContentInit,
    Component,
    ElementRef,
    Injectable,
    Injector,
    OnChanges,
    OnDestroy,
    OnInit,
    SimpleChanges,
    TemplateRef,
    Type,
    ViewContainerRef,
    computed,
    effect,
    inject,
    input,
    viewChild,
} from '@angular/core';
import { AsyncHandler } from '@placeos/common';
import { filter } from 'rxjs/operators';

@Injectable()
export class CustomTooltipData<T = any> {
    data: T;
    close: () => void;
}

@Component({
    // oxlint-disable-next-line @angular-eslint/component-selector -- applied like a directive, so the selector uses the camelCase directive style
    selector: '[customTooltip]',
    template: `
        <ng-content />
        <ng-template #portal_content>
            <!-- motion-fade-in is defined in the styles.css of each app that animates -->
            <div
                custom-tooltip
                class="relative print:hidden"
                animate.enter="motion-fade-in"
            >
                @switch (type()) {
                    @case ('component') {
                        <ng-container
                            *ngComponentOutlet="component(); injector: injector"
                        ></ng-container>
                    }
                    @case ('html') {
                        <div [innerHTML]="html()"></div>
                    }
                    @default {
                        <ng-container
                            *ngTemplateOutlet="template(); context: data()"
                        ></ng-container>
                    }
                }
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
                pointer-events: auto !important;
            }
        `,
    ],
    imports: [CommonModule],
})
export class CustomTooltipComponent<T = any>
    extends AsyncHandler
    implements AfterContentInit, OnChanges, OnDestroy, OnInit
{
    private _element = inject<ElementRef<HTMLElement>>(ElementRef);
    private _overlay = inject(Overlay);
    private _injector = inject(Injector);
    private _view_container_ref = inject(ViewContainerRef);
    private _focus_trap_factory = inject(FocusTrapFactory);
    /** Keeps keyboard focus in a click tooltip while it is open */
    private _focus_trap: FocusTrap | null = null;
    /** Element that had focus before a click tooltip opened */
    private _return_focus: HTMLElement | null = null;

    /** Horizontal position of the rendered overlay */
    public readonly x_pos = input<'start' | 'center' | 'end'>('end', {
        alias: 'xPosition',
    });
    /** Vertical position of the rendered overlay */
    public readonly y_pos = input<'top' | 'center' | 'bottom'>('top', {
        alias: 'yPosition',
    });
    /** Content to render in the tooltip */
    public readonly content = input<TemplateRef<any> | Type<any> | string>(
        undefined,
    );
    /** Data associated with the tooltip content */
    public readonly data = input<T>(undefined);
    /** Whether tooltip has a backdrop */
    public readonly backdrop = input(true);
    /** Whether the tooltip opens on hover and keyboard focus, not on a click */
    public readonly hover = input(false);
    /**
     * Let a tap also open a hover tooltip, for touch screens. A tap or a
     * click outside the host closes it.
     */
    public readonly tap = input(false);
    /** Time in milliseconds after a hover tooltip opens that it closes */
    public readonly delay = input(0);
    /** Horizontal offset of the rendered overlay */
    public readonly x_offset = input(0, { alias: 'xOffset' });
    /** Vertical offset of the rendered overlay */
    public readonly y_offset = input(0, { alias: 'yOffset' });
    /** Type of content to render */
    public readonly type = computed(() =>
        this.content() instanceof TemplateRef
            ? 'template'
            : this.content() instanceof Type
              ? 'component'
              : 'html',
    );

    public readonly template = computed(() => {
        return this.content() as TemplateRef<any>;
    });

    public readonly html = computed(() => {
        return this.content() as string;
    });

    public readonly component = computed(() => {
        return this.content() as Type<any>;
    });

    public injector: Injector;

    private _overlay_ref: OverlayRef = null;

    private readonly _portal_content = viewChild.required('portal_content', {
        read: TemplateRef,
    });

    private _update_injector = effect(() => {
        this.injector = Injector.create({
            providers: [
                {
                    provide: CustomTooltipData,
                    useValue: { data: this.data(), close: () => this.close() },
                },
            ],
            parent: this._injector,
        });
    });

    public ngOnInit(): void {
        const open = () => (!this.hover() ? this.open() : '');
        const tap_open = () =>
            !this.hover() || this.tap() ? this.open() : '';
        const hover_open = (event: MouseEvent | PointerEvent) =>
            this._canOpenHoverTooltip(event) ? this.open() : '';
        const hover_close = (event: MouseEvent | PointerEvent) =>
            this._canOpenHoverTooltip(event) ? this.close() : '';
        this._element.nativeElement.addEventListener('click', open);
        this._element.nativeElement.addEventListener('touchend', tap_open);
        this._element.nativeElement.addEventListener(
            'pointerenter',
            hover_open,
        );
        this._element.nativeElement.addEventListener(
            'pointerleave',
            hover_close,
        );
        // Keyboard users get hover tooltips when the host has focus. A tap
        // also focuses buttons, so only open for keyboard focus.
        const focus_open = (event: FocusEvent) =>
            this.hover() && (event.target as Element).matches(':focus-visible')
                ? this.open()
                : '';
        const focus_close = () => (this.hover() ? this.close() : '');
        this._element.nativeElement.addEventListener('focusin', focus_open);
        this._element.nativeElement.addEventListener('focusout', focus_close);
        this.subscription('focus', () => {
            this._element.nativeElement.removeEventListener(
                'focusin',
                focus_open,
            );
            this._element.nativeElement.removeEventListener(
                'focusout',
                focus_close,
            );
        });
        this.subscription('click', () =>
            this._element.nativeElement.removeEventListener('click', open),
        );
        this.subscription('touchend', () =>
            this._element.nativeElement.removeEventListener(
                'touchend',
                tap_open,
            ),
        );
        this.subscription('pointerenter', () =>
            this._element.nativeElement.removeEventListener(
                'pointerenter',
                hover_open,
            ),
        );
        this.subscription('pointerleave', () =>
            this._element.nativeElement.removeEventListener(
                'pointerleave',
                hover_close,
            ),
        );
    }

    /** Click tooltips are popups that screen readers can announce */
    public ngAfterContentInit(): void {
        if (this.hover()) return;
        this._trigger().setAttribute('aria-haspopup', 'dialog');
        this._trigger().setAttribute('aria-expanded', 'false');
    }

    public ngOnChanges(changes: SimpleChanges): void {
        if (
            this._overlay_ref &&
            (changes.x_pos ||
                changes.y_pos ||
                changes.x_offset ||
                changes.y_offset ||
                changes.content)
        ) {
            this.open();
        }
    }

    public ngOnDestroy() {
        super.ngOnDestroy();
        this.close();
    }

    public open() {
        if (!this.content()) return;
        this.timeout(
            'open',
            () => {
                const hover = this.hover();
                const delay = this.delay();
                if (hover && delay) {
                    this.timeout('onclose', () => this.close(), delay);
                }
                if (this._overlay_ref) this.close();
                const portal = new TemplatePortal(
                    this._portal_content(),
                    this._view_container_ref,
                );
                const default_x = 'end';
                const default_y = 'top';
                const y_pos = this.y_pos();
                this._overlay_ref = this._overlay.create({
                    hasBackdrop: !!this.backdrop() && !hover,
                    positionStrategy: this._overlay
                        .position()
                        .flexibleConnectedTo(this._element)
                        .withDefaultOffsetX(this.x_offset())
                        .withDefaultOffsetY(this.y_offset())
                        .withPositions([
                            {
                                originX: this.x_pos() || default_x,
                                originY:
                                    (y_pos === 'top'
                                        ? 'bottom'
                                        : y_pos == 'bottom'
                                          ? 'top'
                                          : y_pos) || default_y,
                                overlayX: this.x_pos() || default_x,
                                overlayY: this.y_pos() || default_y,
                            },
                        ]),
                });
                this._overlay_ref.attach(portal);
                if (!hover) this._trapFocus();
                this.subscription(
                    'escape',
                    this._overlay_ref
                        .keydownEvents()
                        .pipe(filter((e) => e.key === 'Escape'))
                        .subscribe((e) => {
                            // Mark the key as used, so layers below stay open
                            e.preventDefault();
                            this.close();
                        }),
                );
                if (hover && this.tap()) {
                    const host = this._element.nativeElement;
                    this.subscription(
                        'outside',
                        this._overlay_ref
                            .outsidePointerEvents()
                            .pipe(
                                filter(
                                    (e) => !host.contains(e.target as Node),
                                ),
                            )
                            .subscribe(() => this.close()),
                    );
                }
                if (this.backdrop()) {
                    this.subscription(
                        'backdrop',
                        this._overlay_ref
                            .backdropClick()
                            .subscribe(() => this.close()),
                    );
                }
            },
            50,
        );
    }

    public close() {
        this.clearTimeout('open');
        if (this._overlay_ref) {
            this._overlay_ref.dispose();
            this._overlay_ref = null;
        }
        if (this._focus_trap) {
            this._focus_trap.destroy();
            this._focus_trap = null;
            this._trigger().setAttribute('aria-expanded', 'false');
            this._return_focus?.focus();
            this._return_focus = null;
        }
    }

    /**
     * Element that gets the popup state. Many hosts wrap the button that has
     * focus, so use the first focusable element when the host is not one.
     */
    private _trigger(): HTMLElement {
        const host = this._element.nativeElement;
        const focusable =
            'button, a[href], input, select, textarea, [tabindex]';
        if (host.matches(focusable)) return host;
        return host.querySelector<HTMLElement>(focusable) || host;
    }

    /** Move keyboard focus into a click tooltip and keep it there */
    private _trapFocus() {
        this._return_focus =
            (document.activeElement as HTMLElement) ||
            this._element.nativeElement;
        this._focus_trap = this._focus_trap_factory.create(
            this._overlay_ref.overlayElement,
        );
        const pane = this._overlay_ref.overlayElement;
        pane.setAttribute('role', 'dialog');
        void this._focus_trap.focusInitialElementWhenReady().then((focused) => {
            // Content with nothing to focus, such as text, gets focus itself
            if (focused || this._overlay_ref?.overlayElement !== pane) return;
            pane.setAttribute('tabindex', '-1');
            pane.focus();
        });
        this._trigger().setAttribute('aria-expanded', 'true');
    }

    private _canOpenHoverTooltip(event: MouseEvent | PointerEvent) {
        if (!this.hover()) return false;
        return !('pointerType' in event) || event.pointerType !== 'touch';
    }
}
