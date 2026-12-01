import { Dialog } from '@angular/cdk/dialog';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { IconComponent } from '@placeos/components';
import { MockComponent, MockProvider } from 'ng-mocks';
import { Subject } from 'rxjs';

import { GlobalSearchComponent } from '../../app/components/global-search.component';
import { SearchPaletteComponent } from '../../app/components/search-palette.component';

describe('GlobalSearchComponent', () => {
    let spectator: Spectator<GlobalSearchComponent>;
    let closed: Subject<void>;
    const createComponent = createComponentFactory({
        component: GlobalSearchComponent,
        providers: [MockProvider(Dialog, { open: vi.fn(), openDialogs: [] })],
        declarations: [MockComponent(IconComponent)],
    });

    beforeEach(() => {
        // The dialog mock is shared by every test in the file
        vi.clearAllMocks();
        spectator = createComponent();
        closed = new Subject<void>();
        vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
            closed,
        } as never);
    });

    // The open state is shared by every search button, so close each palette
    afterEach(() => closed.next());

    it('opens the search palette from the button', () => {
        spectator.click('button[name="global-search"]');
        expect(spectator.inject(Dialog).open).toHaveBeenCalledWith(
            SearchPaletteComponent,
            expect.objectContaining({ panelClass: 'search-palette-dialog' }),
        );
    });

    it('opens the search palette with the keyboard shortcut', () => {
        const apple = /Mac|iPhone|iPad/.test(navigator.userAgent);
        window.dispatchEvent(
            new KeyboardEvent('keydown', {
                key: 'k',
                metaKey: apple,
                ctrlKey: !apple,
            }),
        );
        expect(spectator.inject(Dialog).open).toHaveBeenCalledTimes(1);
    });

    it('shows the button as pressed while the palette shows', () => {
        const button = 'button[name="global-search"]';
        expect(button).toHaveAttribute('aria-expanded', 'false');
        spectator.click(button);
        expect(button).toHaveClass('bg-secondary');
        expect(button).toHaveAttribute('aria-expanded', 'true');
        closed.next();
        spectator.detectChanges();
        expect(button).not.toHaveClass('bg-secondary');
        expect(button).toHaveAttribute('aria-expanded', 'false');
    });
});
