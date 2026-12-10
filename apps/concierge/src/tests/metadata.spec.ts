import { httpFailure, mockData } from '@placeos/common/tests';
import { type JsonValue, Metadata, metadata } from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';

import { showMetadata } from '../app/metadata';

vi.mock('@placeos/ts-client', { spy: true });

describe('showMetadata', () => {
    const replyWith = (details: JsonValue) =>
        vi.mocked(metadata.show).mockResolvedValue(
            mockReply({
                desks: mockData(Metadata, { name: 'desks', details }),
            }),
        );

    it('should give empty details when the item has no metadata with the name', async () => {
        vi.mocked(metadata.show).mockResolvedValue(mockReply({}));
        const signal = new AbortController().signal;

        const result = await showMetadata('lvl-1', 'desks', { signal });

        expect(metadata.show).toHaveBeenCalledWith(
            { id: 'lvl-1', name: 'desks' },
            { signal },
        );

        expect(result).toEqual(
            expect.objectContaining({
                name: 'desks',
                parent_id: 'lvl-1',
                details: {},
            }),
        );
    });

    it('should keep string details that are not JSON', async () => {
        replyWith('plain text');

        expect((await showMetadata('lvl-1', 'desks')).details).toBe(
            'plain text',
        );
    });

    it('should parse details that the API gives as a JSON string', async () => {
        replyWith(JSON.stringify({ desks: [{ id: 'desk-1' }] }));

        expect((await showMetadata('lvl-1', 'desks')).details).toEqual({
            desks: [{ id: 'desk-1' }],
        });
    });

    it('should give empty details for a JSON null string', async () => {
        replyWith('null');

        expect((await showMetadata('lvl-1', 'desks')).details).toEqual({});
    });

    it('should reject when the request fails', async () => {
        vi.mocked(metadata.show).mockResolvedValue(httpFailure(500));

        await expect(showMetadata('lvl-1', 'desks')).rejects.toThrow(
            'HTTP 500',
        );
    });
});
