describe('widthBelow', () => {
    let listeners: Record<string, (event: { matches: boolean }) => void>;
    let matches: Record<string, boolean>;

    beforeEach(() => {
        vi.resetModules();
        listeners = {};
        matches = {};
        vi.stubGlobal('matchMedia', (query: string) => ({
            matches: !!matches[query],
            addEventListener: (_: string, fn: (event: any) => void) =>
                (listeners[query] = fn),
        }));
    });

    afterEach(() => vi.unstubAllGlobals());

    it('should follow the window width across the breakpoint', async () => {
        matches['(max-width: 639px)'] = true;
        const { widthBelow } = await import('../app/ui/screen-width');
        const below_sm = widthBelow('sm');
        expect(below_sm()).toBe(true);

        // Opening a foldable phone makes the window wider
        listeners['(max-width: 639px)']({ matches: false });
        expect(below_sm()).toBe(false);
        expect(widthBelow('sm')).toBe(below_sm);
    });
});
