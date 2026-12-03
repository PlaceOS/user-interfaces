import { DialogRef } from '@angular/cdk/dialog';
import {
    AfterViewInit,
    Component,
    DestroyRef,
    ElementRef,
    inject,
    signal,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { serverOrigin, Space } from '@placeos/common';
import {
    DialogCloseDirective,
    DialogTitleDirective,
    FormFieldComponent,
    IconComponent,
    InlineNoteComponent,
    SpinnerComponent,
} from '@placeos/components';
import { frameLoop, type QRCamera, QRCanvas, rearCamera } from 'qr/dom.js';
import { findRoomByCode, MAX_ROOM_CODE_LENGTH } from './room-code';
import { SupportService } from './support.service';

/** Time between decodes of the camera image */
const SCAN_INTERVAL_MS = 150;

export const ROOM_CODE_ERRORS = {
    unknown: 'No room you can support has this code.',
    other_site: 'This code links to another site, so it does not open.',
    loading: 'The rooms are still loading. Try again in a moment.',
} as const;

/**
 * Finds a room from its QR code, or from a code or name the user types.
 * The camera starts when the dialog opens. The dialog closes with the room,
 * or with nothing when the user closes it. See `findRoomByCode` for the
 * codes that match.
 */
@Component({
    selector: 'stagehand-room-scan-dialog',
    template: `
        <div
            class="bg-base-100 flex w-md max-w-[calc(100vw-2rem)] flex-col gap-4 rounded-lg p-4"
        >
            <header class="flex items-center gap-2">
                <h2 appDialogTitle class="flex-1 text-xl font-medium">
                    Scan room code
                </h2>
                <button icon ripple appDialogClose aria-label="Close">
                    <icon>close</icon>
                </button>
            </header>
            @if (camera_error()) {
                <app-inline-note type="warning" icon="no_photography">
                    The camera is not available. Type the room code instead.
                </app-inline-note>
            } @else {
                <!-- At most 45% of the screen height, so the code field shows in landscape -->
                <div
                    class="relative mx-auto aspect-square w-full max-w-[45dvh] overflow-hidden rounded-lg bg-black"
                >
                    <video
                        #video
                        class="h-full w-full object-cover"
                        muted
                        playsinline
                        aria-hidden="true"
                    ></video>
                    @if (!camera_ready()) {
                        <div
                            class="absolute inset-0 flex items-center justify-center"
                        >
                            <app-spinner
                                class="[--secondary:white]"
                                [diameter]="40"
                                label="Starting the camera"
                            />
                        </div>
                    }
                    <div
                        class="pointer-events-none absolute inset-[15%] rounded-lg border-2 border-white/80"
                        aria-hidden="true"
                    ></div>
                </div>
                <p class="stagehand-muted text-sm">
                    Point the camera at the QR code in the room.
                </p>
            }
            <form class="flex items-start gap-2" (ngSubmit)="submit()">
                <app-form-field class="no-subscript min-w-0 flex-1">
                    <input
                        name="room_code"
                        aria-label="Room code or name"
                        placeholder="Room code or name"
                        autocomplete="off"
                        autocapitalize="off"
                        [attr.maxlength]="max_length"
                        [ngModel]="code()"
                        (ngModelChange)="setCode($event)"
                    />
                </app-form-field>
                <button btn ripple type="submit" [disabled]="!code().trim()">
                    Open
                </button>
            </form>
            @if (error()) {
                <div role="alert">
                    <app-inline-note type="error">{{
                        error()
                    }}</app-inline-note>
                </div>
            }
        </div>
    `,
    imports: [
        FormsModule,
        IconComponent,
        FormFieldComponent,
        InlineNoteComponent,
        SpinnerComponent,
        DialogCloseDirective,
        DialogTitleDirective,
    ],
})
export class RoomScanDialogComponent implements AfterViewInit {
    private readonly _ref = inject<DialogRef<Space>>(DialogRef);
    private readonly _support = inject(SupportService);
    private readonly _video = viewChild<ElementRef<HTMLVideoElement>>('video');
    private _camera: QRCamera | null = null;
    private _decoder: QRCanvas | null = null;
    private _stop_loop: (() => void) | null = null;
    private _destroyed = false;
    /** Last scanned code that matched no room, so its error is shown once */
    private _last_rejected = '';

    public readonly max_length = MAX_ROOM_CODE_LENGTH;
    public readonly code = signal('');
    public readonly error = signal('');
    public readonly camera_ready = signal(false);
    public readonly camera_error = signal(false);

    constructor() {
        inject(DestroyRef).onDestroy(() => {
            this._destroyed = true;
            this._stopCamera();
        });
    }

    public ngAfterViewInit() {
        void this._startCamera();
    }

    public setCode(code: string) {
        this.code.set(code);
        this.error.set('');
    }

    /** Opens the room of the typed code or name */
    public submit() {
        this.check(this.code(), true);
    }

    /**
     * Closes the dialog with the room of a code, or shows why none matched.
     * Only typed codes match room names, as a QR code holds a system ID.
     */
    public check(code: string, typed = false): boolean {
        if (this._support.loading()) {
            this.error.set(ROOM_CODE_ERRORS.loading);
            return false;
        }
        const result = findRoomByCode<Space>(
            code,
            this._support.space_list(),
            serverOrigin(),
            typed,
        );
        if ('error' in result) {
            this.error.set(ROOM_CODE_ERRORS[result.error]);
            return false;
        }
        this._ref.close(result.room);
        return true;
    }

    private async _startCamera() {
        const video = this._video()?.nativeElement;
        if (!video || !navigator.mediaDevices?.getUserMedia) {
            this.camera_error.set(true);
            return;
        }
        try {
            const decoder = new QRCanvas({}, { async: true });
            this._decoder = decoder;
            const camera = await rearCamera(video);
            if (this._destroyed) return camera.stop();
            this._camera = camera;
            this.camera_ready.set(true);
            this._scan(camera, decoder, video);
        } catch {
            this._stopCamera();
            if (!this._destroyed) this.camera_error.set(true);
        }
    }

    /** Decodes the camera image every `SCAN_INTERVAL_MS` until a room matches */
    private _scan(
        camera: QRCamera,
        decoder: QRCanvas,
        video: HTMLVideoElement,
    ) {
        let last_scan = -SCAN_INTERVAL_MS;
        let pending = false;
        this._stop_loop = frameLoop((now) => {
            if (pending || now - last_scan < SCAN_INTERVAL_MS) return;
            last_scan = now;
            pending = true;
            camera
                .readFrame(decoder)
                .then((text) => {
                    if (typeof text !== 'string' || !text) return;
                    if (this._destroyed || text === this._last_rejected) return;
                    // a code checked while the rooms load is checked again later
                    if (!this.check(text) && !this._support.loading())
                        this._last_rejected = text;
                })
                .catch(() => undefined)
                .finally(() => (pending = false));
        }, video);
    }

    private _stopCamera() {
        this._stop_loop?.();
        this._stop_loop = null;
        this._camera?.stop();
        this._camera = null;
        this._decoder?.clear();
        this._decoder = null;
    }
}
