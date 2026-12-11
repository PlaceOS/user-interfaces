import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import {
    FormFieldComponent,
    IconComponent,
    SpinnerComponent,
} from '@placeos/components';
import { MockComponent, MockProvider } from 'ng-mocks';
import { frameLoop } from 'qr/dom.js';

import { clearToasts, SettingsService, toasts } from '@placeos/common';
import { CheckinQRScanComponent } from '../../app/checkin/checkin-qr-scan.component';
import { CheckinStateService } from '../../app/checkin/checkin-state.service';

const qr_mocks = vi.hoisted(() => ({
    camera: {
        readFrame: vi.fn(),
        stop: vi.fn(),
    },
    center_decoder: {
        clear: vi.fn(),
        drawImage: vi.fn(),
    },
    cancel_scan: vi.fn(),
    decoder_count: 0,
    full_decoder: {
        clear: vi.fn(),
    },
    frame_callback: undefined as ((timestamp: number) => void) | undefined,
    rear_camera: vi.fn(),
}));

vi.mock('qr/dom.js', () => ({
    QRCanvas: vi.fn(function QRCanvas() {
        const decoder =
            qr_mocks.decoder_count === 0
                ? qr_mocks.full_decoder
                : qr_mocks.center_decoder;
        qr_mocks.decoder_count += 1;
        return decoder;
    }),
    frameLoop: vi.fn((callback: (timestamp: number) => void) => {
        qr_mocks.frame_callback = callback;
        return qr_mocks.cancel_scan;
    }),
    rearCamera: qr_mocks.rear_camera,
}));

const event = signal<unknown>({});
const state = {
    event,
    guest: signal({}),
    loadGuestAndEvent: vi.fn(async () => null),
    setError: vi.fn(),
    metadata: '',
};

/** Factory options for the scan page in the given flow */
function scanPage(flow: 'checkin' | 'checkout') {
    return {
        component: CheckinQRScanComponent,
        data: { flow },
        declarations: [MockComponent(IconComponent)],
        providers: [
            MockProvider(CheckinStateService, state as any),
            MockProvider(SettingsService, { get: vi.fn() }),
        ],
        imports: [FormFieldComponent, FormsModule, SpinnerComponent],
    };
}

/** Reset the shared mocks so the camera opens with no QR code in view */
function resetMocks() {
    vi.clearAllMocks();
    qr_mocks.decoder_count = 0;
    qr_mocks.frame_callback = undefined;
    qr_mocks.rear_camera.mockResolvedValue(qr_mocks.camera);
    qr_mocks.camera.readFrame.mockResolvedValue(undefined);
    qr_mocks.center_decoder.drawImage.mockResolvedValue(undefined);
    event.set({});
}

