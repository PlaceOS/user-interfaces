import {
    cateringSettingsFromJson,
    rulesetsFromJson,
} from '../lib/catering-metadata';

describe('catering metadata', () => {
    it('should keep only rulesets with a name and a list of rules', () => {
        const rulesets = rulesetsFromJson([
            {
                id: 'r1',
                name: 'Drinks',
                rules: [['min_length', '1 hour'], ['max_length'], [5, 10]],
                // Fields that the app does not use stay, so a save keeps them
                description: 'Kept',
            },
            { id: 7, name: '*', rules: [] },
            { name: 5, rules: [] },
            { name: 'No rules' },
            'Drinks',
        ]);

        expect(rulesets).toEqual([
            {
                id: 'r1',
                name: 'Drinks',
                rules: [['min_length', '1 hour']],
                description: 'Kept',
            },
            { name: '*', rules: [] },
        ]);
        expect(rulesetsFromJson(undefined)).toEqual([]);
    });

    it('should leave out settings of the wrong type and keep other fields', () => {
        expect(
            cateringSettingsFromJson({
                require_notes: 'yes',
                charge_codes: ['CC-1', 5],
                disabled_rooms: 'room-1',
                other: 'kept',
            }),
        ).toEqual({ charge_codes: ['CC-1'], other: 'kept' });
        expect(cateringSettingsFromJson(['CC-1'])).toEqual({});
    });
});
