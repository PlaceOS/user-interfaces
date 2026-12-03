import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
    Component,
    DestroyRef,
    ElementRef,
    inject,
    signal,
    viewChild,
} from '@angular/core';
import { DialogCloseDirective, DialogTitleDirective } from './controls/dialog';
import { InlineNoteComponent } from './controls/inline-note.component';
import { SpinnerComponent } from './controls/spinner.component';
import { IconComponent } from './icon.component';
import { SafePipe } from './safe.pipe';
import { TranslatePipe } from './translate.pipe';

/** Dialog data of `FullscreenEmbedComponent` that also sets a heading */
export interface FullscreenEmbedData {
    url: string;
    /** Text of a heading bar above the page */
    title?: string;
}

/** Time before the dialog says that the page is slow, with a retry button */
export const EMBED_SLOW_MS = 20_000;

/**
 * Shows a page full screen in a dialog. Open it with the page URL, or with
 * `FullscreenEmbedData`, as the dialog data. A spinner shows until the page
 * loads. With a title, a heading bar with close and reload buttons shows
 * above the page. Without one, the close button floats at the top left, because
 * embedded apps usually put their own actions at the top right.
 */
@Component({
    selector: 'fullscreen-embed',
    template: `
        <div class="bg-base-200 relative flex h-dvh w-screen flex-col">
            @if (title) {
                <header
                    class="border-base-300 bg-base-100 flex min-h-14 shrink-0 items-center gap-2 border-b pt-[env(safe-area-inset-top)] pr-[calc(env(safe-area-inset-right)+0.5rem)] pl-[calc(env(safe-area-inset-left)+0.5rem)]"
                >
                    <button
                        icon
                        ripple
                        appDialogClose
                        [attr.aria-label]="'COMMON.CLOSE' | translate"
                    >
                        <icon>close</icon>
                    </button>
                    <h2 appDialogTitle class="min-w-0 flex-1 truncate text-lg">
                        {{ title }}
                    </h2>
                    <!-- A frame also loads for an error page, so reload stays here -->
                    <button
                        icon
                        ripple
                        [attr.aria-label]="'COMMON.RELOAD' | translate"
                        (click)="retry()"
                    >
                        <icon>refresh</icon>
                    </button>
                </header>
            } @else {
                <button
                    icon
                    ripple
                    appDialogClose
                    class="border-base-300 bg-base-100 absolute top-[calc(env(safe-area-inset-top)+0.5rem)] left-[calc(env(safe-area-inset-left)+0.5rem)] z-10 rounded border"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
            <div class="relative min-h-0 flex-1">
                <iframe
                    #frame
                    class="h-full w-full"
                    [title]="title || ('APP.WORKPLACE.EMBED_TITLE' | translate)"
                    [src]="embed_url | safe: 'resource'"
                    (load)="onLoad(frame)"
                ></iframe>
                @if (!loaded()) {
                    <div
                        class="bg-base-200 absolute inset-0 flex flex-col items-center justify-center gap-4 p-4"
                    >
                        @if (slow()) {
                            <app-inline-note type="warning" class="max-w-md">
                                <div
                                    class="flex flex-wrap items-center justify-between gap-2"
                                >
                                    <span>{{
                                        'COMMON.EMBED_SLOW' | translate
                                    }}</span>
                                    <button btn ripple (click)="retry()">
                                        {{ 'COMMON.RETRY' | translate }}
                                    </button>
                                </div>
                            </app-inline-note>
                        } @else {
                            <app-spinner
                                [diameter]="40"
                                [label]="'COMMON.LOADING' | translate"
                            />
                        }
                    </div>
                }
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        IconComponent,
        SafePipe,
        TranslatePipe,
        DialogCloseDirective,
        DialogTitleDirective,
        SpinnerComponent,
        InlineNoteComponent,
    ],
})
export class FullscreenEmbedComponent {
    private _data: string | FullscreenEmbedData = inject(DIALOG_DATA);
    private _frame = viewChild<ElementRef<HTMLIFrameElement>>('frame');
    private _slow_timer = 0;

    public readonly embed_url =
        typeof this._data === 'string' ? this._data : this._data?.url || '';
    public readonly title =
        typeof this._data === 'string' ? '' : this._data?.title || '';
    /** True after the page loads. Pages from other sites load an error page too */
    public readonly loaded = signal(false);
    /** True when the page did not load in `EMBED_SLOW_MS` */
    public readonly slow = signal(false);

    constructor() {
        this._waitForLoad();
        inject(DestroyRef).onDestroy(() => clearTimeout(this._slow_timer));
    }

    /**
     * Load handler of the frame. WebKit also fires it for the empty page that
     * a new frame starts with, so that load does not hide the spinner. The
     * location of a page on another site can't be read, which means it loaded.
     */
    public onLoad(frame: HTMLIFrameElement) {
        try {
            if (frame.contentWindow?.location.href === 'about:blank') return;
        } catch {
            // a page on another site
        }
        clearTimeout(this._slow_timer);
        this.loaded.set(true);
        this.slow.set(false);
    }

    /** Loads the page again */
    public retry() {
        const frame = this._frame()?.nativeElement;
        if (!frame) return;
        this._waitForLoad();
        frame.src = frame.src;
    }

    private _waitForLoad() {
        clearTimeout(this._slow_timer);
        this.loaded.set(false);
        this.slow.set(false);
        this._slow_timer = window.setTimeout(
            () => this.slow.set(true),
            EMBED_SLOW_MS,
        );
    }
}
