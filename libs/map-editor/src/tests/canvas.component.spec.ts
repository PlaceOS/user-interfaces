import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MapEditorCanvasComponent } from '../lib/canvas/map-canvas.component';
import { MapEditorComponent } from '../lib/canvas/map-editor.component';
import { RecordingNotifier } from '../lib/canvas/ports';
import { AttributeGeometryProvider } from '../lib/geometry';
import { MapDocument } from '../lib/map-document';
import { ProtectedIdSet } from '../lib/protected-ids';
import { MapEditorSession } from '../lib/session';
import { anchor, OFFICE } from './fixtures';

/** Records like RecordingNotifier, with an answer a test can change. */
class AnsweringNotifier extends RecordingNotifier {
    public answer = true;

    public override async confirm(
        title: string,
        message: string,
    ): Promise<boolean> {
        await super.confirm(title, message);
        return this.answer;
    }
}

@Component({
    imports: [MapEditorComponent],
    template: `
        <map-editor
            [session]="session"
            [notifier]="notifier"
            [show_save]="true"
            (save)="saves = saves + 1"
        >
            <div panel class="projected">Panel</div>
        </map-editor>
    `,
})
class HostComponent {
    public saves = 0;
    public readonly notifier = new AnsweringNotifier();
    public readonly session = new MapEditorSession(
        MapDocument.load(OFFICE, { geometry: new AttributeGeometryProvider() }),
        {
            zone_id: 'zone-1',
            source_text: OFFICE,
            protected: new ProtectedIdSet([
                { id: 'table-01.001', kind: 'desk', label: 'Desk 1' },
            ]),
        },
    );
}

async function settle(fixture: ComponentFixture<HostComponent>) {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
}

function key(target: Element, init: KeyboardEventInit): KeyboardEvent {
    const event = new KeyboardEvent('keydown', {
        bubbles: true,
        cancelable: true,
        ...init,
    });
    target.dispatchEvent(event);
    return event;
}

