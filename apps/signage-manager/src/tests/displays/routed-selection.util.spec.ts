import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { selectRoutedItem } from '../../app/displays/routed-selection.util';

interface Item {
    id: string;
}

describe('selectRoutedItem', () => {
    it('ignores a load that finishes after the route moved to another item', async () => {
        const id = signal('far');
        const selected = signal<Item | null>(null);
        let finish!: (item: Item) => void;
        const load = vi.fn(
            () => new Promise<Item>((resolve) => (finish = resolve)),
        );
        TestBed.runInInjectionContext(() =>
            selectRoutedItem({
                id,
                list: () => [{ id: 'near' }],
                selected,
                load,
            }),
        );
        TestBed.tick();
        expect(load).toHaveBeenCalledWith('far');

        id.set('near');
        TestBed.tick();
        expect(selected()?.id).toBe('near');
        // The effect would select `near` again after a stale write, so watch
        // the writes, not only the end value
        const set = vi.spyOn(selected, 'set');
        finish({ id: 'far' });
        await new Promise((resolve) => setTimeout(resolve));
        TestBed.tick();

        expect(set).not.toHaveBeenCalled();
        expect(selected()?.id).toBe('near');
    });
});
