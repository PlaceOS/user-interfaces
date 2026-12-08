import {
    Spectator,
    createComponentFactory,
    createHostFactory,
} from '@ngneat/spectator/vitest';
import { MockComponent } from 'ng-mocks';
import { BehaviorSubject } from 'rxjs';

import { IconComponent } from '../lib/icon.component';
import {
    SimpleTableComponent,
    splitMiddle,
} from '../lib/simple-table.component';
import { TableListComponent, fitItems } from '../lib/table-list.component';

describe('SimpleTableComponent', () => {
    let spectator: Spectator<SimpleTableComponent>;
    const createComponent = createComponentFactory({
        component: SimpleTableComponent,
        declarations: [MockComponent(IconComponent)],
    });

    const COLUMNS = [
        { key: 'name', name: 'Name' },
        { key: 'age', name: 'Age' },
    ];
    const DATA = [
        { id: '1', name: 'Alice', age: 30 },
        { id: '2', name: 'Bob', age: 25 },
        { id: '3', name: 'Carol', age: 35 },
    ];

    beforeEach(() => (spectator = createComponent()));

    it('should render headers and rows from the given data', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA });
        expect('#column-name').toContainText('Name');
        expect('#column-age').toContainText('Age');
        const table = spectator.query('[role="table"]');
        expect(table).toContainText('Alice');
        expect(table).toContainText('Bob');
        expect(table).toContainText('30');
    });

    it('should hide columns flagged with show false', () => {
        spectator.setInput({
            columns: [COLUMNS[0], { ...COLUMNS[1], show: false }],
            data: DATA,
        });
        expect('#column-name').toExist();
        expect('#column-age').not.toExist();
        expect(spectator.query('[role="table"]')).not.toContainText('30');
    });

    it('should align end columns and drop the border when asked', () => {
        spectator.setInput({
            columns: [COLUMNS[0], { ...COLUMNS[1], align: 'end' }],
            data: DATA,
        });
        expect('[role="table"]').toHaveClass('border');
        expect('#column-age').toHaveAttribute('data-align', 'end');
        const cells = spectator.queryAll('[data-row-index="0"] [role="cell"]');
        expect(cells[1]).toHaveClass(['justify-end', 'tabular-nums']);
        expect(cells[0]).not.toHaveClass('justify-end');

        spectator.setInput({ bordered: false });
        expect('[role="table"]').not.toHaveClass('border');
        expect('[role="table"]').not.toHaveAttribute('data-bordered');
    });

    it('should fill and wrap only when asked', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA });
        expect(spectator.element).not.toHaveClass(['fill', 'wrap']);

        spectator.setInput({ fill: true, wrap: true });
        expect(spectator.element).toHaveClass(['fill', 'wrap']);

        spectator.setInput({ fill: false, virtual_scroll: true });
        expect(spectator.element).toHaveClass('fill');
    });

    it('should show the empty message when there is no data', () => {
        spectator.setInput({
            columns: COLUMNS,
            data: [],
            empty_message: 'Nothing here',
        });
        expect('[role="table"]').toContainText('Nothing here');
    });

    it('should filter rows using the filter string', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, filter: 'ali' });
        const table = spectator.query('[role="table"]');
        expect(table).toContainText('Alice');
        expect(table).not.toContainText('Bob');
        expect(spectator.component.data_view()).toHaveLength(1);
    });

    it('should match values but not object keys when filtering', () => {
        const data = [
            { id: '1', name: 'Alice', zone: { id: 'z1', name: 'North' } },
            { id: '2', name: 'Bob', zone: { id: 'z2', name: 'South' } },
        ];
        spectator.setInput({ columns: COLUMNS, data, filter: 'name' });
        expect(spectator.component.data_view()).toHaveLength(0);
        spectator.setInput({ filter: 'south' });
        expect(spectator.component.data_view()).toEqual([data[1]]);
    });

    it('should sort numbers by value when the first value is empty', () => {
        const data = [
            { id: '1', age: null },
            { id: '2', age: 5 },
            { id: '3', age: 10 },
            { id: '4', age: 9 },
        ];
        spectator.setInput({ columns: COLUMNS, data });
        spectator.component.setSort('age');
        expect(spectator.component.data_view().map((_) => _.id)).toEqual([
            '2',
            '4',
            '3',
            '1',
        ]);
        spectator.component.setSort('age');
        expect(spectator.component.data_view().map((_) => _.id)).toEqual([
            '3',
            '4',
            '2',
            '1',
        ]);
    });

    it('should cycle sorting between ascending, descending and none', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, sortable: true });
        spectator.click('#column-age button');
        expect(spectator.component.sort()).toEqual({
            key: 'age',
            reverse: false,
        });
        expect(spectator.component.data_view().map((_) => _.name)).toEqual([
            'Bob',
            'Alice',
            'Carol',
        ]);
        spectator.click('#column-age button');
        expect(spectator.component.sort()).toEqual({
            key: 'age',
            reverse: true,
        });
        expect(spectator.component.data_view().map((_) => _.name)).toEqual([
            'Carol',
            'Alice',
            'Bob',
        ]);
        spectator.click('#column-age button');
        expect(spectator.component.sort()).toBeNull();
    });

    it('should announce the sort state and skip unsortable headers', () => {
        spectator.setInput({
            columns: [COLUMNS[0], { ...COLUMNS[1], sortable: false }],
            data: DATA,
            sortable: true,
        });
        expect('#column-name').toHaveAttribute('role', 'columnheader');
        expect('#column-name').toHaveAttribute('aria-sort', 'none');
        expect('#column-age').not.toHaveAttribute('aria-sort');
        expect('#column-age button').not.toExist();
        spectator.click('#column-name button');
        expect('#column-name').toHaveAttribute('aria-sort', 'ascending');
    });

    it('should show a loading state instead of the empty message', () => {
        spectator.setInput({
            columns: COLUMNS,
            data: [],
            empty_message: 'Nothing here',
            loading: true,
        });
        expect('[role="table"]').not.toContainText('Nothing here');
        expect('[aria-busy="true"]').toExist();
    });

    it('should paginate the data when a page size is set', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, page_size: 2 });
        expect(spectator.component.paginated_data()).toHaveLength(2);
        expect(spectator.component.total_pages()).toBe(2);
        expect(spectator.component.total_count()).toBe(3);
        const table = spectator.query('[role="table"]');
        expect(table).toContainText('Alice');
        expect(table).not.toContainText('Carol');
        // Move to the next page
        spectator.component.setPage(1);
        spectator.detectChanges();
        expect(spectator.component.paginated_data()).toHaveLength(1);
        expect(spectator.query('[role="table"]')).toContainText('Carol');
    });

    it('should keep the page on reload and reset it when the rows change', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, page_size: 2 });
        spectator.component.setPage(1);
        spectator.setInput({ data: DATA.map((_) => ({ ..._, age: 40 })) });
        spectator.detectChanges();
        expect(spectator.component.page()).toBe(1);

        spectator.setInput({ data: DATA.slice(1) });
        spectator.detectChanges();
        expect(spectator.component.page()).toBe(0);
    });

    it('should show an empty page range and disable paging with no rows', () => {
        spectator.setInput({ columns: COLUMNS, data: [], page_size: 2 });
        const footer = spectator.element.lastElementChild;
        expect(footer.textContent.replace(/\s+/g, ' ')).toContain('0 – 0 of 0');
        const buttons = [...footer.querySelectorAll('button')];
        expect(buttons).toHaveLength(4);
        expect(buttons.every((_) => _.disabled)).toBe(true);
    });

    it('should keep the row layout wide for horizontal scrolling', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, page_size: 2 });
        spectator.setInput({ min_width: '72rem' });
        const table = spectator.query<HTMLElement>('[role="table"]');
        expect(table.style.minWidth).toBe('72rem');
        expect(spectator.element.style.minWidth).toBe('72rem');
    });

    it('should select rows by key and select all rows', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, selectable: true });
        spectator.component.select('2', true);
        spectator.component.select('3', true);
        expect(spectator.component.selected()).toEqual(['2', '3']);
        spectator.component.select('2', false);
        expect(spectator.component.selected()).toEqual(['3']);
        spectator.component.selectAll(true);
        expect(spectator.component.selected()).toEqual(['3', '1', '2']);
        expect(spectator.component.all_selected()).toBe(true);
        spectator.component.selectAll(false);
        expect(spectator.component.selected()).toEqual([]);
    });

    it('should name each row checkbox after its row', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, selectable: true });
        const input = spectator.query(
            '[data-row-index="1"] input[type=checkbox]',
        );
        expect(input.getAttribute('aria-label')).toContain('2, Bob');
    });

    it('should skip rows that cannot be selected when selecting all', () => {
        spectator.setInput({
            columns: COLUMNS,
            data: DATA,
            selectable: true,
            can_select: (row) => row.age < 35,
        });
        spectator.component.selectAll(true);
        expect(spectator.component.selected()).toEqual(['1', '2']);
        expect(spectator.component.all_selected()).toBe(true);
    });

    it('should keep the selection when the data refreshes', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA, selectable: true });
        spectator.component.selectAll(true);
        spectator.setInput({ data: DATA.map((_) => ({ ..._ })) });
        expect(spectator.component.selected()).toEqual(['1', '2', '3']);
        spectator.setInput({ data: DATA.slice(1) });
        expect(spectator.component.selected()).toEqual(['2', '3']);
    });

    it('should show a load error with a retry action', () => {
        const spy = vi.spyOn(spectator.component.retry, 'emit');
        spectator.setInput({
            columns: COLUMNS,
            data: [],
            error: true,
            empty_message: 'Nothing here',
        });
        expect('[role="alert"]').toExist();
        expect('[role="table"]').not.toContainText('Nothing here');
        spectator.click('[role="alert"] button');
        expect(spy).toHaveBeenCalled();
    });

    it('should handle observable data sources', () => {
        const data = new BehaviorSubject(DATA.slice(0, 1));
        spectator.setInput({ columns: COLUMNS, data });
        expect(spectator.query('[role="table"]')).toContainText('Alice');
        expect(spectator.query('[role="table"]')).not.toContainText('Bob');
        data.next(DATA);
        spectator.detectChanges();
        expect(spectator.query('[role="table"]')).toContainText('Bob');
    });

    it('should emit the clicked row, but not for headers or controls in a cell', () => {
        const clicked = vi.fn();
        spectator.component.rowClicked.subscribe(clicked);
        spectator.setInput({ columns: COLUMNS, data: DATA, sortable: true });
        spectator.click('[data-row-index="1"] [role="cell"]');
        expect(clicked).toHaveBeenCalledWith(DATA[1]);
        spectator.click('#column-name button');
        const button = document.createElement('button');
        spectator.query('[data-row-index="2"] [role="cell"]').append(button);
        spectator.click(button);
        expect(clicked).toHaveBeenCalledTimes(1);
    });

    it('should let keyboard users activate rows when a parent listens', () => {
        spectator.setInput({ columns: COLUMNS, data: DATA });
        expect('[table-row][tabindex]').not.toExist();
        const clicked = vi.fn();
        spectator.component.rowClicked.subscribe(clicked);
        spectator.detectChanges();
        const row = spectator.query('[data-row-index="2"]');
        expect(row).toHaveAttribute('tabindex', '0');
        const space = new KeyboardEvent('keydown', {
            key: ' ',
            bubbles: true,
            cancelable: true,
        });
        row.dispatchEvent(space);
        expect(clicked).toHaveBeenCalledWith(DATA[2]);
        expect(space.defaultPrevented).toBe(true);
    });

    it('should pin columns to each edge after the columns before them', () => {
        spectator.setInput({
            columns: [
                { key: 'id', name: 'ID', sticky: 'start', size: '4rem' },
                { key: 'name', name: 'Name', sticky: 'start' },
                { key: 'age', name: 'Age', sticky: 'end', size: '5rem' },
            ],
            data: DATA,
            selectable: true,
        });
        const cells = spectator.queryAll<HTMLElement>(
            '[data-row-index="0"] > [role="cell"]',
        );
        expect(cells[0].style.left).toBe('0px');
        expect(cells[1].style.left).toBe('2.5rem');
        expect(cells[2].style.left).toContain('calc(');
        expect(cells[2]).toHaveAttribute('sticky-edge', 'start');
        expect(cells[3].style.right).toBe('0px');
        expect(cells[3]).toHaveAttribute('sticky-edge', 'end');
        expect('#column-name').toHaveAttribute('sticky-edge', 'start');
    });

    describe('folded columns', () => {
        let resize: () => void = () => undefined;
        let width = 1000;

        /** Give the table a width in rem, plus 2px for the grid border */
        function setWidth(rem: number, border = 2) {
            width = rem * 16 + border;
            resize();
            spectator.detectChanges();
        }

        beforeEach(() => {
            vi.stubGlobal(
                'ResizeObserver',
                // Only the table's own observer follows the test width
                class {
                    constructor(private callback: () => void) {}
                    observe(element: Element) {
                        if (element === spectator.element) {
                            resize = this.callback;
                        }
                    }
                    disconnect() {}
                },
            );
            width = 1000;
            Object.defineProperty(spectator.element, 'clientWidth', {
                get: () => width,
            });
        });

        afterEach(() => vi.unstubAllGlobals());

        const FOLD_COLUMNS = [
            { key: 'name', name: 'Name', size: '10rem' },
            { key: 'age', name: 'Age', size: '10rem', priority: 1 },
            { key: 'id', name: 'ID', size: '10rem', priority: 2 },
        ];

        it('should move high priority columns into row details when narrow', () => {
            spectator.setInput({ columns: FOLD_COLUMNS, data: DATA });
            spectator.detectChanges();
            resize();
            spectator.detectChanges();
            expect('#column-id').toExist();
            expect('[row-expander]').not.toExist();

            // All three fit with the border, so no room is kept for the expander
            setWidth(30);
            expect('#column-id').toExist();
            expect('[row-expander]').not.toExist();

            // 10rem for Name and Age, 2rem for the details button and 2px
            // for the grid border
            setWidth(22);
            expect('#column-id').not.toExist();
            expect('#column-age').toExist();

            // Without room for the border, Age folds too
            setWidth(22, 0);
            expect('#column-age').not.toExist();

            setWidth(22);
            expect('[hidden-columns]').toContainText('+1');

            spectator.click('[data-row-index="1"] [row-expander] button');
            const details = spectator.query(
                '[data-row-index="1"] [row-details]',
            );
            expect(details).toContainText('ID');
            expect(details).toContainText('2');
            expect('[data-row-index="0"] [row-details]').not.toExist();
        });

        it('should show a narrow folded column again in the room a wide fold leaves', () => {
            spectator.setInput({
                columns: [
                    { key: 'name', name: 'Name', size: '10rem' },
                    { key: 'id', name: 'ID', size: '12rem', priority: 1 },
                    { key: 'age', name: 'Age', size: '4rem', priority: 2 },
                ],
                data: DATA,
            });
            // Age folds first, then ID. Age then fits in the 6rem left.
            setWidth(18);
            expect('#column-id').not.toExist();
            expect('#column-age').toExist();
        });

        it('should fold a column that is empty in every row first', () => {
            const columns = [
                ...FOLD_COLUMNS,
                { key: 'note', name: 'Note', size: '10rem', priority: 1 },
            ];
            const data = DATA.map((row, i) => ({
                ...row,
                note: i ? null : [],
            }));
            spectator.setInput({ columns, data });
            setWidth(32);
            expect('#column-note').not.toExist();
            expect('#column-id').toExist();

            // A table without rows has no empty columns
            spectator.setInput({
                columns: columns.map((_) =>
                    _.key === 'note' ? { ..._, value: () => null } : _,
                ),
                data: [],
            });
            setWidth(32);
            expect('#column-note').toExist();

            // A key that no row has is not empty data, e.g. a template column
            spectator.setInput({ columns, data: DATA });
            setWidth(32);
            expect('#column-note').toExist();
            expect('#column-id').not.toExist();
        });

        it('should show all items of a folded list in the row details', () => {
            const columns = [
                FOLD_COLUMNS[0],
                { key: 'tags', name: 'Tags', size: '10rem', priority: 1 },
            ];
            const data = DATA.map((row) => ({ ...row, tags: ['a', 'b'] }));
            spectator.setInput({ columns, data });
            setWidth(14);
            spectator.click('[data-row-index="0"] [row-expander] button');
            const list = spectator.query('[row-details] table-list');
            expect(list).toHaveClass('flex-wrap');
            expect(list.querySelectorAll('[list-item]').length).toBe(2);
            expect(list.querySelector('[list-more]')).toHaveClass('invisible');
        });

        it('should open the row details on a click when no parent listens to rows', () => {
            spectator.setInput({ columns: FOLD_COLUMNS, data: DATA });
            setWidth(22);
            spectator.click(
                '[data-row-index="1"] > [role="cell"]:not([row-expander])',
            );
            const details = '[data-row-index="1"] [row-details]';
            expect(details).toExist();
            expect('[data-row-index="1"]').toHaveAttribute('data-open');
            // A click in the details does not close them
            spectator.click(`${details} dd`);
            expect(details).toExist();
            spectator.click(
                '[data-row-index="1"] > [role="cell"]:not([row-expander])',
            );
            expect(details).not.toExist();

            // A parent that listens gets the click instead
            const clicked = vi.fn();
            spectator.component.rowClicked.subscribe(clicked);
            spectator.click(
                '[data-row-index="1"] > [role="cell"]:not([row-expander])',
            );
            expect(clicked).toHaveBeenCalledWith(DATA[1]);
            expect(details).not.toExist();
        });

        it('should list the folded columns and open them in every row', async () => {
            vi.useFakeTimers();
            spectator.setInput({ columns: FOLD_COLUMNS, data: DATA });
            setWidth(22);
            spectator.click('[hidden-columns]');
            await vi.advanceTimersByTimeAsync(100);
            spectator.detectChanges();
            const popup = document.querySelector('.cdk-overlay-pane');
            expect(popup).toContainText('ID');
            const button = popup.querySelector('button');
            button.click();
            spectator.detectChanges();
            expect(spectator.queryAll('[row-details]')).toHaveLength(3);
            button.click();
            spectator.detectChanges();
            expect('[row-details]').not.toExist();
            vi.useRealTimers();
        });
    });

    it('should show and sort a column by its value function', () => {
        const data = [
            { id: '1', extension_data: { pass: 'B2' } },
            { id: '2', extension_data: {} },
            { id: '3', extension_data: { pass: 'A1' } },
        ];
        spectator.setInput({
            columns: [
                {
                    key: 'pass',
                    name: 'Pass',
                    value: (row: (typeof data)[number]) =>
                        row.extension_data.pass,
                },
            ],
            data,
        });
        expect(spectator.queryAll('[role="cell"]')[0]).toHaveText('B2');
        spectator.component.setSort('pass');
        expect(spectator.component.data_view().map((_) => _.id)).toEqual([
            '3',
            '1',
            '2',
        ]);
    });

    it('should show list values as chips and sort empty lists last', () => {
        const data = [
            { id: '1', tags: [] },
            { id: '2', tags: ['quiet', 'window'] },
            { id: '3', tags: ['dock'] },
        ];
        spectator.setInput({
            columns: [{ key: 'tags', name: 'Tags' }],
            data,
        });
        const cells = spectator.queryAll('[role="cell"]');
        expect(cells[0].querySelector('table-list')).toBeNull();
        expect(cells[1].querySelectorAll('[list-item]').length).toBe(2);
        spectator.component.setSort('tags');
        expect(spectator.component.data_view().map((_) => _.id)).toEqual([
            '3',
            '2',
            '1',
        ]);
    });

    it('should list the hidden items when the pointer is on the "+N" count', async () => {
        vi.useFakeTimers();
        // A cell renders 50 items, so 52 items always hide 2
        const tags = Array.from({ length: 52 }, (_, i) => `tag-${i + 1}`);
        spectator.setInput({
            columns: [{ key: 'tags', name: 'Tags' }],
            data: [{ id: '1', tags }],
        });
        const more = spectator.query('[list-more]');
        expect(more).toHaveText('+2');
        more.dispatchEvent(new Event('pointerenter'));
        await vi.advanceTimersByTimeAsync(100);
        const popup = document.querySelector('[hidden-items]');
        expect(popup.querySelectorAll('li')).toHaveLength(2);
        expect(popup).toContainText('tag-51');
        expect(popup).toContainText('tag-52');
        vi.useRealTimers();
    });

    it('should keep the fit of a list when a value function makes a new array with the same items', () => {
        spectator.setInput({
            columns: [
                {
                    key: 'tags',
                    name: 'Tags',
                    value: (row: { tags: string[] }) => row.tags.slice(),
                },
            ],
            data: [{ id: '1', tags: ['quiet', 'window', 'dock'] }],
        });
        const list = spectator.query(TableListComponent);
        list.visible.set(1);
        spectator.detectChanges();
        expect(list.visible()).toBe(1);
    });

    it('should count the items that a long list does not show', async () => {
        vi.useFakeTimers();
        const tags = Array.from({ length: 120 }, (_, i) => `tag-${i + 1}`);
        spectator.setInput({
            columns: [{ key: 'tags', name: 'Tags' }],
            data: [{ id: '1', tags }],
        });
        const more = spectator.query('[list-more]');
        expect(more.querySelector('[aria-hidden]')).toHaveText('+70');
        expect(more.querySelector('.sr-only')).toContainText('tag-51');
        more.dispatchEvent(new Event('pointerenter'));
        await vi.advanceTimersByTimeAsync(100);
        const popup = document.querySelector('[hidden-items]');
        expect(popup.querySelectorAll('[status-chip]')).toHaveLength(50);
        expect(popup.querySelector('[hidden-rest]')).not.toBeNull();
        vi.useRealTimers();
    });

    it('should wrap lists in a wrap table and count the items it does not render', () => {
        const tags = Array.from({ length: 60 }, (_, i) => `tag-${i + 1}`);
        spectator.setInput({
            columns: [{ key: 'tags', name: 'Tags' }],
            data: [{ id: '1', tags }],
            wrap: true,
        });
        const list = spectator.query('table-list');
        expect(list).toHaveClass('flex-wrap');
        expect(
            list.querySelectorAll('[list-item]:not(.invisible)'),
        ).toHaveLength(50);
        const more = list.querySelector('[list-more]');
        expect(more).not.toHaveClass('invisible');
        expect(more.querySelector('[aria-hidden]')).toHaveText('+10');
    });

    it('should fit list items in front of the "+N" count', () => {
        // All fit: 40 + 4 + 40 + 4 + 40 = 128
        expect(fitItems([40, 40, 40], 30, 4, 128)).toBe(3);
        // Two items and the count: 30 + 44 + 44 = 118
        expect(fitItems([40, 40, 40], 30, 4, 120)).toBe(2);
        // Items that are not rendered always need the count
        expect(fitItems([40, 40], 30, 4, 200, 5)).toBe(2);
        // The first item always shows, cut to fit
        expect(fitItems([300, 40], 30, 4, 100)).toBe(1);
    });

    it('should cut a middle-cut value before its last part', () => {
        expect(splitMiddle('desk-bld-01-045')).toEqual(['desk-bld-01', '-045']);
        expect(splitMiddle('abcdefghijklmnop')).toEqual([
            'abcdefghij',
            'klmnop',
        ]);
        expect(splitMiddle('short')).toEqual(['short', '']);
        spectator.setInput({
            columns: [{ key: 'name', name: 'Name', truncate: 'middle' }],
            data: [{ id: '1', name: 'desk-bld-01-045' }],
        });
        const parts = spectator.queryAll('[role="cell"] .truncate + span');
        expect(parts[0]).toHaveText('-045');
    });

    it('should show a header for each group of rows that are together', () => {
        const rows = [
            { id: '1', name: 'Alice', day: 'Mon' },
            { id: '2', name: 'Carol', day: 'Mon' },
            { id: '3', name: 'Bob', day: 'Tue' },
        ];
        spectator.setInput({
            columns: [COLUMNS[0]],
            data: rows,
            sortable: true,
            group_by: (row) => row.day,
        });
        const groups = spectator.queryAll('[table-group]');
        expect(
            groups.map((_) => _.textContent.replace(/\s+/g, ' ').trim()),
        ).toEqual(['Mon 2', 'Tue 1']);
        expect(groups[1]).toHaveAttribute('aria-rowindex', '5');
        expect('[data-row-index="2"]').toHaveAttribute('aria-rowindex', '6');
        expect('[role="table"]').toHaveAttribute('aria-rowcount', '6');

        // Sorted by name, the Monday rows are no longer together
        spectator.component.sort.set({ key: 'name', reverse: false });
        spectator.detectChanges();
        expect('[table-group]').not.toExist();
    });

    describe('child rows', () => {
        const createHost = createHostFactory({
            component: SimpleTableComponent,
            declarations: [MockComponent(IconComponent)],
        });

        it('should use the row expander to show children when asked', () => {
            const host = createHost(
                `<simple-table
                    [columns]="columns"
                    [data]="data"
                    [expand_children]="true"
                    [(show_children)]="shown"
                    [child_template]="child"
                />
                <ng-template #child let-row="row">
                    <p child-text>Items of {{ row.name }}</p>
                </ng-template>`,
                {
                    hostProps: {
                        columns: COLUMNS,
                        data: DATA,
                        shown: {} as Record<string, boolean>,
                    },
                },
            );
            // No column folds, so the header has no count
            expect(host.queryAll('[table-row] [row-expander]')).toHaveLength(3);
            expect(host.query('[table-header] [row-expander]')).toHaveText('');

            host.click('[data-row-index="1"] [row-expander] button');
            expect(host.hostComponent['shown']).toEqual({ '2': true });
            expect('[child-text]').toHaveText('Items of Bob');
            expect(
                host.query('[data-row-index="1"] [row-expander] button'),
            ).toHaveAttribute('aria-expanded', 'true');
            expect('[row-details]').not.toExist();
        });

        it('should give an expander only to rows the function allows', () => {
            const host = createHost(
                `<simple-table
                    [columns]="columns"
                    [data]="data"
                    [expand_children]="hasItems"
                    [show_children]="{ '1': true }"
                    [child_template]="child"
                />
                <ng-template #child let-row="row">
                    <p child-text>Items of {{ row.name }}</p>
                </ng-template>`,
                {
                    hostProps: {
                        columns: COLUMNS,
                        data: DATA,
                        hasItems: (row: { id: string }) => row.id === '2',
                    },
                },
            );
            const buttons = host.queryAll('[table-row] [row-expander] button');
            expect(buttons).toHaveLength(1);
            expect(
                host.query('[data-row-index="1"] [row-expander] button'),
            ).toExist();
            // Row 1 is marked open but has no children, so nothing shows
            expect('[child-text]').not.toExist();

            // No row has children, so the expander column goes away
            host.setHostInput({ hasItems: () => false });
            expect('[row-expander]').not.toExist();
        });
    });

    describe('virtual scrolling', () => {
        const rows = Array.from({ length: 2000 }, (_, index) => ({
            id: `row-${index}`,
            name: `Row ${index}`,
            age: index,
        }));

        function scrollTo(top: number) {
            spectator.element.scrollTop = top;
            spectator.dispatchFakeEvent(spectator.element, 'scroll');
        }

        beforeEach(() => {
            Object.defineProperty(spectator.element, 'clientHeight', {
                value: 640,
            });
            spectator.setInput({
                columns: [{ key: '_index', name: '#' }, ...COLUMNS],
                data: rows,
                virtual_scroll: true,
            });
        });

        afterEach(() => vi.unstubAllGlobals());

        it('should render a bounded window and reach the middle and last rows', () => {
            expect(spectator.queryAll('[table-row]').length).toBeLessThan(40);
            expect(spectator.component.data_view()).toHaveLength(2000);
            scrollTo(64000);
            expect('[data-row-index="1000"]').toContainText('Row 1000');
            expect('[data-row-index="1000"] [role="cell"]').toContainText(
                '1001',
            );
            expect('[data-row-index="0"]').not.toExist();
            expect(spectator.queryAll('[table-row]').length).toBeLessThan(40);
            scrollTo(128000 - 640);
            expect('[data-row-index="1999"]').toContainText('Row 1999');
        });

        it('should select across the full data and emit rows outside the first window', () => {
            const clicked = vi.fn();
            spectator.component.rowClicked.subscribe(clicked);
            spectator.setInput({ selectable: true });
            spectator.component.selectAll(true);
            expect(spectator.component.selected()).toHaveLength(2000);
            scrollTo(64000);
            const cell = spectator.query(
                '[data-row-index="1000"] [role="cell"]:not([row-selector])',
            );
            spectator.click(cell);
            expect(clicked).toHaveBeenCalledWith(rows[1000]);
        });

        it('should keep the scroll on refresh and reset it for search and sorting', () => {
            scrollTo(64000);
            spectator.setInput({ data: rows.map((row) => ({ ...row })) });
            expect(spectator.element.scrollTop).toBe(64000);
            spectator.setInput({ filter: 'Row 1999' });
            expect(spectator.element.scrollTop).toBe(0);
            expect(spectator.queryAll('[table-row]')).toHaveLength(1);
            expect('[table-row]').toContainText('Row 1999');
            spectator.setInput({ filter: '' });
            scrollTo(64000);
            spectator.component.setSort('age');
            spectator.detectChanges();
            expect(spectator.element.scrollTop).toBe(0);
            scrollTo(64000);
            spectator.component.setSort('age');
            spectator.detectChanges();
            expect(spectator.element.scrollTop).toBe(0);
            expect('[data-row-index="0"]').toContainText('Row 1999');
        });

        it.each([0, 990])(
            'should keep the visible row when row %i is removed above it',
            (removed_index) => {
                scrollTo(64017);
                spectator.setInput({
                    data: rows.filter((_, index) => index !== removed_index),
                });
                expect(spectator.element.scrollTop).toBe(63953);
                expect('[data-row-index="999"]').toContainText('Row 1000');
                expect(spectator.queryAll('[table-row]').length).toBeLessThan(
                    40,
                );
            },
        );

        it('should keep the visible row when a poll inserts a new row above it', () => {
            scrollTo(64017);
            spectator.setInput({
                data: [{ id: 'new', name: 'New visitor', age: -1 }, ...rows],
            });
            expect(spectator.element.scrollTop).toBe(64081);
            expect('[data-row-index="1001"]').toContainText('Row 1000');
        });

        it('should return to the top when the visible anchor row is removed', () => {
            scrollTo(64017);
            spectator.setInput({
                data: rows.filter((row) => row.id !== 'row-1000'),
            });
            expect(spectator.element.scrollTop).toBe(0);
            expect('[data-row-index="0"]').toContainText('Row 0');
        });

        it('should measure variable row heights, preserve the visible anchor, and disconnect observers', () => {
            let resize: () => void = () => undefined;
            const disconnect = vi.fn();
            vi.stubGlobal(
                'ResizeObserver',
                class {
                    constructor(callback: () => void) {
                        resize = callback;
                    }
                    observe() {}
                    disconnect = disconnect;
                },
            );
            Object.defineProperty(spectator.element, 'clientWidth', {
                value: 1200,
            });
            spectator.setInput({ data: [...rows] });
            // Start measurement through the render callback, as in the browser.
            spectator.setInput({ show_header: false });
            spectator.detectChanges();
            const first = spectator.query<HTMLElement>('[data-row-index="0"]');
            vi.spyOn(first, 'getBoundingClientRect').mockReturnValue({
                height: 160,
            } as DOMRect);
            resize();
            spectator.detectChanges();
            expect(spectator.component.row_offsets()[1]).toBe(160);
            scrollTo(640);
            const before = spectator.element.scrollTop;
            vi.spyOn(first, 'getBoundingClientRect').mockReturnValue({
                height: 240,
            } as DOMRect);
            resize();
            spectator.detectChanges();
            expect(spectator.element.scrollTop).toBe(before + 80);
            expect(spectator.component.row_offsets()[1]).toBe(240);
            spectator.setInput({ data: rows.slice(1) });
            expect(spectator.element.scrollTop).toBe(before + 80 - 240);
            spectator.fixture.destroy();
            expect(disconnect).toHaveBeenCalled();
            vi.unstubAllGlobals();
        });

        it('should measure each row that shares a key on its own', () => {
            let resize = () => undefined;
            vi.stubGlobal(
                'ResizeObserver',
                class {
                    constructor(callback: () => undefined) {
                        resize = callback;
                    }
                    observe() {}
                    disconnect() {}
                },
            );
            Object.defineProperty(spectator.element, 'clientWidth', {
                value: 1200,
            });
            // The same object twice, as a row template can use the index
            const repeated = { id: 'same', name: 'Tall', age: 2 };
            spectator.setInput({
                data: [
                    { id: 'same', name: 'Short', age: 1 },
                    repeated,
                    repeated,
                    ...rows,
                ],
                show_header: false,
            });
            spectator.detectChanges();
            [96, 160, 224].forEach((height, index) =>
                vi
                    .spyOn(
                        spectator.query<HTMLElement>(
                            `[data-row-index="${index}"]`,
                        ),
                        'getBoundingClientRect',
                    )
                    .mockReturnValue({ height } as DOMRect),
            );
            resize();
            spectator.detectChanges();
            const offsets = spectator.component.row_offsets();
            expect(offsets.slice(1, 4)).toEqual([96, 256, 480]);
            // A second measurement of the same rows changes nothing.
            resize();
            spectator.detectChanges();
            expect(spectator.component.row_offsets()).toBe(offsets);
        });

        it('should stay at the end when the last rendered rows are taller than estimated', () => {
            let resize = () => undefined;
            vi.stubGlobal(
                'ResizeObserver',
                class {
                    constructor(callback: () => undefined) {
                        resize = callback;
                    }
                    observe() {}
                    disconnect() {}
                },
            );
            let scroll_height = 128000;
            let scroll_top = 0;
            Object.defineProperties(spectator.element, {
                clientWidth: { value: 1200 },
                scrollHeight: { get: () => scroll_height },
                scrollTop: {
                    get: () => scroll_top,
                    set: (value: number) => {
                        scroll_top = Math.min(value, scroll_height - 640);
                    },
                },
            });
            spectator.setInput({ show_header: false });
            scrollTo(scroll_height - 640);
            const last = spectator.query<HTMLElement>(
                '[data-row-index="1999"]',
            );
            vi.spyOn(last, 'getBoundingClientRect').mockReturnValue({
                height: 192,
            } as DOMRect);
            // Layout grows before ResizeObserver measures the new row.
            scroll_height += 128;
            resize();
            spectator.detectChanges();
            expect(spectator.element.scrollTop).toBe(scroll_height - 640);
            expect('[data-row-index="1999"]').toContainText('Row 1999');
        });
    });
});
