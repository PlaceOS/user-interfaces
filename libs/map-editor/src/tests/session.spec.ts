import { MapAIAnnotation } from '../lib/ai/types';
import { MemoryDraftStore } from '../lib/draft-store';
import { AttributeGeometryProvider } from '../lib/geometry';
import { MapDocument, MapDocumentError } from '../lib/map-document';
import { MapOp } from '../lib/ops';
import { MapEditorSession } from '../lib/session';
import { anchor, OFFICE, readMap } from './fixtures';

function session(
    markup = OFFICE,
    extra: Partial<ConstructorParameters<typeof MapEditorSession>[1]> = {},
) {
    const doc = MapDocument.load(markup, {
        geometry: new AttributeGeometryProvider(),
    });
    return new MapEditorSession(doc, {
        zone_id: 'zone-1',
        source_text: markup,
        draft_delay_ms: 0,
        ...extra,
    });
}

function recolour(doc: MapDocument, id: string, value: string): MapOp {
    return {
        op: 'set_attr',
        target: { a: anchor(doc, id) },
        name: 'fill',
        value,
        why: 'test',
    };
}

const MARK: Omit<MapAIAnnotation, 'n'> = {
    kind: 'ellipse',
    colour: 'red',
    x: 10,
    y: 20,
    width: 30,
    height: 40,
    hits: [],
};

