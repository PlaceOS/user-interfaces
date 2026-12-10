import { Signal, signal, WritableSignal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { clearToasts, toasts } from '@placeos/common';
import { mockComponent, mockDirective } from '@placeos/common/tests';
import { MockPipe, MockProvider, ngMocks } from 'ng-mocks';

import {
    BindingDirective,
    IconComponent,
    TranslatePipe,
} from '@placeos/components';
import {
    ControlStateService,
    RoomInput,
    TabDetails,
} from '../../app/control-state.service';
import { MobileLayoutService } from '../../app/mobile-layout';
import { DeviceOutputListComponent } from '../../app/tabbed-view/output-list.component';
import { TabOutletComponent } from '../../app/tabbed-view/tab-outlet.component';
import { TVControlsComponent } from '../../app/tabbed-view/tv-controls.component';
import { CameraControlsComponent } from '../../app/ui/camera-controls.component';
import { MarkdownPipe } from '../../app/ui/markdown.pipe';
import { VoiceAssistantComponent } from '../../app/ui/voice-assistant.component';
import { VideoCallDialViewComponent } from '../../app/video-call/video-call-dial-view.component';
import { VideoCallPageComponent } from '../../app/video-call/video-call-page.component';
import { VideoCallStateService } from '../../app/video-call/video-call-state.service';

/** The mock service holds writable signals behind its read-only types */
const writable = <T>(value: Signal<T>) => value as WritableSignal<T>;

describe('TabOutletComponent', () => {
    let spectator: SpectatorRouting<TabOutletComponent>;
    const mobile = signal(false);
    const createComponent = createRoutingFactory({
        component: TabOutletComponent,
        params: { system: 'sys1', tab: 'tab1' },
        declarations: [
            mockComponent(DeviceOutputListComponent),
            mockComponent(TVControlsComponent),
            mockComponent(VideoCallDialViewComponent),
            mockComponent(CameraControlsComponent),
            mockComponent(VideoCallPageComponent),
            mockComponent(VoiceAssistantComponent),
            mockComponent(IconComponent),
            mockDirective(BindingDirective),
            MockPipe(TranslatePipe, (v) => v),
            MockPipe(MarkdownPipe, (v) => v),
        ],
        providers: [
            MockProvider(ControlStateService, {
                system_id: signal('sys1'),
                hide_present_all: signal(false),
                output_list: signal([]),
                system: signal({}),
                tabs: signal([]),
                available_inputs: signal([]),
                help_items: signal([]),
                preview_outputs: signal(false),
                selectDisplay: vi.fn(),
                setOutputSource: vi.fn(),
                setSelectedInput: vi.fn(),
                routeToAll: vi.fn(),
                unrouteAll: vi.fn(),
                unroute: vi.fn(),
                viewHelp: vi.fn(),
            }),
            MockProvider(VideoCallStateService, {
                call: signal(null),
                speaker_track: signal(null),
            }),
            { provide: MobileLayoutService, useValue: { mobile } },
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        mobile.set(false);
        spectator = createComponent();
    });

    it('should sync the active tab from the route', () => {
        expect(spectator.component.active_tab()).toBe('tab1');
    });

    it('should render a link per tab', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([
            { id: 'tab1', name: 'Tab 1', icon: 'tv' },
            { id: 'tab2', name: 'Tab 2', icon: 'tv' },
        ]);
        spectator.detectChanges();
        expect(spectator.queryAll('a[ripple]')).toHaveLength(2);
        expect(spectator.query('a[ripple]')).toContainText('Tab 1');
    });

    it('should list the inputs available for the active tab', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([{ id: 'tab1', name: 'Tab 1', icon: 'tv' }]);
        service.available_inputs.set([
            { id: 'i1', name: 'In 1' },
            { id: 'i2', name: 'In 2' },
        ]);
        spectator.detectChanges();
        expect(spectator.component.inputs()).toHaveLength(2);
        expect(spectator.queryAll('button[btn]')).toHaveLength(2);
    });

    it('should filter inputs by the tab input type', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([
            { id: 'tab1', name: 'Tab 1', icon: 'tv', type: 'HDMI' },
        ]);
        service.available_inputs.set([
            { id: 'i1', name: 'In 1', type: 'HDMI' },
            { id: 'i2', name: 'In 2', type: 'VGA' },
        ]);
        spectator.detectChanges();
        expect(spectator.component.inputs()).toEqual([
            { id: 'i1', name: 'In 1', type: 'HDMI' },
        ]);
    });

    it('should only list the inputs that the tab names', () => {
        const state = spectator.inject(ControlStateService);
        writable(state.tabs).set([
            { id: 'tab1', inputs: ['i2'] } as TabDetails,
        ]);
        writable(state.available_inputs).set([
            { id: 'i1', type: 'HDMI' } as RoomInput,
            { id: 'i2', type: 'VGA' } as RoomInput,
        ]);
        expect(spectator.component.inputs().map((_) => _.id)).toEqual(['i2']);
    });

    it('should select the first input of a tab the user opens', () => {
        vi.useFakeTimers();
        const state = spectator.inject(ControlStateService);
        writable(state.tabs).set([
            { id: 'tab1', name: 'Tab 1', inputs: ['i1', 'i2'] } as TabDetails,
        ]);
        writable(state.available_inputs).set([
            { id: 'i1' } as RoomInput,
            { id: 'i2' } as RoomInput,
        ]);
        writable(state.system).set({
            selected_input: 'other',
        });
        spectator.detectChanges();
        vi.advanceTimersByTime(300);
        // The driver changed the inputs, not the user, so keep its selection
        expect(state.setSelectedInput).not.toHaveBeenCalled();
        spectator.click('a[ripple]');
        spectator.detectChanges();
        vi.advanceTimersByTime(300);
        expect(state.setSelectedInput).toHaveBeenCalledWith('i1');
        vi.useRealTimers();
    });

    it('should show the tv controls for a tv-channels tab', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([
            {
                id: 'tab1',
                name: 'Tab 1',
                icon: 'tv',
                controls: 'tv-channels',
                mod: 'IPTV',
            },
        ]);
        spectator.detectChanges();
        expect('tv-controls').toExist();
    });

    it('should render help content for a tab with help', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([
            { id: 'tab1', name: 'Tab 1', icon: 'tv', help: 'h1' },
        ]);
        service.help_items.set([{ id: 'h1', content: 'Some help' }]);
        spectator.detectChanges();
        expect('[content]').toExist();
    });

    it('should show the empty controls message when no help and default controls', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([{ id: 'tab1', name: 'Tab 1', icon: 'tv' }]);
        service.help_items.set([]);
        spectator.detectChanges();
        expect(spectator.query('[content]')).not.toExist();
        expect('.opacity-60 p').toExist();
    });

    it('should route the selected input to all outputs on present-to-all', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([{ id: 'tab1', name: 'Tab 1', icon: 'tv' }]);
        service.available_inputs.set([
            { id: 'i1', name: 'Input 1' },
            { id: 'i2', name: 'Input 2' },
        ]);
        service.system.set({ selected_input: 'i2' });
        service.output_list.set([{ id: 'o1' }, { id: 'o2' }]);
        spectator.detectChanges();
        spectator.component.presentToAll();
        expect(service.routeToAll).toHaveBeenCalledWith('i2');
    });

    it('should present the only input of the tab when the selected input is on another tab', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([
            { id: 'tab1', name: 'Tab 1', icon: 'tv', inputs: ['i1'] },
        ]);
        service.available_inputs.set([
            { id: 'i1', name: 'Input 1' },
            { id: 'i2', name: 'Input 2' },
        ]);
        service.system.set({ selected_input: 'i2' });
        service.output_list.set([{ id: 'o1' }, { id: 'o2' }]);
        spectator.detectChanges();
        spectator.click('button[present-all]');
        expect(service.routeToAll).toHaveBeenCalledWith('i1');
    });

    it('should show an error on present-to-all when the tab has no active input', () => {
        clearToasts();
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([{ id: 'tab1', name: 'Tab 1', icon: 'tv' }]);
        service.available_inputs.set([
            { id: 'i1', name: 'Input 1' },
            { id: 'i2', name: 'Input 2' },
        ]);
        // Selected input is on another tab
        service.system.set({ selected_input: 'other' });
        spectator.detectChanges();
        spectator.component.presentToAll();
        expect(service.routeToAll).not.toHaveBeenCalled();
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'error' }),
        );
    });

    it('should clear all outputs, enabled only when something is routed', () => {
        const service: any = spectator.inject(ControlStateService);
        service.output_list.set([{ id: 'o1' }, { id: 'o2' }]);
        spectator.detectChanges();
        expect('button[clear-all]').toBeDisabled();
        service.output_list.set([{ id: 'o1', source: 'i1' }, { id: 'o2' }]);
        spectator.detectChanges();
        spectator.click('button[clear-all]');
        expect(service.unrouteAll).toHaveBeenCalled();
    });

    it('should not present to all when there is no active tab', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([]);
        spectator.detectChanges();
        spectator.component.presentToAll();
        expect(service.routeToAll).not.toHaveBeenCalled();
    });

    it('should open help via the service on view help', () => {
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([
            { id: 'tab1', name: 'Tab 1', icon: 'tv', help: 'h1' },
        ]);
        spectator.detectChanges();
        spectator.component.viewHelp();
        expect(service.viewHelp).toHaveBeenCalledWith('h1');
    });

    it('should show the present-to-all button only with multiple outputs', () => {
        const service: any = spectator.inject(ControlStateService);
        service.output_list.set([{ id: 'o1' }]);
        spectator.detectChanges();
        expect('[output-actions]').not.toExist();
        service.output_list.set([{ id: 'o1' }, { id: 'o2' }]);
        spectator.detectChanges();
        expect(spectator.query('[output-actions]')).toExist();
    });

    it('should not jump back to the driver tab on unrelated system changes', () => {
        vi.useFakeTimers();
        const service: any = spectator.inject(ControlStateService);
        const navigate = vi
            .spyOn(spectator.router, 'navigate')
            .mockResolvedValue(true);
        service.system.set({ selected_tab: 'tab1' });
        spectator.detectChanges();
        vi.advanceTimersByTime(600);
        expect(navigate).toHaveBeenCalledTimes(1);
        service.system.set({ selected_tab: 'tab1', volume: 40 });
        spectator.detectChanges();
        vi.advanceTimersByTime(600);
        expect(navigate).toHaveBeenCalledTimes(1);
        vi.useRealTimers();
    });

    it('should fall back to the first tab when no tab is selected', () => {
        spectator.setRouteParam('tab', '');
        const service: any = spectator.inject(ControlStateService);
        service.system.set({});
        service.tabs.set([
            { id: 'a', name: 'A', icon: 'tv' },
            { id: 'b', name: 'B', icon: 'tv' },
        ]);
        spectator.detectChanges();
        expect(spectator.component.active_tab()).toBe('a');
        expect(spectator.query('a[aria-current="page"]')).toContainText('A');
    });

    it('should prefer the driver selected tab over the first tab', () => {
        spectator.setRouteParam('tab', '');
        const service: any = spectator.inject(ControlStateService);
        service.tabs.set([{ id: 'a' }, { id: 'b' }]);
        service.system.set({ selected_tab: 'b' });
        expect(spectator.component.active_tab()).toBe('b');
    });

    it('should follow the driver tab on the current system', () => {
        vi.useFakeTimers();
        const service: any = spectator.inject(ControlStateService);
        const navigate = vi
            .spyOn(spectator.router, 'navigate')
            .mockResolvedValue(true);
        service.system_id.set('sys2');
        service.system.set({ selected_tab: 'tab2' });
        spectator.detectChanges();
        vi.advanceTimersByTime(600);
        expect(navigate).toHaveBeenCalledWith(
            ['/tabbed', 'sys2', 'tab2'],
            expect.anything(),
        );
        vi.useRealTimers();
    });

    it('should leave room for the help button above the call controls', () => {
        const service: any = spectator.inject(ControlStateService);
        const call_state: any = spectator.inject(VideoCallStateService);
        service.tabs.set([
            { id: 'tab1', controls: 'vidconf-controls', help: 'vc-help' },
        ]);
        call_state.call.set({ Status: 'Connected' });
        spectator.detectChanges();
        expect(ngMocks.input('[video-call-page]', 'reserve_top')).toBe(true);
        call_state.call.set(null);
    });

    describe('phone layout', () => {
        const laptop = { id: 'i1', name: 'Laptop' } as RoomInput;

        beforeEach(() => {
            mobile.set(true);
            const service: any = spectator.inject(ControlStateService);
            service.tabs.set([{ id: 'tab1', name: 'Tab 1', icon: 'tv' }]);
            service.available_inputs.set([laptop]);
            spectator.detectChanges();
        });

        it('should list the sources instead of the output bar', () => {
            expect(spectator.queryAll('button[source]')).toHaveLength(1);
            expect('device-output-list').not.toExist();
        });

        it('should ask for a display after a source is selected', () => {
            const service: any = spectator.inject(ControlStateService);
            service.output_list.set([{ id: 'o1' }, { id: 'o2' }]);
            spectator.detectChanges();
            expect('button[source]').toHaveAttribute('aria-haspopup', 'dialog');
            spectator.click('button[source]');
            expect(service.setSelectedInput).toHaveBeenCalledWith('i1');
            expect(service.setOutputSource).not.toHaveBeenCalled();
            expect(service.selectDisplay).toHaveBeenCalledWith('i1');
        });

        it('should close the display list with the view', () => {
            const service: any = spectator.inject(ControlStateService);
            const close = vi.fn();
            service.selectDisplay.mockReturnValue({ close });
            service.output_list.set([{ id: 'o1' }, { id: 'o2' }]);
            spectator.detectChanges();
            spectator.click('button[source]');
            spectator.component.ngOnDestroy();
            expect(close).toHaveBeenCalled();
        });

        it('should only select the source when the room has one display', () => {
            const service: any = spectator.inject(ControlStateService);
            service.output_list.set([{ id: 'o1' }]);
            spectator.detectChanges();
            expect('button[source]').not.toHaveAttribute('aria-haspopup');
            spectator.click('button[source]');
            expect(service.setOutputSource).toHaveBeenCalledWith('i1');
            expect(service.selectDisplay).not.toHaveBeenCalled();
        });

        it('should show which displays show each source', () => {
            const service: any = spectator.inject(ControlStateService);
            service.output_list.set([
                { id: 'o1', name: 'Left', source: 'i1' },
                { id: 'o2', name: 'Right', source: 'i1' },
                { id: 'o3', name: 'Rear' },
            ]);
            spectator.detectChanges();
            expect(spectator.component.shown_on()).toEqual({
                i1: 'Left, Right',
            });
        });

        it('should list what each display shows and clear one display', () => {
            const service: any = spectator.inject(ControlStateService);
            service.output_list.set([
                { id: 'o1', name: 'Left', source: 'i1' },
                { id: 'o2', name: 'Right' },
            ]);
            spectator.detectChanges();
            const rows = spectator.queryAll('[displays] [display]');
            expect(rows).toHaveLength(2);
            expect(rows[0]).toContainText('Laptop');
            expect(rows[1]).toContainText('APP.CONTROL.INPUT_EMPTY');
            expect(spectator.queryAll('button[clear-display]')).toHaveLength(1);
            spectator.click('button[clear-display]');
            expect(service.unroute).toHaveBeenCalledWith('o1');
        });
    });
});
