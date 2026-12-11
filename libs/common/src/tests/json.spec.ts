import {
    jsonRecord,
    jsonRecords,
    jsonStrings,
    jsonText,
    toJsonValue,
} from '../lib/json';

describe('JSON helpers', () => {
    it('should copy app data to JSON without undefined values or methods', () => {
        class Item {
            id = 'item-1';
            note: string = undefined;
            label() {
                return this.id;
            }
        }

        expect(
            toJsonValue({ item: new Item(), list: [1, undefined] }),
        ).toStrictEqual({ item: { id: 'item-1' }, list: [1, null] });
        expect(toJsonValue(undefined)).toBeNull();
    });

    it('should give empty values for JSON of the wrong shape', () => {
        expect(jsonRecord({ id: 'a' })).toEqual({ id: 'a' });
        expect(jsonRecord([1])).toEqual({});
        expect(jsonRecord(null)).toEqual({});
        expect(jsonRecords([{ id: 'a' }, ['b'], 'c', null])).toEqual([
            { id: 'a' },
        ]);
        expect(jsonRecords({ id: 'a' })).toEqual([]);
        expect(jsonStrings(['a', 1, null, 'b'])).toEqual(['a', 'b']);
        expect(jsonStrings('a')).toEqual([]);
        expect(jsonStrings({ a: 'b' })).toEqual([]);
        expect(jsonText(1)).toBe('');
        expect(jsonText('a')).toBe('a');
    });
});
