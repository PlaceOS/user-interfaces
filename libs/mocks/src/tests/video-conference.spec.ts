import { createVideoConferenceModule } from '../lib/realtime/video-conference';

describe('mock video conference module', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('should connect a dialled call, hold and resume it, and hang up', async () => {
        const mod = createVideoConferenceModule();
        const dialled = mod.$dial('1234');
        expect(mod.call_status).toBe('Dialling');

        await vi.advanceTimersByTimeAsync(1000);
        await dialled;
        const [id] = Object.keys(mod.calls);
        expect(mod.calls[id]).toMatchObject({
            RemoteNumber: '1234',
            Status: 'Connected',
        });

        // A new map notifies the bindings of the calls
        let calls = mod.calls;
        mod.$call_place_on_hold();
        expect(mod.calls).not.toBe(calls);
        expect(mod.call_status).toBe('OnHold');
        expect(mod.calls[id]).toMatchObject({
            Status: 'OnHold',
            PlacedOnHold: true,
        });
        calls = mod.calls;
        mod.$call_resume();
        expect(mod.calls).not.toBe(calls);
        expect(mod.call_status).toBe('Connected');
        expect(mod.calls[id]).toMatchObject({
            Status: 'Connected',
            PlacedOnHold: false,
        });

        mod.$presentation_mode('Local');
        expect(mod).toMatchObject({
            presentation_mode: 'Local',
            presentation: 'Sending',
        });
        mod.$hangup();
        expect(mod.calls).toStrictEqual({});
        expect(mod).toMatchObject({
            call_status: 'Idle',
            presentation_mode: 'None',
            presentation: false,
        });
    });
});