describe('MapEditorComponent', () => {
    let fixture: ComponentFixture<HostComponent>;
    let host: HostComponent;
    let viewport: HTMLElement;

    beforeEach(async () => {
        fixture = TestBed.createComponent(HostComponent);
        host = fixture.componentInstance;
        await settle(fixture);
        viewport = fixture.nativeElement.querySelector('.viewport');
    });

    it('hides marks without removing them or changing the SVG', async () => {
        const original = host.session.doc.serialise();
        host.session.addAnnotation({
            kind: 'ellipse',
            colour: 'red',
            x: 10,
            y: 20,
            width: 30,
            height: 40,
            hits: [],
        });
        await settle(fixture);
        const toggle = Array.from(
            (fixture.nativeElement as HTMLElement).querySelectorAll('button'),
        ).find((button) =>
            button.textContent?.includes('Show marks'),
        ) as HTMLButtonElement;
        expect(viewport.shadowRoot?.querySelector('ellipse')).not.toBeNull();
        toggle.click();
        await settle(fixture);
        expect(toggle.getAttribute('aria-pressed')).toBe('false');
        expect(viewport.shadowRoot?.querySelector('ellipse')).toBeNull();
        expect(host.session.annotations()).toHaveLength(1);
        expect(host.session.doc.serialise()).toBe(original);
        expect(host.session.dirty()).toBe(false);
        toggle.click();
        await settle(fixture);
        expect(viewport.shadowRoot?.querySelector('ellipse')).not.toBeNull();
    });

    it.each(['ellipse', 'box'] as const)(
        'draws a red %s in map coordinates through zoom and pan without editing the map',
        async (kind) => {
            const canvas = fixture.debugElement.query(
                By.directive(MapEditorCanvasComponent),
            ).componentInstance as MapEditorCanvasComponent;
            const editor = fixture.debugElement.query(
                By.directive(MapEditorComponent),
            ).componentInstance as MapEditorComponent;
            const original = host.session.doc.serialise();
            canvas.view.set({ scale: 2, tx: 30, ty: 40 });
            editor.annotation_tool.set(kind);
            await settle(fixture);
            const event = (x: number, y: number) =>
                ({
                    button: 0,
                    pointerId: 1,
                    clientX: x,
                    clientY: y,
                    preventDefault() {},
                }) as PointerEvent;
            canvas.onPointerDown(event(330, 540));
            canvas.onPointerMove(event(210, 380));
            canvas.onPointerUp(event(210, 380));
            await settle(fixture);
            expect(host.session.annotations()).toMatchObject([
                {
                    n: 1,
                    kind,
                    colour: 'red',
                    x: 90,
                    y: 170,
                    width: 60,
                    height: 80,
                },
            ]);
            expect(host.session.annotations()[0].hits).toContain(
                anchor(host.session.doc, 'table-01.001'),
            );
            expect(
                viewport.shadowRoot
                    ?.querySelector(
                        `[data-annotation] ${kind === 'box' ? 'rect' : 'ellipse'}`,
                    )
                    ?.getAttribute(kind === 'box' ? 'x' : 'cx'),
            ).toBe(kind === 'box' ? '90' : '120');
            expect(host.session.doc.serialise()).toBe(original);
            expect(host.session.dirty()).toBe(false);
            expect(host.session.can_undo()).toBe(false);
            host.session.undoAnnotation();
            await settle(fixture);
            expect(host.session.annotations()).toHaveLength(0);
        },
    );

    it('draws an arrow in the chosen colour and cancels a freehand gesture', async () => {
        const canvas = fixture.debugElement.query(
            By.directive(MapEditorCanvasComponent),
        ).componentInstance as MapEditorCanvasComponent;
        const editor = fixture.debugElement.query(
            By.directive(MapEditorComponent),
        ).componentInstance as MapEditorComponent;
        canvas.view.set({ scale: 1, tx: 0, ty: 0 });
        editor.annotation_tool.set('arrow');
        editor.annotation_colour.set('blue');
        await settle(fixture);
        const event = (x: number, y: number) =>
            ({
                button: 0,
                pointerId: 1,
                clientX: x,
                clientY: y,
                preventDefault() {},
            }) as PointerEvent;
        canvas.onPointerDown(event(50, 100));
        canvas.onPointerUp(event(115, 210));
        expect(host.session.annotations()).toMatchObject([
            { kind: 'arrow', colour: 'blue', x2: 115, y2: 210 },
        ]);
        editor.annotation_tool.set('path');
        await settle(fixture);
        canvas.onPointerDown(event(100, 200));
        canvas.onPointerMove(event(150, 250));
        canvas.onPointerCancel(event(150, 250));
        expect(host.session.annotations()).toHaveLength(1);
        host.session.clearAnnotations();
        expect(host.session.annotations()).toHaveLength(0);
        key(viewport, { key: 'Escape' });
        await settle(fixture);
        expect(editor.annotation_tool()).toBe('select');
    });

    it('ignores a mark under five screen pixels, judged at the current zoom', async () => {
        const canvas = fixture.debugElement.query(
            By.directive(MapEditorCanvasComponent),
        ).componentInstance as MapEditorCanvasComponent;
        const editor = fixture.debugElement.query(
            By.directive(MapEditorComponent),
        ).componentInstance as MapEditorComponent;
        const event = (x: number, y: number) =>
            ({
                button: 0,
                pointerId: 1,
                clientX: x,
                clientY: y,
                preventDefault() {},
            }) as PointerEvent;
        const draw = (from: [number, number], to: [number, number]) => {
            canvas.onPointerDown(event(...from));
            canvas.onPointerMove(event(...to));
            canvas.onPointerUp(event(...to));
        };
        canvas.view.set({ scale: 1, tx: 0, ty: 0 });
        editor.annotation_tool.set('box');
        await settle(fixture);
        draw([100, 100], [140, 104]);
        editor.annotation_tool.set('arrow');
        await settle(fixture);
        draw([100, 100], [103, 103]);
        editor.annotation_tool.set('path');
        await settle(fixture);
        draw([100, 100], [102, 102]);
        expect(host.session.annotations()).toEqual([]);

        // 6 screen pixels, 3 map units.
        canvas.view.set({ scale: 2, tx: 0, ty: 0 });
        editor.annotation_tool.set('arrow');
        await settle(fixture);
        draw([100, 100], [106, 100]);
        expect(host.session.annotations()).toMatchObject([{ kind: 'arrow' }]);
    });

    it('picks a mark colour from the menu and closes the menu outside it or on Escape', async () => {
        const editor = fixture.debugElement.query(
            By.directive(MapEditorComponent),
        ).componentInstance as MapEditorComponent;
        const root = fixture.nativeElement as HTMLElement;
        const toggle = root.querySelector(
            '.colour button[aria-haspopup="menu"]',
        ) as HTMLButtonElement;
        const menu = () => root.querySelector('[role="menu"]');
        const open = async () => {
            toggle.click();
            await settle(fixture);
            expect(toggle.getAttribute('aria-expanded')).toBe('true');
        };

        await open();
        const blue = Array.from(
            root.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]'),
        ).find((item) => item.textContent?.trim() === 'Blue');
        expect(blue?.getAttribute('aria-checked')).toBe('false');
        blue?.click();
        await settle(fixture);
        expect(editor.annotation_colour()).toBe('blue');
        expect(menu()).toBeNull();

        await open();
        menu()?.dispatchEvent(new Event('pointerdown', { bubbles: true }));
        await settle(fixture);
        expect(menu()).not.toBeNull();
        document.body.dispatchEvent(
            new Event('pointerdown', { bubbles: true }),
        );
        await settle(fixture);
        expect(menu()).toBeNull();

        await open();
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        await settle(fixture);
        expect(menu()).toBeNull();
        expect(editor.annotation_colour()).toBe('blue');
    });

    it('mounts the document root inside a shadow root with the overlay last', () => {
        const shadow = viewport.shadowRoot as ShadowRoot;
        expect(shadow).toBeTruthy();
        const svgs = shadow.querySelectorAll('.map-wrapper > svg');
        expect(svgs.length).toBe(2);
        expect(svgs[0]).toBe(host.session.doc.root);
        expect(svgs[1].classList.contains('map-editor-overlay')).toBe(true);
        expect(
            (shadow.querySelector('style') as HTMLStyleElement).textContent,
        ).toContain('width: 1000px; height: 500px');
        expect(
            fixture.nativeElement.querySelector('.panel .projected'),
        ).toBeTruthy();
    });

    it('outlines the selection and the hover on the overlay', async () => {
        const shadow = viewport.shadowRoot as ShadowRoot;
        const desk = anchor(host.session.doc, 'table-01.001');
        host.session.select([desk]);
        host.session.setHover(anchor(host.session.doc, 'plant-1'));
        await settle(fixture);
        const selected = shadow.querySelectorAll(
            'rect[data-outline="selected"]',
        );
        expect(selected.length).toBe(1);
        expect(selected[0].getAttribute('x')).toBe('100');
        expect(selected[0].getAttribute('y')).toBe('200');
        expect(
            shadow.querySelectorAll('rect[data-outline="hover"]').length,
        ).toBe(1);
        host.session.setHover(desk);
        await settle(fixture);
        expect(
            shadow.querySelectorAll('rect[data-outline="hover"]').length,
        ).toBe(0);
    });

    it('pins a ticked removal where the element stood and does not outline an unticked one', async () => {
        const shadow = viewport.shadowRoot as ShadowRoot;
        const doc = host.session.doc;
        const removed = anchor(doc, 'plant-1');
        const kept = anchor(doc, 'plant-2');
        host.session.apply(
            [{ op: 'delete', why: '-', target: { a: removed, id: 'plant-1' } }],
            'AI: remove a plant',
        );
        host.session.setPreview({
            title: '',
            note: '',
            counts: [],
            markers: [
                {
                    n: 1,
                    anchors: [removed],
                    category: 'removed',
                    applied: true,
                    box_before: [890, 390, 20, 20],
                },
                {
                    n: 2,
                    anchors: [kept],
                    category: 'removed',
                    applied: false,
                    box_before: [920, 390, 20, 20],
                },
            ],
        });
        await settle(fixture);
        const ticked = shadow.querySelector('g[data-preview="1"]');
        expect(ticked?.querySelector('rect')?.getAttribute('x')).toBe('890');
        expect(ticked?.querySelector('circle')?.getAttribute('cx')).toBe('890');
        const unticked = shadow.querySelector('g[data-preview="2"]');
        expect(unticked?.querySelector('circle')).toBeTruthy();
        expect(unticked?.querySelector('rect')).toBeNull();
    });

    it('spreads pins that share a corner and points each back to it', async () => {
        const shadow = viewport.shadowRoot as ShadowRoot;
        const plant = anchor(host.session.doc, 'plant-1');
        host.session.setPreview({
            title: '',
            note: '',
            counts: [],
            markers: [1, 2, 3].map((n) => ({
                n,
                anchors: [plant],
                category: 'changed' as const,
                applied: true,
            })),
        });
        await settle(fixture);
        const pin = (n: number) =>
            shadow.querySelector(`g[data-preview="${n}"] > circle`);
        const xs = [1, 2, 3].map((n) => Number(pin(n)?.getAttribute('cx')));
        expect(new Set(xs).size).toBe(3);
        expect(shadow.querySelector('g[data-leader="1"]')).toBeNull();
        const layers = [
            ...shadow.querySelectorAll('svg.map-editor-overlay > g'),
        ];
        expect(
            layers.indexOf(
                shadow.querySelector('g[data-preview-leaders]') as Element,
            ),
        ).toBeLessThan(
            layers.indexOf(
                shadow.querySelector('g[data-preview="1"]') as Element,
            ),
        );
        for (const n of [2, 3]) {
            const leader = shadow.querySelector(`g[data-leader="${n}"] line`);
            expect(leader?.getAttribute('x1')).toBe(
                shadow
                    .querySelector(`g[data-preview="${n}"] rect`)
                    ?.getAttribute('x'),
            );
            expect(leader?.getAttribute('x2')).toBe(String(xs[n - 1]));
        }
        expect(host.session.doc.serialise()).not.toContain('data-preview');
    });

    it('clears the selection on Escape and keeps the key from the host', async () => {
        host.session.select([anchor(host.session.doc, 'plant-1')]);
        const event = key(viewport, { key: 'Escape' });
        expect(event.defaultPrevented).toBe(true);
        expect(host.session.selection()).toEqual([]);
        const unhandled = key(viewport, { key: 'q' });
        expect(unhandled.defaultPrevented).toBe(false);
    });

    it('deletes the selection on Delete, asking first for a bound id', async () => {
        const doc = host.session.doc;
        host.session.select([anchor(doc, 'plant-1')]);
        key(viewport, { key: 'Delete' });
        await settle(fixture);
        expect(doc.byId('plant-1')).toBeNull();
        expect(host.notifier.confirms.length).toBe(0);

        host.session.select([anchor(doc, 'table-01.001')]);
        key(viewport, { key: 'Backspace' });
        await settle(fixture);
        expect(host.notifier.confirms.length).toBe(1);
        expect(host.notifier.confirms[0].message).toContain('Desk 1');
        expect(doc.byId('table-01.001')).toBeNull();
    });

    it('keeps a bound element when the delete is declined', async () => {
        host.notifier.answer = false;
        const doc = host.session.doc;
        host.session.select([anchor(doc, 'table-01.001')]);
        key(viewport, { key: 'Delete' });
        await settle(fixture);
        expect(host.notifier.confirms.length).toBe(1);
        expect(doc.byId('table-01.001')).not.toBeNull();
        expect(host.session.history.length).toBe(0);
    });

    it('asks before renaming a bound id and puts the field back on a decline or a rejection', async () => {
        host.notifier.answer = false;
        const doc = host.session.doc;
        host.session.select([anchor(doc, 'table-01.001')]);
        await settle(fixture);
        const strip: HTMLElement = fixture.nativeElement.querySelector(
            'map-editor-properties',
        );
        const id_input = () =>
            strip.querySelector('label.field input.text') as HTMLInputElement;
        id_input().value = 'table-01.009';
        id_input().dispatchEvent(new Event('change', { bubbles: true }));
        await settle(fixture);
        expect(host.notifier.confirms[0].message).toContain('table-01.001');
        expect(doc.byId('table-01.001')).not.toBeNull();
        expect(id_input().value).toBe('table-01.001');

        host.session.select([anchor(doc, 'plant-1')]);
        await settle(fixture);
        id_input().value = '9plant';
        id_input().dispatchEvent(new Event('change', { bubbles: true }));
        await settle(fixture);
        expect(host.notifier.confirms.length).toBe(1);
        expect(doc.byId('plant-1')).not.toBeNull();
        expect(id_input().value).toBe('plant-1');
        expect(host.notifier.notices).toEqual([
            { kind: 'error', message: expect.stringContaining('9plant') },
        ]);
        expect(host.session.history.length).toBe(0);
    });

    it('undoes and redoes from the keyboard and keeps the swapped root mounted', async () => {
        const doc = host.session.doc;
        const shadow = viewport.shadowRoot as ShadowRoot;
        host.session.select([anchor(doc, 'plant-1')]);
        key(viewport, { key: 'Delete' });
        await settle(fixture);
        expect(doc.byId('plant-1')).toBeNull();
        key(viewport, { key: 'z', metaKey: true });
        await settle(fixture);
        expect(doc.byId('plant-1')).not.toBeNull();
        expect(shadow.querySelector('.map-wrapper > svg')).toBe(doc.root);
        key(viewport, { key: 'z', metaKey: true, shiftKey: true });
        await settle(fixture);
        expect(doc.byId('plant-1')).toBeNull();
        expect(shadow.querySelector('.map-wrapper > svg')).toBe(doc.root);
        key(viewport, { key: 'z', ctrlKey: true });
        expect(doc.byId('plant-1')).not.toBeNull();
        key(viewport, { key: 'y', ctrlKey: true });
        expect(doc.byId('plant-1')).toBeNull();
        expect(host.session.can_redo()).toBe(false);
    });

    it('drags the element under the pointer as one move and pans or clears on empty space', async () => {
        const canvas = fixture.debugElement.query(
            By.directive(MapEditorCanvasComponent),
        ).componentInstance as MapEditorCanvasComponent;
        const doc = host.session.doc;
        const shadow = viewport.shadowRoot as ShadowRoot;
        const plant = doc.byId('plant-1') as Element;
        let hits: Element[] = [plant];
        shadow.elementsFromPoint = () => hits;
        canvas.view.set({ scale: 2, tx: 0, ty: 0 });
        const event = (x: number, y: number) =>
            ({
                button: 0,
                pointerId: 1,
                clientX: x,
                clientY: y,
                preventDefault() {},
            }) as PointerEvent;

        canvas.onPointerDown(event(100, 100));
        canvas.onPointerUp(event(102, 101));
        expect(host.session.selection()).toEqual([anchor(doc, 'plant-1')]);
        expect(host.session.history.length).toBe(0);

        canvas.onPointerDown(event(100, 100));
        canvas.onPointerMove(event(120, 100));
        canvas.onPointerUp(event(120, 100));
        expect(plant.getAttribute('transform')).toBe('translate(10 0)');
        expect(host.session.history.length).toBe(1);

        hits = [];
        canvas.onPointerDown(event(50, 50));
        canvas.onPointerMove(event(80, 90));
        canvas.onPointerUp(event(80, 90));
        expect(canvas.view()).toEqual({ scale: 2, tx: 30, ty: 40 });
        expect(host.session.selection()).toEqual([anchor(doc, 'plant-1')]);

        canvas.onPointerDown(event(50, 50));
        canvas.onPointerUp(event(50, 50));
        expect(host.session.selection()).toEqual([]);
        expect(host.session.history.length).toBe(1);
    });

    it('adds and removes elements with Shift and drags the whole selection as one move', () => {
        const canvas = fixture.debugElement.query(
            By.directive(MapEditorCanvasComponent),
        ).componentInstance as MapEditorCanvasComponent;
        const doc = host.session.doc;
        const shadow = viewport.shadowRoot as ShadowRoot;
        const first = doc.byId('plant-1') as Element;
        const second = doc.byId('plant-2') as Element;
        let hits: Element[] = [first];
        shadow.elementsFromPoint = () => hits;
        canvas.view.set({ scale: 1, tx: 0, ty: 0 });
        const event = (x: number, shiftKey = false) =>
            ({
                button: 0,
                pointerId: 1,
                clientX: x,
                clientY: 0,
                shiftKey,
                preventDefault() {},
            }) as PointerEvent;
        const click = (shiftKey = false) => {
            canvas.onPointerDown(event(0, shiftKey));
            canvas.onPointerUp(event(0, shiftKey));
        };

        click();
        hits = [second];
        click(true);
        expect(host.session.selection()).toEqual([
            anchor(doc, 'plant-1'),
            anchor(doc, 'plant-2'),
        ]);

        hits = [first];
        canvas.onPointerDown(event(0));
        canvas.onPointerMove(event(5));
        canvas.onPointerMove(event(10));
        canvas.onPointerUp(event(10));
        expect(first.getAttribute('transform')).toBe('translate(10 0)');
        expect(second.getAttribute('transform')).toBe('translate(10 0)');
        expect(host.session.history.length).toBe(1);
        host.session.undo();
        expect(doc.byId('plant-1')?.getAttribute('transform')).toBeNull();
        expect(doc.byId('plant-2')?.getAttribute('transform')).toBeNull();
        host.session.redo();

        hits = [doc.byId('plant-1') as Element];
        click(true);
        expect(host.session.selection()).toEqual([anchor(doc, 'plant-2')]);
    });

    it('zooms in and out with the wheel and the keyboard', () => {
        const canvas = fixture.debugElement.query(
            By.directive(MapEditorCanvasComponent),
        ).componentInstance as MapEditorCanvasComponent;
        const start = { scale: 1, tx: 0, ty: 0 };
        canvas.view.set(start);
        const wheel = new WheelEvent('wheel', {
            deltaY: -100,
            clientX: 0,
            clientY: 0,
            cancelable: true,
        });
        canvas.onWheel(wheel);
        expect(wheel.defaultPrevented).toBe(true);
        expect(canvas.view().scale).toBeGreaterThan(1);
        canvas.onWheel(new WheelEvent('wheel', { deltaY: 100 }));
        expect(canvas.view().scale).toBeCloseTo(1);
        key(viewport, { key: '+' });
        expect(canvas.view().scale).toBeGreaterThan(1);
        key(viewport, { key: '-' });
        expect(canvas.view().scale).toBeCloseTo(1);
    });

    it('nudges the selection with the arrow keys', async () => {
        const doc = host.session.doc;
        host.session.select([anchor(doc, 'plant-1')]);
        key(viewport, { key: 'ArrowRight', shiftKey: true });
        key(viewport, { key: 'ArrowDown' });
        expect(doc.byId('plant-1')?.getAttribute('transform')).toBe(
            'translate(0 1) translate(10 0)',
        );
        expect(host.session.history.length).toBe(2);
    });

    it('shows the properties of one element and applies edits through ops', async () => {
        const doc = host.session.doc;
        host.session.select([anchor(doc, 'table-01.002')]);
        await settle(fixture);
        const strip: HTMLElement = fixture.nativeElement.querySelector(
            'map-editor-properties',
        );
        expect(strip.querySelector('code')?.textContent).toBe('rect');
        const fill_text =
            strip.querySelectorAll<HTMLInputElement>('input.text.short')[0];
        expect(fill_text.value).toBe('');
        expect(fill_text.placeholder).toBe('#dde');
        expect(strip.textContent).toContain('Set by a stylesheet rule');
        fill_text.value = 'red';
        fill_text.dispatchEvent(new Event('change', { bubbles: true }));
        await settle(fixture);
        expect(doc.byId('table-01.002')?.getAttribute('fill')).toBe('red');
        expect(strip.textContent).toContain('Changed');
        (strip.querySelector('button.link') as HTMLButtonElement).click();
        await settle(fixture);
        expect(doc.byId('table-01.002')?.getAttribute('fill')).toBeNull();
        expect(strip.textContent).not.toContain('Changed');
    });

    it('recolours a multiple selection in one step', async () => {
        const doc = host.session.doc;
        host.session.select([anchor(doc, 'plant-1'), anchor(doc, 'plant-2')]);
        await settle(fixture);
        const strip: HTMLElement = fixture.nativeElement.querySelector(
            'map-editor-properties',
        );
        const fill_text =
            strip.querySelectorAll<HTMLInputElement>('input.text.short')[0];
        fill_text.value = '#123456';
        fill_text.dispatchEvent(new Event('change', { bubbles: true }));
        await settle(fixture);
        expect(doc.byId('plant-1')?.getAttribute('fill')).toBe('#123456');
        expect(doc.byId('plant-2')?.getAttribute('fill')).toBe('#123456');
        expect(host.session.history.length).toBe(1);
        expect(host.session.undo_label()).toMatch(/\(2\)$/);
    });

    it('applies edited text on change and keeps Shift+Enter for a new line', async () => {
        const doc = host.session.doc;
        host.session.select([anchor(doc, 'label-1')]);
        await settle(fixture);
        const textarea = fixture.nativeElement.querySelector(
            'map-editor-properties textarea',
        ) as HTMLTextAreaElement;
        expect(
            key(textarea, { key: 'Enter', shiftKey: true }).defaultPrevented,
        ).toBe(false);
        expect(key(textarea, { key: 'Enter' }).defaultPrevented).toBe(true);
        textarea.value = 'Room A';
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
        await settle(fixture);
        expect(doc.byId('label-1')?.textContent).toBe('Room A');
        expect(host.session.history.length).toBe(1);
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
        expect(host.session.history.length).toBe(1);
    });

    it('reflects dirty state in the toolbar and emits save', async () => {
        const toolbar: HTMLElement =
            fixture.nativeElement.querySelector('.toolbar');
        const save = toolbar.querySelector(
            'button.action.primary',
        ) as HTMLButtonElement;
        expect(save.disabled).toBe(true);
        expect(toolbar.textContent).toContain('No changes');
        host.session.select([anchor(host.session.doc, 'plant-2')]);
        key(viewport, { key: 'Delete' });
        await settle(fixture);
        expect(toolbar.textContent).toContain('Unsaved changes');
        expect(save.disabled).toBe(false);
        save.click();
        expect(host.saves).toBe(1);
    });
});
