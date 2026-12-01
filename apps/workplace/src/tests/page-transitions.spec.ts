import { ActivatedRouteSnapshot, ViewTransitionInfo } from '@angular/router';

import { onPageTransitionCreated } from '../app/page-transitions';

/** Route chain with one URL segment for each path part */
function snapshot(...paths: string[]) {
    let route: ActivatedRouteSnapshot | null = null;
    for (const path of paths.reverse()) {
        route = {
            url: [{ path }],
            firstChild: route,
        } as unknown as ActivatedRouteSnapshot;
    }
    return route as ActivatedRouteSnapshot;
}

describe('page transitions', () => {
    const startTransition = (from: string[], to: string[]) => {
        const skipTransition = vi.fn();
        onPageTransitionCreated({
            transition: { skipTransition },
            from: snapshot(...from),
            to: snapshot(...to),
        } as unknown as ViewTransitionInfo);
        return skipTransition;
    };

    it('skips the transition when only the query params change', () => {
        expect(
            startTransition(['book', 'desks'], ['book', 'desks']),
        ).toBeCalled();
        expect(
            startTransition(['book', 'desks'], ['book', 'rooms']),
        ).not.toBeCalled();
    });
});