describe('MapEditorSession', () => {
    it('undoes marks and map changes in the order they were made', () => {
        const s = session();
        expect(s.can_undo_latest()).toBe(false);
        s.addAnnotation(MARK);
        expect(s.can_undo()).toBe(false);
        expect(s.can_undo_latest()).toBe(true);
        expect(s.mark_is_latest()).toBe(true);
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        expect(s.mark_is_latest()).toBe(false);
        s.addAnnotation(MARK);
        expect(s.mark_is_latest()).toBe(true);

        expect(s.undoLatest()).toBe(true);
        expect(s.annotations()).toHaveLength(1);
        expect(s.history.length).toBe(1);
        expect(s.undoLatest()).toBe(true);
        expect(s.history.length).toBe(0);
        expect(s.annotations()).toHaveLength(1);
        expect(s.mark_is_latest()).toBe(true);
        expect(s.undoLatest()).toBe(true);
        expect(s.annotations()).toHaveLength(0);
        expect(s.undoLatest()).toBe(false);
    });

    it('undoes a map change made after a mark once the history is at its depth cap', () => {
        const s = session(OFFICE, { history: { depth: 2 } });
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'One');
        s.apply([recolour(s.doc, 'table-01.001', 'blue')], 'Two');
        s.addAnnotation(MARK);
        s.apply([recolour(s.doc, 'table-01.001', 'green')], 'Three');
        expect(s.history.length).toBe(2);
        expect(s.mark_is_latest()).toBe(false);
        expect(s.undoLatest()).toBe(true);
        expect(s.annotations()).toHaveLength(1);
        expect(s.doc.byId('table-01.001')?.getAttribute('fill')).toBe('blue');
    });

    it('undoes a map change made after an undo below a mark', () => {
        const s = session();
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'One');
        s.apply([recolour(s.doc, 'table-01.001', 'blue')], 'Two');
        s.addAnnotation(MARK);
        s.undo();
        expect(s.mark_is_latest()).toBe(true);
        s.apply([recolour(s.doc, 'table-01.001', 'green')], 'Three');
        expect(s.mark_is_latest()).toBe(false);
        expect(s.undoLatest()).toBe(true);
        expect(s.annotations()).toHaveLength(1);
        expect(s.doc.byId('table-01.001')?.getAttribute('fill')).toBe('red');
    });

    it('keeps at most 20 marks', () => {
        const s = session();
        for (let i = 0; i < 25; i++) s.addAnnotation(MARK);
        expect(s.annotations().map((mark) => mark.n)).toEqual(
            Array.from({ length: 20 }, (_, i) => i + 1),
        );
    });

    it('applies ops as one history entry and bumps the version', () => {
        const s = session();
        expect(s.version()).toBe(0);
        expect(s.dirty()).toBe(false);
        const result = s.apply(
            [
                recolour(s.doc, 'table-01.001', 'red'),
                recolour(s.doc, 'table-01.002', 'blue'),
            ],
            'Recolour two tables',
        );
        expect(result.applied.length).toBe(2);
        expect(s.version()).toBe(1);
        expect(s.dirty()).toBe(true);
        expect(s.history.length).toBe(1);
        expect(s.undo_label()).toBe('Recolour two tables');
        expect(s.can_undo()).toBe(true);
        expect(s.can_redo()).toBe(false);
    });

    it('undoes and redoes, tracking dirty against the loaded document', () => {
        const s = session();
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        expect(s.undo()).toBe(true);
        expect(s.version()).toBe(2);
        expect(s.dirty()).toBe(false);
        expect(s.can_redo()).toBe(true);
        expect(s.redo_label()).toBe('Recolour');
        expect(s.doc.byId('table-01.001')?.getAttribute('fill')).toBeNull();
        expect(s.redo()).toBe(true);
        expect(s.dirty()).toBe(true);
        expect(s.doc.byId('table-01.001')?.getAttribute('fill')).toBe('red');
        expect(s.undo()).toBe(true);
        expect(s.undo()).toBe(false);
    });

    it('leaves no history entry when every op is rejected', () => {
        const s = session();
        const result = s.apply(
            [
                {
                    op: 'set_attr',
                    target: { a: 'e99999' },
                    name: 'fill',
                    value: 'red',
                    why: 'test',
                },
            ],
            'Bad',
        );
        expect(result.rejected.length).toBe(1);
        expect(s.history.length).toBe(0);
        expect(s.version()).toBe(0);
        expect(s.can_undo()).toBe(false);
    });

    it('keeps redo when an edit after an undo applies nothing', () => {
        const s = session();
        const fill = (value: string) =>
            s.apply(
                [
                    {
                        op: 'set_attr',
                        target: { id: 'area-1.01-status' },
                        name: 'fill',
                        value,
                        why: 'test',
                    },
                ],
                'Fill',
            );
        fill('#d1fae5');
        s.undo();
        expect(s.can_redo()).toBe(true);
        s.apply(
            [
                {
                    op: 'set_attr',
                    target: { a: 'e99999' },
                    name: 'fill',
                    value: 'red',
                    why: 'test',
                },
            ],
            'Bad',
        );
        expect(s.can_redo()).toBe(true);
        expect(s.historyPosition()).toBe(0);
    });

    it('honours the skip set', () => {
        const s = session();
        const result = s.apply(
            [
                recolour(s.doc, 'table-01.001', 'red'),
                recolour(s.doc, 'table-01.002', 'blue'),
            ],
            'One of two',
            { skip: new Set([1]) },
        );
        expect(result.applied.map((entry) => entry.index)).toEqual([0]);
        expect(s.doc.byId('table-01.002')?.getAttribute('fill')).toBeNull();
    });

    it('selects only anchors that exist and prunes them after a delete', () => {
        const s = session();
        const table = anchor(s.doc, 'table-01.001');
        s.select([table, 'e99999', table]);
        expect(s.selection()).toEqual([table]);
        s.setHover('e99999');
        expect(s.hover()).toBeNull();
        s.setHover(table);
        expect(s.hover()).toBe(table);
        s.toggleSelected(anchor(s.doc, 'table-01.002'));
        expect(s.selection().length).toBe(2);
        s.toggleSelected(table);
        expect(s.selection()).toEqual([anchor(s.doc, 'table-01.002')]);
        s.select([table]);
        s.apply(
            [{ op: 'delete', target: { a: table }, why: 'test' }],
            'Delete',
        );
        expect(s.selection()).toEqual([]);
        expect(s.hover()).toBeNull();
    });

    it('caches the index per version', () => {
        const s = session();
        const first = s.index();
        expect(s.index()).toBe(first);
        expect(first.by_anchor.get(anchor(s.doc, 'table-01.001'))?.fill).toBe(
            '#dde',
        );
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        const second = s.index();
        expect(second).not.toBe(first);
        expect(second.by_anchor.get(anchor(s.doc, 'table-01.001'))?.fill).toBe(
            'red',
        );
        expect(s.index()).toBe(second);
    });

    it('reports changed elements against the loaded baseline', () => {
        const s = session();
        const table = anchor(s.doc, 'table-01.001');
        expect(s.isChanged(table)).toBe(false);
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        expect(s.isChanged(table)).toBe(true);
        expect(s.originalOf(table)?.getAttribute('fill')).toBeNull();
        expect(s.originalOf('e99999')).toBeNull();
        s.undo();
        expect(s.isChanged(table)).toBe(false);
    });

    it('lists the anchors of changed and new elements, by id after a restore', () => {
        const s = session();
        const table = anchor(s.doc, 'table-01.001');
        expect(s.changedAnchors()).toEqual([]);
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        s.apply(
            [
                {
                    op: 'insert_shape',
                    kind: 'rect',
                    new_id: 'area-9.99-status',
                    attrs: [
                        { name: 'x', value: '0' },
                        { name: 'y', value: '0' },
                        { name: 'width', value: '10' },
                        { name: 'height', value: '10' },
                    ],
                    why: '',
                },
            ],
            'Insert',
        );
        const added = anchor(s.doc, 'area-9.99-status');
        expect(s.changedAnchors()).toEqual([table, added]);
        expect(s.changedAnchors().every((a) => s.isChanged(a))).toBe(true);

        s.restore(s.doc.serialise(), 'Restore draft');
        const named = s
            .changedAnchors()
            .filter((a) => s.doc.byAnchor(a)?.hasAttribute('id'));
        expect(named).toEqual([
            anchor(s.doc, 'table-01.001'),
            anchor(s.doc, 'area-9.99-status'),
        ]);
    });

    it('restores other markup as one undoable step with unique anchors', () => {
        const s = session();
        const before = s.doc.serialise();
        const other = readMap('level_1');
        s.restore(other, 'Restore draft');
        expect(s.dirty()).toBe(true);
        expect(s.undo_label()).toBe('Restore draft');
        const anchors = s.doc.elements().map((el) => s.doc.anchorOf(el));
        expect(new Set(anchors).size).toBe(anchors.length);
        expect(anchors.every((a) => !!a)).toBe(true);
        expect(s.doc.serialise()).toBe(MapDocument.load(other).serialise());
        expect(s.undo()).toBe(true);
        expect(s.doc.serialise()).toBe(before);
        expect(s.dirty()).toBe(false);
    });

    it('leaves the document and history alone when restored markup does not load', () => {
        const s = session();
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        s.apply([recolour(s.doc, 'table-01.001', 'blue')], 'Recolour again');
        s.undo();
        const before = s.doc.serialise();
        expect(() => s.restore('<svg', 'Restore draft')).toThrow(
            MapDocumentError,
        );
        expect(s.doc.serialise()).toBe(before);
        expect(s.history.length).toBe(1);
        expect(s.undo_label()).toBe('Recolour');
        expect(s.version()).toBe(3);
        expect(s.redo()).toBe(true);
        expect(s.doc.byId('table-01.001')?.getAttribute('fill')).toBe('blue');
    });

    it('reverts to the loaded document with the anchors intact', () => {
        const s = session();
        const table = anchor(s.doc, 'table-01.001');
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        s.apply(
            [
                {
                    op: 'delete',
                    target: { a: anchor(s.doc, 'plant-1') },
                    why: '',
                },
            ],
            'Delete',
        );
        s.revert();
        expect(s.dirty()).toBe(false);
        expect(s.doc.byId('plant-1')).not.toBeNull();
        expect(anchor(s.doc, 'table-01.001')).toBe(table);
        expect(s.isChanged(table)).toBe(false);
        expect(s.undo_label()).toBe('Discard changes');
        expect(s.undo()).toBe(true);
        expect(s.doc.byId('plant-1')).toBeNull();
    });

    it('rebases the baseline on markSaved', () => {
        const s = session();
        const table = anchor(s.doc, 'table-01.001');
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        s.markSaved();
        expect(s.dirty()).toBe(false);
        expect(s.isChanged(table)).toBe(false);
        expect(s.originalOf(table)?.getAttribute('fill')).toBe('red');
        s.undo();
        expect(s.dirty()).toBe(true);
    });

    it('matches restored elements to the baseline by id', () => {
        const s = session();
        const edited = s.doc.clone();
        (edited.byId('table-01.001') as Element).setAttribute('fill', 'red');
        s.restore(edited.serialise(), 'Restore draft');
        expect(s.isChanged(anchor(s.doc, 'table-01.001'))).toBe(true);
        expect(s.isChanged(anchor(s.doc, 'table-01.002'))).toBe(false);
        expect(
            s.originalOf(anchor(s.doc, 'table-01.001'))?.getAttribute('fill'),
        ).toBeNull();
    });

    it('writes the draft after a change and removes it when clean again', async () => {
        const store = new MemoryDraftStore();
        const s = session(OFFICE, { draft_store: store });
        const key = await s.draftKey();
        expect(key.startsWith('map-editor:draft:zone-1:')).toBe(true);
        s.apply([recolour(s.doc, 'table-01.001', 'red')], 'Recolour');
        await s.flushDraft();
        expect((await store.get(key))?.markup).toBe(s.doc.serialise());
        expect(await s.loadDraft()).toBe(s.doc.serialise());
        s.undo();
        await s.flushDraft();
        expect(await store.get(key)).toBeNull();
        s.redo();
        await s.flushDraft();
        expect(await store.get(key)).not.toBeNull();
        await s.clearDraft();
        expect(await store.get(key)).toBeNull();
    });

    it('keeps writing drafts after a write fails', async () => {
        const store = new MemoryDraftStore();
        const s = session(OFFICE, { draft_store: store });
        const key = await s.draftKey();
        const put = vi
            .spyOn(store, 'put')
            .mockRejectedValueOnce(new Error('quota'));
        s.apply([recolour(s.doc, 'plant-1', 'red')], 'Recolour');
        await expect(s.flushDraft()).resolves.toBeUndefined();
        expect(put).toHaveBeenCalledTimes(1);
        expect(await store.get(key)).toBeNull();
        s.apply([recolour(s.doc, 'plant-1', 'blue')], 'Recolour');
        await s.flushDraft();
        expect((await store.get(key))?.markup).toBe(s.doc.serialise());
    });

    it('writes one draft once changes stop for the delay', async () => {
        vi.useFakeTimers();
        try {
            const store = new MemoryDraftStore();
            const s = session(OFFICE, {
                draft_store: store,
                draft_delay_ms: 1000,
            });
            const key = await s.draftKey();
            const puts = vi.spyOn(store, 'put');
            s.apply([recolour(s.doc, 'plant-1', 'red')], 'Recolour');
            await vi.advanceTimersByTimeAsync(600);
            s.apply([recolour(s.doc, 'plant-1', 'blue')], 'Recolour');
            await vi.advanceTimersByTimeAsync(999);
            expect(puts).not.toHaveBeenCalled();
            await vi.advanceTimersByTimeAsync(1);
            expect(puts).toHaveBeenCalledTimes(1);
            expect((await store.get(key))?.markup).toBe(s.doc.serialise());
        } finally {
            vi.useRealTimers();
        }
    });

    it('drops a pending draft write when the draft is cleared or the session disposed', async () => {
        vi.useFakeTimers();
        try {
            const store = new MemoryDraftStore();
            const saved = session(OFFICE, {
                draft_store: store,
                draft_delay_ms: 1000,
            });
            const key = await saved.draftKey();
            saved.apply([recolour(saved.doc, 'plant-1', 'red')], 'Recolour');
            await saved.clearDraft();
            await vi.advanceTimersByTimeAsync(2000);
            await saved.flushDraft();
            expect(await store.get(key)).toBeNull();

            const closed = session(OFFICE, {
                draft_store: store,
                draft_delay_ms: 1000,
            });
            closed.apply([recolour(closed.doc, 'plant-1', 'red')], 'Recolour');
            closed.dispose();
            await vi.advanceTimersByTimeAsync(2000);
            await closed.flushDraft();
            expect(await store.keys()).toEqual([]);
        } finally {
            vi.useRealTimers();
        }
    });
});

describe('index geometry after mounting', () => {
    it('rebuilds the cached index once the map is in the page', () => {
        const doc = MapDocument.load(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect id="area-1.01-status" x="1" y="1" width="10" height="10"/></svg>`,
            { geometry: new AttributeGeometryProvider() },
        );
        let builds = 0;
        const counting = {
            bboxOf: (element: Element) => {
                builds += 1;
                return new AttributeGeometryProvider().bboxOf(element);
            },
            ctmOf: (element: Element) =>
                new AttributeGeometryProvider().ctmOf(element),
        };
        const session = new MapEditorSession(doc, {
            zone_id: 'zone-1',
            source_text: doc.serialise(),
            geometry: counting,
        });
        expect(session.isRendered()).toBe(false);
        session.index();
        const before = builds;
        session.index();
        expect(builds).toBe(before);
        document.body.appendChild(doc.root);
        expect(session.isRendered()).toBe(true);
        session.index();
        expect(builds).toBeGreaterThan(before);
        const again = builds;
        session.index();
        expect(builds).toBe(again);
        doc.root.remove();
    });
});
