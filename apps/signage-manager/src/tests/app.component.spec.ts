import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router } from '@angular/router';
import { PlaceOS_Service, UploadsService } from '@placeos/common';
import { Subject } from 'rxjs';
import { AppComponent } from '../app/app.component';
import { ImageGenService } from '../app/image-gen/image-gen.service';
import { CommandPaletteService } from '../app/shared/command-palette.service';
import { SignageContextService } from '../app/signage-context.service';

describe('AppComponent', () => {
    const placeos = { init: vi.fn() };
    const uploads = { init: vi.fn() };
    // Like the real service, image generation is off until `load` finishes
    let image_gen_available = false;
    const image_gen = {
        enabled: vi.fn(() => image_gen_available),
        load: vi.fn(),
        loadRecent: vi.fn(),
    };
    const palette = { toggle: vi.fn() };
    const context = {
        signage_groups_failed: signal(false),
        features_ready: signal(true),
        templates_enabled: signal(true),
        reloadSignageGroups: vi.fn(),
    };
    const router = {
        url: '/media',
        navigate: vi.fn(),
        events: new Subject<unknown>(),
        routerState: { snapshot: { root: {} } },
    };

    beforeEach(async () => {
        vi.clearAllMocks();
        context.features_ready.set(true);
        context.templates_enabled.set(true);
        router.url = '/media';
        router.routerState.snapshot.root = {};
        placeos.init.mockResolvedValue(undefined);
        image_gen_available = false;
        image_gen.load.mockImplementation(async () => {
            await Promise.resolve();
            image_gen_available = true;
        });
        image_gen.loadRecent.mockResolvedValue([]);
        await TestBed.configureTestingModule({
            imports: [AppComponent],
            providers: [
                { provide: PlaceOS_Service, useValue: placeos },
                { provide: UploadsService, useValue: uploads },
                { provide: ImageGenService, useValue: image_gen },
                { provide: CommandPaletteService, useValue: palette },
                { provide: SignageContextService, useValue: context },
                { provide: Router, useValue: router },
            ],
        })
            .overrideComponent(AppComponent, { set: { template: '' } })
            .compileComponents();
    });

    // Creating the component runs ngOnInit. Image generation loads through a
    // dynamic import, so wait for its calls before checking them.
    it('loads recent images only when image generation is available', async () => {
        image_gen.load.mockResolvedValueOnce(undefined);
        TestBed.createComponent(AppComponent);

        await vi.waitFor(() => expect(image_gen.load).toHaveBeenCalledOnce());
        await new Promise((resolve) => setTimeout(resolve));

        expect(image_gen.loadRecent).not.toHaveBeenCalled();
    });

    it('waits for PlaceOS init to resolve before starting uploads', async () => {
        const order: string[] = [];
        placeos.init.mockImplementation(async () => {
            order.push('placeos');
        });
        uploads.init.mockImplementation(() => {
            order.push('uploads');
        });
        TestBed.createComponent(AppComponent);

        await vi.waitFor(() => expect(image_gen.loadRecent).toHaveBeenCalled());

        expect(order).toEqual(['placeos', 'uploads']);
    });

    it('opens the command palette on Cmd+K or Ctrl+K only', () => {
        const component =
            TestBed.createComponent(AppComponent).componentInstance;
        const press = (init: KeyboardEventInit) => {
            const event = new KeyboardEvent('keydown', {
                ...init,
                cancelable: true,
            });
            component.onKeydown(event);
            return event;
        };

        expect(press({ key: 'k', metaKey: true }).defaultPrevented).toBe(true);
        press({ key: 'K', ctrlKey: true });
        press({ key: 'k' });
        press({ key: 'k', ctrlKey: true, shiftKey: true });
        press({ key: 'j', metaKey: true });

        expect(palette.toggle).toHaveBeenCalledTimes(2);
    });

    it('leaves the templates section when the group turns templates off', () => {
        // Hold init, so it does not outlive the test
        placeos.init.mockReturnValue(new Promise(() => {}));
        router.url = '/templates/template-1';
        TestBed.createComponent(AppComponent);
        TestBed.tick();
        expect(router.navigate).not.toHaveBeenCalled();

        context.templates_enabled.set(false);
        TestBed.tick();

        expect(router.navigate).toHaveBeenCalledWith(['/media']);
    });

    it('stays on other pages when templates turn off', () => {
        placeos.init.mockReturnValue(new Promise(() => {}));
        TestBed.createComponent(AppComponent);
        context.templates_enabled.set(false);
        TestBed.tick();

        expect(router.navigate).not.toHaveBeenCalled();
    });

    it('hides the nav when a route in the active branch turns it off', () => {
        placeos.init.mockReturnValue(new Promise(() => {}));
        const component =
            TestBed.createComponent(AppComponent).componentInstance;
        const navigate = (root: object) => {
            router.routerState.snapshot.root = root;
            router.events.next(new NavigationEnd(1, '/', '/'));
        };

        navigate({ data: {}, firstChild: { data: {}, firstChild: null } });
        expect(component.show_nav()).toBe(true);

        navigate({
            data: {},
            firstChild: { data: { nav: false }, firstChild: null },
        });
        expect(component.show_nav()).toBe(false);
    });

    it('moves focus to the top-most dialog when a render removes the focused element', async () => {
        placeos.init.mockReturnValue(new Promise(() => {}));
        TestBed.createComponent(AppComponent);
        const dialog = document.createElement('div');
        dialog.className = 'cdk-dialog-container';
        dialog.tabIndex = -1;
        const button = document.createElement('button');
        document.body.append(dialog, button);
        button.focus();

        // For example a loading message that replaces the focused button
        button.remove();
        TestBed.tick();
        await new Promise((resolve) => setTimeout(resolve));

        expect(document.activeElement).toBe(dialog);
        dialog.remove();
    });
});
