import { type Schema } from '@placeos/ts-client';
import { requestBody } from '../lib/request-body';

type Node = Schema<unknown>['node'];

const string: Node = { kind: 'string' };
const integer: Node = { kind: 'integer', min: -(2 ** 31), max: 2 ** 31 - 1 };
const nullable = (inner: Node): Node => ({ kind: 'nullable', inner });
const literal = (...values: string[]): Node => ({
    kind: 'literal',
    values: new Set(values),
});
const union = (...variants: Node[]): Node => ({ kind: 'union', variants });
const object = (fields: Record<string, Node>): Node => ({
    kind: 'object',
    keys: new Set(Object.keys(fields)),
    fields: Object.entries(fields).map(([key, node]) => ({
        key,
        node,
        required_in_response: false,
        required_in_request: false,
    })),
});

/** The request body of `value` for a schema with the root `node` */
const fitTo = (node: Node, value: unknown) => requestBody({ node }, value);

describe('requestBody', () => {
    it('should drop fields that the schema does not have, also in nested objects', () => {
        const node = object({
            title: string,
            description: string,
            details: object({ name: string }),
            items: { kind: 'array', items: object({ id: string }) },
        });

        expect(
            fitTo(node, {
                title: 'Desk',
                date: 1,
                description: undefined,
                details: { name: 'Level 1', map_id: 'map-1' },
                items: [{ id: 'a', extra: true }],
            }),
        ).toStrictEqual({
            title: 'Desk',
            details: { name: 'Level 1' },
            items: [{ id: 'a' }],
        });
    });

    it('should keep null for a nullable field and drop null for other fields', () => {
        const node = object({
            parent_id: nullable(string),
            title: string,
            tags: { kind: 'array', items: string },
        });

        expect(
            fitTo(node, { parent_id: null, title: null, tags: ['a', null] }),
        ).toEqual({ parent_id: null, tags: ['a'] });
    });

    it('should turn a string of digits into an integer and match a literal in any case', () => {
        const node = object({ id: integer, permission: literal('open') });

        expect(fitTo(node, { id: '42', permission: 'OPEN' })).toEqual({
            id: 42,
            permission: 'open',
        });
        // Other values stay, so the client rejects them with their path
        expect(fitTo(node, { id: 'bkn-1', permission: 'shared' })).toEqual({
            id: 'bkn-1',
            permission: 'shared',
        });
    });

    it('should keep a union value that fits a branch, and fit others to the first branch that accepts them', () => {
        const short = object({ id: string });
        const long = object({ id: string, name: string });

        // Fitting to the first branch would drop `name`
        expect(fitTo(union(short, long), { id: 'a', name: 'A' })).toEqual({
            id: 'a',
            name: 'A',
        });
        // Both branches accept their fitted value, so the first one wins
        expect(
            fitTo(union(short, long), { id: 'a', name: 'A', extra: true }),
        ).toEqual({ id: 'a' });
        // `'7'` fits no branch. The literal branch keeps it unchanged, which
        // fails that branch, so the integer branch gives the result.
        expect(fitTo(union(literal('open'), integer), '7')).toBe(7);
        expect(fitTo(union(literal('open'), integer), 'OPEN')).toBe('open');
    });
});
