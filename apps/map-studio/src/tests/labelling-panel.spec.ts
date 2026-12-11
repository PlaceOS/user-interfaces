import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { DbService } from '../app/data/db';
import { StoreService, toCsvField } from '../app/data/store.service';
import { EditorStateService } from '../app/editor/editor-state.service';
import {
    LabellingPanelComponent,
    parseIdList,
} from '../app/editor/labelling-panel.component';
import { MapDbService } from './map-db';

describe('parseIdList', () => {
    it('reads back the quoted and guarded cells that the id export writes', () => {
        const row = ['room-1', '=Say "hi", now', 'room'].map(toCsvField);
        const [entry] = parseIdList(
            `svg_id,label,object_type\n${row.join(',')}`,
        );

        expect(entry).toEqual({
            id: 'room-1',
            label: '=Say "hi", now',
            type: 'room',
            assigned: false,
        });
    });

    it('skips a header row', () => {
        const ids = parseIdList('svg_id,label\nroom-01,Board Room');
        expect(ids.map((entry) => entry.id)).toEqual(['room-01']);
    });

    it('keeps a first row whose id contains "id" or "name"', () => {
        const ids = parseIdList('grid-01,Middle Room\nnamecheap-2');
        expect(ids.map((entry) => entry.id)).toEqual([
            'grid-01',
            'namecheap-2',
        ]);
    });

    it('ignores blank lines and rows with no id', () => {
        expect(parseIdList('  \n')).toEqual([]);
        const ids = parseIdList('room-01\n\n,Orphan label\nroom-02');
        expect(ids.map((entry) => entry.id)).toEqual(['room-01', 'room-02']);
    });
});

describe('LabellingPanelComponent', () => {
    let editor: EditorStateService;
    let panel: LabellingPanelComponent;

    const svgIds = () => editor.objects().map((object) => object.svg_id);

    beforeEach(async () => {
        sessionStorage.clear();
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                { provide: DbService, useClass: MapDbService },
                EditorStateService,
            ],
        });
        const store = TestBed.inject(StoreService);
        editor = TestBed.inject(EditorStateService);
        const floorplan = await store.addFloorplan('p1', 'Level 1');
        await store.createObject(floorplan.id, {
            svg_id: 'room-001',
            label: 'Room 1',
            object_type: 'room',
            layer: 'rooms',
        });
        await editor.load(floorplan.id);
        panel = TestBed.createComponent(
            LabellingPanelComponent,
        ).componentInstance;
        panel.auto_type.set('room');
    });

    afterEach(() => vi.unstubAllGlobals());

    it('asks before auto-numbering replaces an id a person set, and keeps it on cancel', async () => {
        await editor.createObject({
            object_type: 'room',
            svg_id: 'boardroom',
            layer: 'rooms',
        });
        const ask = vi.fn(() => false);
        vi.stubGlobal('confirm', ask);

        await panel.autoNumber();
        expect(ask).toHaveBeenCalledWith(
            expect.stringContaining('Replace 1 existing room ID'),
        );
        expect(svgIds()).toEqual(['room-001', 'boardroom']);

        ask.mockReturnValue(true);
        await panel.autoNumber();
        expect(svgIds()).toEqual(['room-001', 'room-002']);
    });

    it('auto-numbers without asking when no id would change', async () => {
        await editor.createObject({ object_type: 'room', layer: 'rooms' });
        const ask = vi.fn(() => false);
        vi.stubGlobal('confirm', ask);

        await panel.autoNumber();

        expect(ask).not.toHaveBeenCalled();
        expect(svgIds()).toEqual(['room-001', 'room-002']);
    });

    it('gives the selected object an imported id and label and ticks the id off', () => {
        const entry = { id: 'L1-BR', label: 'Boardroom', assigned: false };
        panel.imported.set([entry]);

        // Nothing is selected, so nothing changes
        panel.assign(entry);
        expect(svgIds()).toEqual(['room-001']);
        expect(panel.assigned()).toEqual([]);
        expect(editor.can_undo()).toBe(false);

        editor.select(editor.objects()[0].id);
        panel.assign(entry);

        expect(editor.objects()[0]).toMatchObject({
            svg_id: 'L1-BR',
            label: 'Boardroom',
        });
        expect(panel.assigned().map((item) => item.id)).toEqual(['L1-BR']);
        editor.undo();
        expect(editor.objects()[0]).toMatchObject({
            svg_id: 'room-001',
            label: 'Room 1',
        });
        expect(editor.can_undo()).toBe(false);
    });
});