describe('CheckinQRScanComponent', () => {
    let spectator: SpectatorRouting<CheckinQRScanComponent>;
    const createComponent = createRoutingFactory(scanPage('checkin'));

    beforeEach(async () => {
        resetMocks();
        spectator = createComponent();
        // Setting signals are shared, so reset them for each test
        spectator.component.induction_enabled.set(false);
        spectator.component.induction_details.set(undefined);
        spectator.component.induction_after_details.set(false);
        await vi.waitFor(() => expect(qr_mocks.rear_camera).toHaveBeenCalled());
    });

    it('only shows the scan guide when the camera is ready', async () => {
        await spectator.fixture.whenStable();
        expect(spectator.query('.qr-guide')).toBeNull();

        spectator
            .query<HTMLVideoElement>('video')
            .dispatchEvent(new Event('loadeddata'));
        await spectator.fixture.whenStable();

        expect(spectator.query('.qr-guide')).not.toBeNull();
    });

    it('checks the QR code read from the camera', async () => {
        qr_mocks.camera.readFrame.mockResolvedValue(
            'visit:visitor@example.com,system,123,host@example.com',
        );

        qr_mocks.frame_callback?.(0);

        await vi.waitFor(() =>
            expect(state.loadGuestAndEvent).toHaveBeenCalledWith(
                'visitor@example.com',
                '123',
            ),
        );
        expect(qr_mocks.camera.readFrame).toHaveBeenCalledWith(
            expect.anything(),
            true,
        );
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'details',
        ]);
    });

    it('accepts the plain email stored in a printed visitor label', async () => {
        await spectator.component.checkQRCode('visitor@example.com');

        expect(state.loadGuestAndEvent).toHaveBeenCalledWith(
            'visitor@example.com',
            undefined,
        );
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'details',
        ]);
    });

    it('ignores an event id in the QR code that is not a number', async () => {
        await spectator.component.checkQRCode(
            'visit:visitor@example.com,system,abc',
        );

        expect(state.loadGuestAndEvent).toHaveBeenCalledWith(
            'visitor@example.com',
            undefined,
        );
    });

    it('shows visitor details before an induction configured after details', async () => {
        spectator.component.induction_enabled.set(true);
        spectator.component.induction_details.set('Terms and conditions');
        spectator.component.induction_after_details.set(true);

        await spectator.component.checkQRCode(
            'visit:visitor@example.com,system,123,host@example.com',
        );

        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'details',
        ]);
    });

    it('opens the induction before details when it is required', async () => {
        spectator.component.induction_enabled.set(true);
        spectator.component.induction_details.set('Terms and conditions');

        await spectator.component.checkQRCode('visitor@example.com');

        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'induction',
        ]);
    });

    it('skips an induction the visitor already accepted', async () => {
        spectator.component.induction_enabled.set(true);
        spectator.component.induction_details.set('Terms and conditions');
        event.set({ induction: 'accepted' });

        await spectator.component.checkQRCode('visitor@example.com');

        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'details',
        ]);
    });

    it('keeps a visitor whose meeting has finished out of check-in', async () => {
        event.set({ checked_out_at: Date.now() });

        await spectator.component.checkQRCode('visitor@example.com');

        expect(state.setError).toHaveBeenCalledWith(
            'APP.VISITOR_KIOSK.MEETING_FINISHED',
        );
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'error',
        ]);
    });

    it('shows the lookup error when the visitor cannot be found', async () => {
        state.loadGuestAndEvent.mockRejectedValueOnce(new Error('Not found'));

        await spectator.component.checkEmail('visitor@example.com');

        expect(state.setError).toHaveBeenCalledWith('Not found');
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'error',
        ]);
        expect(spectator.component.checking_code()).toBe(false);
    });

    it('shows the status text when the API rejects the lookup', async () => {
        state.loadGuestAndEvent.mockRejectedValueOnce({
            statusText: 'Forbidden',
        });

        await spectator.component.checkQRCode('visitor@example.com');

        expect(state.setError).toHaveBeenCalledWith('Forbidden');
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'error',
        ]);
    });

    it('magnifies the center of the frame after a full-frame miss', async () => {
        const video_el = spectator.query<HTMLVideoElement>('video');
        Object.defineProperties(video_el, {
            videoHeight: { configurable: true, value: 720 },
            videoWidth: { configurable: true, value: 1280 },
        });
        const draw_image = vi.fn();
        const context = {
            drawImage: draw_image,
            imageSmoothingEnabled: false,
            imageSmoothingQuality: 'low',
        } as unknown as CanvasRenderingContext2D;
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
            context,
        );
        qr_mocks.center_decoder.drawImage.mockResolvedValue(
            'visit:visitor@example.com,system,123,host@example.com',
        );

        qr_mocks.frame_callback?.(0);

        await vi.waitFor(() =>
            expect(state.loadGuestAndEvent).toHaveBeenCalledWith(
                'visitor@example.com',
                '123',
            ),
        );
        expect(draw_image).toHaveBeenCalledWith(
            video_el,
            400,
            120,
            480,
            480,
            0,
            0,
            720,
            720,
        );
        expect(qr_mocks.center_decoder.drawImage).toHaveBeenCalledWith(
            expect.any(HTMLCanvasElement),
            720,
            720,
        );
        expect(context.imageSmoothingEnabled).toBe(true);
        expect(context.imageSmoothingQuality).toBe('high');
    });

    it('decodes less often while the camera image is still', async () => {
        const video_el = spectator.query<HTMLVideoElement>('video');
        Object.defineProperties(video_el, {
            videoHeight: { configurable: true, value: 720 },
            videoWidth: { configurable: true, value: 1280 },
        });
        let brightness = 100;
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
            drawImage: vi.fn(),
            getImageData: () => ({
                data: new Uint8ClampedArray(32 * 18 * 4).fill(brightness),
            }),
        } as unknown as CanvasRenderingContext2D);
        const decodesBetween = async (start: number, end: number) => {
            const before = qr_mocks.camera.readFrame.mock.calls.length;
            for (let time = start; time < end; time += 100) {
                qr_mocks.frame_callback?.(time);
                await new Promise((resolve) => setTimeout(resolve));
            }
            return qr_mocks.camera.readFrame.mock.calls.length - before;
        };

        // Every scan decodes for 2 seconds after the first frame
        expect(await decodesBetween(0, 2000)).toBe(20);
        // A still image decodes every 500 ms
        expect(await decodesBetween(2000, 3000)).toBe(2);
        // Motion decodes every scan again
        brightness = 160;
        expect(await decodesBetween(3000, 3500)).toBe(5);
    });

    it('shows an error and resumes scanning after an invalid QR code', async () => {
        clearToasts();
        qr_mocks.camera.readFrame.mockResolvedValue('invalid');

        qr_mocks.frame_callback?.(0);

        await vi.waitFor(() => expect(qr_mocks.cancel_scan).toHaveBeenCalled());
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'APP.VISITOR_KIOSK.INVALID_QR_CODE',
            }),
        );
        expect(state.loadGuestAndEvent).not.toHaveBeenCalled();
        expect(qr_mocks.rear_camera).toHaveBeenCalledTimes(1);
        expect(frameLoop).toHaveBeenCalledTimes(2);
    });

    it('stops the camera when the visitor leaves the page', async () => {
        await vi.waitFor(() => expect(frameLoop).toHaveBeenCalled());
        const video_el = spectator.query<HTMLVideoElement>('video');
        video_el.srcObject = {} as MediaStream;

        spectator.fixture.destroy();

        expect(qr_mocks.cancel_scan).toHaveBeenCalled();
        expect(qr_mocks.camera.stop).toHaveBeenCalled();
        expect(qr_mocks.full_decoder.clear).toHaveBeenCalled();
        expect(qr_mocks.center_decoder.clear).toHaveBeenCalled();
        expect(video_el.srcObject).toBeNull();
    });

    it('keeps an already checked-in visitor out of the check-in flow', async () => {
        event.set({ checked_in_at: Date.now() });

        await spectator.component.checkEmail('visitor@example.com');

        expect(state.setError).toHaveBeenCalledWith(
            'APP.VISITOR_KIOSK.ALREADY_CHECKED_IN',
        );
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'error',
        ]);
    });

    it('keeps a rejected visitor out of email check-in', async () => {
        event.set({ rejected: true });

        await spectator.component.checkEmail('visitor@example.com');

        expect(state.setError).toHaveBeenCalledWith(
            'APP.VISITOR_KIOSK.MEETING_REJECTED',
        );
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkin',
            'error',
        ]);
    });

    it('checks one QR code at a time', async () => {
        let finish: (value: null) => void = () => undefined;
        state.loadGuestAndEvent.mockReturnValueOnce(
            new Promise((resolve) => (finish = resolve)),
        );

        const first = spectator.component.checkQRCode('visitor@example.com');
        await spectator.component.checkQRCode('other@example.com');
        finish(null);
        await first;

        expect(state.loadGuestAndEvent).toHaveBeenCalledTimes(1);
        expect(state.loadGuestAndEvent).toHaveBeenCalledWith(
            'visitor@example.com',
            undefined,
        );
    });

    it('does not navigate when the visitor leaves during the lookup', async () => {
        let finish: (value: null) => void = () => undefined;
        state.loadGuestAndEvent.mockReturnValueOnce(
            new Promise((resolve) => (finish = resolve)),
        );
        const router = spectator.inject(Router);

        const lookup = spectator.component.checkEmail('visitor@example.com');
        spectator.fixture.destroy();
        finish(null);
        await lookup;

        expect(router.navigate).not.toHaveBeenCalled();
    });

    it('shows an error and skips the lookup for an invalid email', async () => {
        await spectator.component.checkEmail('visitor');
        spectator.detectChanges();

        expect(state.loadGuestAndEvent).not.toHaveBeenCalled();
        expect(spectator.query('input')).toHaveAttribute(
            'aria-invalid',
            'true',
        );

        spectator.component.setEmail('visitor@');
        spectator.detectChanges();
        expect(spectator.query('input')).toHaveAttribute(
            'aria-invalid',
            'false',
        );
    });
});

