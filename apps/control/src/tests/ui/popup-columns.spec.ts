import { popupColumnClasses } from '../../app/ui/popup-columns';

describe('popupColumnClasses', () => {
    it('should add a column for each group of items, up to 3', () => {
        expect(popupColumnClasses(0, 3)).toBe('grid-cols-1');
        expect(popupColumnClasses(3, 3)).toBe('grid-cols-1');
        expect(popupColumnClasses(4, 3)).toBe('grid-cols-1 sm:md:grid-cols-2');
        expect(popupColumnClasses(7, 3)).toBe(
            'grid-cols-1 sm:md:grid-cols-2 sm:lg:grid-cols-3',
        );
        expect(popupColumnClasses(50, 3)).toBe(
            'grid-cols-1 sm:md:grid-cols-2 sm:lg:grid-cols-3',
        );
    });
});
