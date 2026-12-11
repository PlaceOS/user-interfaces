import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
    ActivatedRoute,
    convertToParamMap,
    provideRouter,
} from '@angular/router';

import { DbService } from '../app/data/db';
import { StoreService } from '../app/data/store.service';
import { EditorComponent } from '../app/editor/editor.component';
import { MapDbService } from './map-db';

describe('EditorComponent', () => {
    let floorplan_id: string;
    let editor: EditorComponent;
    let fixture: ComponentFixture<EditorComponent>;

    /** Presses `key` with `target` as the focused element */
    const press = (target: EventTarget, key: string, ctrlKey = false) =>
        target.dispatchEvent(
            new KeyboardEvent('keydown', { key, ctrlKey, bubbles: true }),
        );

    beforeEach(async () => {
        // jsdom has no ResizeObserver; the canvas only uses it for sizing
        vi.stubGlobal(
            'ResizeObserver',
            class {
                public observe() {}
                public disconnect() {}
            },
        );
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                provideRouter([]),
                { provide: DbService, useClass: MapDbService },
                {
                    provide: ActivatedRoute,
                    useFactory: () => ({
                        snapshot: {
                            paramMap: convertToParamMap({ floorplan_id }),
                        },
                    }),
                },
            ],
        });
        const store = TestBed.inject(StoreService);
        floorplan_id = (await store.addFloorplan('p1', 'Level 1')).id;
        await store.createObject(floorplan_id, {
            label: 'Room 1',
            object_type: 'room',
            layer: 'rooms',
            geometry: { type: 'rect', x: 0, y: 0, width: 50, height: 50 },
        });
        fixture = TestBed.createComponent(EditorComponent);
        editor = fixture.componentInstance;
        await vi.waitFor(() => expect(editor.state.objects()).toHaveLength(1));
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        document.body.innerHTML = '';
    });

    it('does not delete the selection when Delete is typed in the Objects filter', async () => {
        // Attached, so the key event bubbles up to the window listener
        document.body.appendChild(fixture.nativeElement);
        editor.left_tab.set('objects');
        await fixture.whenStable();
        const filter: HTMLInputElement = fixture.nativeElement.querySelector(
            'map-studio-object-list-panel input[aria-label="Filter objects"]',
        );
        editor.state.select(editor.state.objects()[0].id);

        press(filter, 'Delete');
        await Promise.resolve();
        expect(editor.state.objects()).toHaveLength(1);

        press(document.body, 'Delete');
        await vi.waitFor(() => expect(editor.state.objects()).toHaveLength(0));
    });

    it('saves with Ctrl+S even from a text field', async () => {
        const input = document.body.appendChild(
            document.createElement('input'),
        );
        await editor.state.updateObject(editor.state.objects()[0].id, {
            label: 'Renamed',
        });
        expect(editor.state.dirty()).toBe(true);

        press(input, 's', true);

        await vi.waitFor(() => expect(editor.state.dirty()).toBe(false));
    });

    it('leaves without asking once the save succeeds', async () => {
        const ask = vi.fn(() => false);
        vi.stubGlobal('confirm', ask);
        await editor.state.updateObject(editor.state.objects()[0].id, {
            label: 'Renamed',
        });

        expect(await editor.canLeave()).toBe(true);
        expect(ask).not.toHaveBeenCalled();
    });

    it('asks before leaving when the save fails, and stays on a cancel', async () => {
        const ask = vi.fn(() => false);
        vi.stubGlobal('confirm', ask);
        vi.spyOn(
            TestBed.inject(StoreService),
            'saveCanvasState',
        ).mockRejectedValue(new Error('Disk full'));
        await editor.state.updateObject(editor.state.objects()[0].id, {
            label: 'Renamed',
        });

        expect(await editor.canLeave()).toBe(false);
        expect(ask).toHaveBeenCalledOnce();

        ask.mockReturnValue(true);
        expect(await editor.canLeave()).toBe(true);
    });
});