describe('CheckinQRScanComponent in the checkout flow', () => {
    let spectator: SpectatorRouting<CheckinQRScanComponent>;
    const createComponent = createRoutingFactory(scanPage('checkout'));

    beforeEach(() => {
        resetMocks();
        spectator = createComponent();
    });

    it('sends a checked-in visitor to checkout confirmation', async () => {
        event.set({ checked_in_at: Date.now() });

        await spectator.component.checkEmail('visitor@example.com');

        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkout',
            'confirm',
        ]);
    });

    it('keeps a visitor who has not checked in out of checkout', async () => {
        await spectator.component.checkEmail('visitor@example.com');

        expect(state.setError).toHaveBeenCalledWith(
            'APP.VISITOR_KIOSK.NOT_CHECKED_IN',
        );
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/checkout',
            'error',
        ]);
    });
});

describe('CheckinQRScanComponent without a camera', () => {
    const createComponent = createRoutingFactory(scanPage('checkin'));

    it('marks the camera as off and releases the decoders', async () => {
        resetMocks();
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        qr_mocks.rear_camera.mockRejectedValue(new Error('Permission denied'));
        const spectator = createComponent();

        await vi.waitFor(() =>
            expect(spectator.component.camera_error()).toBe(true),
        );

        expect(qr_mocks.full_decoder.clear).toHaveBeenCalled();
        expect(qr_mocks.center_decoder.clear).toHaveBeenCalled();
        expect(frameLoop).not.toHaveBeenCalled();
        vi.mocked(console.error).mockRestore();
    });
});
