import { BrowserRenderCheck } from '../lib/render-check';

/** Stands in for the browser Image; a test fires its load or error handler. */
class FakeImage {
    public static last: FakeImage;
    public onload: (() => void) | null = null;
    public onerror: (() => void) | null = null;
    public naturalWidth = 0;
    public width = 0;
    public src = '';

    constructor() {
        FakeImage.last = this;
    }
}

function blobText(blob: Blob): Promise<string> {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsText(blob);
    });
}

describe('BrowserRenderCheck', () => {
    let created: Blob[];
    let revoked: string[];

    beforeEach(() => {
        created = [];
        revoked = [];
        vi.useFakeTimers();
        vi.stubGlobal('Image', FakeImage);
        vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
            created.push(blob as Blob);
            return 'blob:map';
        });
        vi.spyOn(URL, 'revokeObjectURL').mockImplementation((url) => {
            revoked.push(url);
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
        vi.useRealTimers();
    });

    it('passes a map that draws with a size and frees the blob URL', async () => {
        const pending = new BrowserRenderCheck().check('<svg id="map"/>');
        const blob = created[0];
        expect(blob.type).toBe('image/svg+xml');
        expect(FakeImage.last.src).toBe('blob:map');
        FakeImage.last.naturalWidth = 100;
        FakeImage.last.onload?.();
        expect(await pending).toMatchObject({ ok: true });
        expect(revoked).toEqual(['blob:map']);
        vi.useRealTimers();
        expect(await blobText(blob)).toBe('<svg id="map"/>');
    });

    it('fails a map that draws with no size or does not decode', async () => {
        const check = new BrowserRenderCheck();
        const empty = check.check('<svg/>');
        FakeImage.last.onload?.();
        expect(await empty).toMatchObject({
            ok: false,
            error: 'the map rendered with no size',
        });
        const broken = check.check('<svg');
        FakeImage.last.onerror?.();
        expect(await broken).toMatchObject({
            ok: false,
            error: 'the browser could not draw the map',
        });
    });

    it('fails a map that does not draw in time and ignores a late load', async () => {
        const pending = new BrowserRenderCheck(50).check('<svg/>');
        const image = FakeImage.last;
        await vi.advanceTimersByTimeAsync(49);
        expect(revoked).toEqual([]);
        await vi.advanceTimersByTimeAsync(1);
        expect(revoked).toEqual(['blob:map']);
        image.naturalWidth = 100;
        image.onload?.();
        expect(await pending).toMatchObject({
            ok: false,
            error: 'the map did not finish rendering in time',
        });
        expect(revoked).toEqual(['blob:map']);
    });
});
