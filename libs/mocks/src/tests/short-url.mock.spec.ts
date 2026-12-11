import { ShortURL } from '@placeos/common';
import { registerMockEndpoint } from '@placeos/ts-client/compat';

import { registerMockShortUrls } from '../lib/api/short-url.mock';
import { endpoint } from './endpoints';

vi.mock('@placeos/ts-client/compat');

const PATH = '/api/engine/v2/short_url';

describe('registerMockShortUrls', () => {
    const search = (q?: string) =>
        endpoint<ShortURL[]>(
            'GET',
            PATH,
        )({
            query_params: q === undefined ? {} : { q },
        }).map((item) => item.name);

    beforeEach(() => {
        vi.mocked(registerMockEndpoint).mockClear();
        registerMockShortUrls();
    });

    // Write requests save the short URLs to the mock session
    afterEach(() => localStorage.clear());

    it('should search short URLs by name or URI, ignoring case', () => {
        endpoint(
            'POST',
            PATH,
        )({
            body: { name: 'Parking', uri: 'https://place.tech/MAPS/level-1' },
        });

        expect(search('VISITOR welcome')).toEqual(['Visitor welcome']);
        expect(search('maps')).toEqual(['Parking']);
        expect(search('no match')).toEqual([]);
        expect(search()).toEqual(['Visitor welcome', 'Parking']);
    });
});
