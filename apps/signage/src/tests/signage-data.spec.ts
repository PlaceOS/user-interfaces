import { displayMedia, displayPlugin, mediaURL } from '../app/signage-data';

describe('mediaURL', () => {
    it('should play the upload of an item before its external address', () => {
        expect(
            mediaURL({ media_id: 'upload-1', media_uri: 'https://cdn.test/a' }),
        ).toBe('/api/engine/v2/uploads/upload-1/url');
        expect(
            mediaURL({ media_id: '', media_uri: 'https://cdn.test/a' }),
        ).toBe('https://cdn.test/a');
    });
});

describe('displayMedia', () => {
    it('should fill the fields a raw display payload leaves out', () => {
        const media = displayMedia({ id: 'media-1', media_uri: '/a.png' });

        expect(media).toMatchObject({
            id: 'media-1',
            name: '',
            play_time: 0,
            media_type: null,
            orientation: 'unspecified',
            valid_from: null,
            valid_until: null,
            plugin_params: {},
            media_url: '/a.png',
        });
    });

    it('should keep a validity window that starts at zero', () => {
        // `??` keeps 0, where `||` would turn it into null
        const media = displayMedia({ valid_from: 0, valid_until: 0 });

        expect(media.valid_from).toBe(0);
        expect(media.valid_until).toBe(0);
    });
});

describe('displayPlugin', () => {
    it('should keep a plugin that is turned off disabled', () => {
        expect(displayPlugin({ enabled: false }).enabled).toBe(false);
        expect(displayPlugin({}).enabled).toBe(true);
        expect(displayPlugin({}).playback_type).toBe('static');
    });
});
