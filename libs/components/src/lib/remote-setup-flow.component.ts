import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    debounced,
    effect,
    inject,
    input,
    linkedSignal,
    resource,
    signal,
    untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
    signage_templates,
    type SignageTemplate,
    type System,
    systems,
} from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';

import {
    i18n,
    initialisationComplete,
    isRemoteSetupCommand,
    jsonEqual,
    ModuleHandle,
    notifyError,
    notifySuccess,
    OrganisationService,
    REMOTE_SETUP_CLEAR_LIST,
    RemoteSetupApp,
    remoteSetupClearList,
    remoteSetupCommandBinding,
    RemoteSetupConfig,
    RemoteSetupDevice,
    remoteSetupModule,
} from '@placeos/common';

import { Dialog } from '@angular/cdk/dialog';
import { openConfirmModal } from './confirm-modal.component';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from './controls/autocomplete.component';
import { FormFieldComponent } from './controls/form-field.component';
import { OptionComponent } from './controls/option.component';
import { SelectComponent } from './controls/select.component';
import { SpinnerComponent } from './controls/spinner.component';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

/** Format of new device IDs. See `libs/common/src/lib/device-id.ts` */
const DEVICE_ID_FORMAT = /^DEV-[0-9A-F]{12}$/i;
/** Most devices that the device list shows */
const MAX_DEVICES_SHOWN = 50;

/** Translation keys of the application names */
const APP_NAMES: Record<RemoteSetupApp, string> = {
    'booking-panel': 'APP.BOOKING_PANEL.BOOTSTRAP_TITLE',
    control: 'APP.CONTROL.BOOTSTRAP_TITLE',
    signage: 'APP.SIGNAGE.BOOTSTRAP_TITLE',
};

/**
 * Remote setup flow for devices that show a setup QR code.
 *
 * The QR code opens this flow with `?device=<id>`. Without the parameter, the
 * flow lists the devices that the RemoteSetup driver knows. For the selected
 * device, the user picks a system and sends it to the device, or clears the
 * configuration on the device. A device that is set up does not register,
 * so the flow can also set up or clear a device ID that the driver does not
 * know. The device then shows in the list when it applies a setup.
 * The device list can also clear all devices of an app that show a system.
 *
 * ```html
 * <remote-setup-flow [apps]="['booking-panel', 'control']" />
 * ```
 */
@Component({
    selector: 'remote-setup-flow',
    template: `
        <div
            class="bg-base-200 absolute inset-0 flex flex-col items-center overflow-y-auto p-2 sm:p-4"
        >
            <div
                class="bg-base-100 border-base-300 flex w-full max-w-xl flex-col overflow-hidden rounded-sm border shadow-md"
            >
                <header
                    class="bg-secondary text-secondary-content flex items-center gap-2 px-4 py-3"
                >
                    @if (device_id()) {
                        <button
                            icon
                            ripple
                            class="-ml-2"
                            [attr.aria-label]="'COMMON.BACK' | translate"
                            (click)="selectDevice('')"
                        >
                            <icon>arrow_back</icon>
                        </button>
                    }
                    <h1 class="text-xl font-medium">
                        {{ 'COMMON.REMOTE_SETUP_TITLE' | translate }}
                    </h1>
                </header>
                @switch (state()) {
                    @case ('loading') {
                        <div
                            class="flex justify-center p-8"
                            animate.enter="motion-fade-in"
                        >
                            <app-spinner [diameter]="32" aria-hidden="true" />
                        </div>
                    }
                    @case ('unavailable') {
                        <p
                            unavailable
                            class="p-4"
                            animate.enter="motion-fade-in"
                        >
                            {{ 'COMMON.REMOTE_SETUP_UNAVAILABLE' | translate }}
                        </p>
                    }
                    @case ('list') {
                        <form
                            class="flex flex-col px-4 pt-4"
                            animate.enter="motion-fade-in"
                            (ngSubmit)="selectDevice(device_input())"
                        >
                            <label for="remote-setup-device">
                                {{
                                    'COMMON.REMOTE_SETUP_DEVICE_ID' | translate
                                }}
                            </label>
                            <div class="flex items-start gap-2">
                                <app-form-field class="min-w-0 flex-1">
                                    <input
                                        id="remote-setup-device"
                                        name="device"
                                        autocomplete="off"
                                        [(ngModel)]="device_input"
                                        placeholder="DEV-..."
                                    />
                                </app-form-field>
                                <button
                                    btn
                                    ripple
                                    type="submit"
                                    class="h-14"
                                    [disabled]="!device_input().trim()"
                                >
                                    {{ 'COMMON.REMOTE_SETUP_OPEN' | translate }}
                                </button>
                            </div>
                        </form>
                        <h2
                            class="px-4 pb-2 font-medium"
                            animate.enter="motion-fade-in"
                        >
                            {{ 'COMMON.REMOTE_SETUP_DEVICES' | translate }}
                        </h2>
                        <ul
                            class="flex flex-col pb-2"
                            animate.enter="motion-fade-in"
                        >
                            @for (item of devices(); track item.id) {
                                <li>
                                    <button
                                        device
                                        ripple
                                        class="hover:bg-base-200 flex w-full items-center gap-3 px-4 py-3 text-left"
                                        (click)="selectDevice(item.id)"
                                    >
                                        <div
                                            class="flex min-w-0 flex-1 flex-col"
                                        >
                                            <div class="font-mono">
                                                {{ item.id }}
                                            </div>
                                            <div
                                                class="truncate text-sm opacity-70"
                                            >
                                                {{
                                                    appName(item.app)
                                                        | translate
                                                }}
                                                ·
                                                {{
                                                    item.config?.system_id ||
                                                        ('COMMON.REMOTE_SETUP_NOT_SET_UP'
                                                            | translate)
                                                }}
                                            </div>
                                        </div>
                                        <div class="text-xs opacity-60">
                                            {{ item.last_seen | date: 'short' }}
                                        </div>
                                        <icon aria-hidden="true">
                                            chevron_right
                                        </icon>
                                    </button>
                                </li>
                            } @empty {
                                <li class="px-4 pb-4 text-sm opacity-70">
                                    {{
                                        'COMMON.REMOTE_SETUP_NO_DEVICES'
                                            | translate
                                    }}
                                </li>
                            }
                        </ul>
                        <form
                            clear-system
                            class="border-base-300 flex flex-col gap-2 border-t p-4"
                            animate.enter="motion-fade-in"
                            (ngSubmit)="clearSystem()"
                        >
                            <h2 class="font-medium">
                                {{
                                    'COMMON.REMOTE_SETUP_CLEAR_SYSTEM'
                                        | translate
                                }}
                            </h2>
                            <p class="pb-2 text-sm opacity-70">
                                {{
                                    'COMMON.REMOTE_SETUP_CLEAR_SYSTEM_INFO'
                                        | translate
                                }}
                            </p>
                            @if (apps().length > 1) {
                                <label id="remote-setup-clear-app">
                                    {{ 'COMMON.REMOTE_SETUP_APP' | translate }}
                                </label>
                                <app-form-field>
                                    <app-select
                                        aria-labelledby="remote-setup-clear-app"
                                        name="clear_app"
                                        [(ngModel)]="clear_app"
                                    >
                                        @for (app of apps(); track app) {
                                            <app-option [value]="app">
                                                {{ appName(app) | translate }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            }
                            <label for="remote-setup-clear-system">
                                {{ 'COMMON.BOOTSTRAP_LABEL' | translate }}
                            </label>
                            <app-form-field>
                                <input
                                    id="remote-setup-clear-system"
                                    name="clear_system"
                                    autocomplete="off"
                                    [(ngModel)]="clear_system_id"
                                    [appAutocomplete]="clear_auto"
                                    [placeholder]="
                                        'COMMON.BOOTSTRAP_INPUT_PLACEHOLDER'
                                            | translate
                                    "
                                />
                            </app-form-field>
                            <app-autocomplete #clear_auto="appAutocomplete">
                                @for (option of systems(); track option.id) {
                                    <app-option [value]="option.id">
                                        <div
                                            class="flex w-full items-center gap-4 leading-tight"
                                        >
                                            <div
                                                class="min-w-0 flex-1 truncate"
                                            >
                                                {{
                                                    option.display_name ||
                                                        option.name
                                                }}
                                            </div>
                                            <div
                                                class="bg-base-200 rounded-sm px-2 py-1 font-mono text-[0.625rem]"
                                            >
                                                {{ option.id }}
                                            </div>
                                        </div>
                                    </app-option>
                                }
                            </app-autocomplete>
                            <button
                                btn
                                ripple
                                type="submit"
                                class="inverse"
                                [disabled]="
                                    sending() || !clear_system_id().trim()
                                "
                            >
                                {{ 'COMMON.REMOTE_SETUP_CLEAR' | translate }}
                            </button>
                        </form>
                    }
                    @case ('missing') {
                        <p missing class="p-4" animate.enter="motion-fade-in">
                            {{
                                'COMMON.REMOTE_SETUP_DEVICE_MISSING'
                                    | translate: { id: device_id() }
                            }}
                        </p>
                        @if (apps().length > 1) {
                            <div class="-mb-4 w-full px-4">
                                <label id="remote-setup-missing-app">
                                    {{ 'COMMON.REMOTE_SETUP_APP' | translate }}
                                </label>
                                <app-form-field>
                                    <app-select
                                        aria-labelledby="remote-setup-missing-app"
                                        name="missing_app"
                                        [(ngModel)]="missing_app"
                                    >
                                        @for (app of apps(); track app) {
                                            <app-option [value]="app">
                                                {{ appName(app) | translate }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                        }
                        <ng-container [ngTemplateOutlet]="setup_form" />
                    }
                    @case ('other-app') {
                        <p other-app class="p-4" animate.enter="motion-fade-in">
                            {{
                                'COMMON.REMOTE_SETUP_OTHER_APP'
                                    | translate
                                        : {
                                              app:
                                                  (appName(raw_device()!.app)
                                                  | translate),
                                          }
                            }}
                        </p>
                    }
                    @case ('device') {
                        @let item = device()!;
                        <section
                            class="border-base-300 flex flex-col gap-1 border-b p-4"
                            animate.enter="motion-fade-in"
                        >
                            <div class="font-mono text-lg">{{ item.id }}</div>
                            <div class="text-sm opacity-70">
                                {{ appName(item.app) | translate }}
                            </div>
                            <div current class="text-sm">
                                {{ 'COMMON.REMOTE_SETUP_CURRENT' | translate }}:
                                @if (item.config; as config) {
                                    <span class="font-mono">{{
                                        config.system_id
                                    }}</span>
                                    @if (config.template_id) {
                                        <span class="font-mono">
                                            ({{ config.template_id }})
                                        </span>
                                    }
                                } @else {
                                    {{
                                        'COMMON.REMOTE_SETUP_NOT_SET_UP'
                                            | translate
                                    }}
                                }
                            </div>
                        </section>
                        <ng-container [ngTemplateOutlet]="setup_form" />
                    }
                }
            </div>
        </div>
        <ng-template #setup_form>
            <form
                class="flex flex-col gap-2 p-4"
                animate.enter="motion-fade-in"
                (ngSubmit)="apply()"
            >
                <label for="remote-setup-system">
                    {{ 'COMMON.BOOTSTRAP_LABEL' | translate }}
                </label>
                <app-form-field>
                    <input
                        id="remote-setup-system"
                        name="system"
                        autocomplete="off"
                        [(ngModel)]="system_id"
                        [appAutocomplete]="auto"
                        [placeholder]="
                            'COMMON.BOOTSTRAP_INPUT_PLACEHOLDER' | translate
                        "
                    />
                </app-form-field>
                <app-autocomplete #auto="appAutocomplete">
                    @for (option of systems(); track option.id) {
                        <app-option [value]="option.id">
                            <div
                                class="flex w-full items-center gap-4 leading-tight"
                            >
                                <div class="min-w-0 flex-1 truncate">
                                    {{ option.display_name || option.name }}
                                </div>
                                <div
                                    class="bg-base-200 rounded-sm px-2 py-1 font-mono text-[0.625rem]"
                                >
                                    {{ option.id }}
                                </div>
                            </div>
                        </app-option>
                    }
                </app-autocomplete>
                @if (setup_app() === 'signage') {
                    <label id="remote-setup-template">
                        {{ 'APP.SIGNAGE.BOOTSTRAP_TEMPLATE' | translate }}
                    </label>
                    <app-form-field>
                        <app-select
                            name="template"
                            aria-labelledby="remote-setup-template"
                            [(ngModel)]="template_id"
                        >
                            <app-option value="">
                                {{
                                    'APP.SIGNAGE.BOOTSTRAP_TEMPLATE_NONE'
                                        | translate
                                }}
                            </app-option>
                            @for (option of templates(); track option.id) {
                                <app-option [value]="option.id">
                                    {{ option.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                }
                @if (setup_app() === 'booking-panel') {
                    <label class="flex items-center gap-2 pb-2">
                        <input
                            type="checkbox"
                            name="event_view"
                            [(ngModel)]="event_view"
                        />
                        {{ 'COMMON.REMOTE_SETUP_EVENT_VIEW' | translate }}
                    </label>
                }
                <ng-container [ngTemplateOutlet]="status" />
                <div class="flex flex-col-reverse gap-2 sm:flex-row">
                    <button
                        btn
                        ripple
                        clear
                        type="button"
                        class="inverse flex-1"
                        [disabled]="sending() || pending()"
                        (click)="clear()"
                    >
                        {{ 'COMMON.REMOTE_SETUP_CLEAR' | translate }}
                    </button>
                    <button
                        btn
                        ripple
                        apply
                        type="submit"
                        class="flex-1"
                        [disabled]="sending() || !system_id().trim()"
                    >
                        {{ 'COMMON.REMOTE_SETUP_APPLY' | translate }}
                    </button>
                </div>
            </form>
        </ng-template>
        <ng-template #status>
            @if (pending()) {
                <div
                    pending
                    role="status"
                    class="bg-base-200 flex items-center gap-2 rounded-sm p-3 text-sm"
                >
                    <app-spinner [diameter]="20" aria-hidden="true" />
                    {{ 'COMMON.REMOTE_SETUP_PENDING' | translate }}
                </div>
            } @else if (done()) {
                <div
                    done
                    role="status"
                    class="bg-success/10 flex items-center gap-2 rounded-sm p-3 text-sm"
                >
                    <icon class="text-success" aria-hidden="true">
                        check_circle
                    </icon>
                    {{ 'COMMON.REMOTE_SETUP_DONE' | translate }}
                </div>
            }
        </ng-template>
    `,
    styles: [
        `
            button[btn] {
                min-height: 3rem;
            }
        `,
    ],
    imports: [
        CommonModule,
        FormsModule,
        IconComponent,
        TranslatePipe,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        FormFieldComponent,
        SpinnerComponent,
        SelectComponent,
    ],
})
export class RemoteSetupFlowComponent {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private readonly _query_params = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });

    /** Applications that this flow sets up */
    public readonly apps = input.required<RemoteSetupApp[]>();

    private readonly _module = signal<ModuleHandle | null>(null);
    /** Whether the driver is connected. `null` until the binding loads */
    private readonly _connected = signal<boolean | null>(null);
    private readonly _devices = signal<Record<string, RemoteSetupDevice>>({});
    private readonly _command = signal<unknown>(null);
    private readonly _clear_list = signal<string[]>([]);

    /** Device ID in the `device` query parameter, as typed */
    private readonly _requested_id = computed(
        () => this._query_params().get('device')?.trim() || '',
    );
    /**
     * ID of the selected device. A known device ID that matches the
     * `device` query parameter, ignoring case, replaces the typed ID. An
     * unknown ID in the `DEV-` format is made uppercase, because the device
     * listens for its ID in that case.
     */
    public readonly device_id = computed(() => {
        const id = this._requested_id();
        const devices = this._devices();
        if (!id || devices[id]) return id;
        const lower = id.toLowerCase();
        const known = Object.keys(devices).find(
            (key) => key.toLowerCase() === lower,
        );
        if (known) return known;
        return DEVICE_ID_FORMAT.test(id) ? id.toUpperCase() : id;
    });
    /** Device ID typed in the device list */
    public readonly device_input = signal('');
    /** Details of the selected device, for any application */
    public readonly raw_device = computed(
        () => this._devices()[this.device_id()] || null,
    );
    /** Details of the selected device, when this flow can set it up */
    public readonly device = computed(() => {
        const device = this.raw_device();
        return device && this.apps().includes(device.app) ? device : null;
    });
    /** Known devices of the applications of this flow, last seen first */
    public readonly devices = computed(() => {
        const apps = this.apps();
        return Object.values(this._devices())
            .filter((device) => apps.includes(device.app))
            .sort((a, b) => b.last_seen - a.last_seen)
            .slice(0, MAX_DEVICES_SHOWN);
    });
    /** View that the flow shows */
    public readonly state = computed(() => {
        if (!this._module()) {
            return initialisationComplete()() ? 'unavailable' : 'loading';
        }
        if (this._connected() === null) return 'loading';
        if (!this._connected()) return 'unavailable';
        if (!this.device_id()) return 'list';
        if (this.device()) return 'device';
        return this.raw_device() ? 'other-app' : 'missing';
    });

    /** App of a device that the driver does not know. The user selects it */
    public readonly missing_app = linkedSignal({
        source: () => ({ id: this.device_id(), apps: this.apps() }),
        computation: ({ apps }) => apps[0],
    });
    /** App of the device that the setup form sets up. `null` without a form */
    public readonly setup_app = computed(() => {
        const state = this.state();
        if (state === 'device') return this.device()?.app ?? null;
        return state === 'missing' ? this.missing_app() : null;
    });

    /** System to send to the device. Starts as the system on the device */
    public readonly system_id = linkedSignal({
        source: () => this.device()?.id,
        computation: () =>
            untracked(() => this.device()?.config?.system_id || ''),
    });
    /** Signage template to send to the device */
    public readonly template_id = linkedSignal({
        source: () => this.device()?.id,
        computation: () =>
            untracked(() => this.device()?.config?.template_id || ''),
    });
    /** Whether a booking panel opens the events view */
    public readonly event_view = linkedSignal({
        source: () => this.device()?.id,
        computation: () => untracked(() => !!this.device()?.config?.event_view),
    });

    /** Whether a command is being sent to the driver */
    public readonly sending = signal(false);
    /** ID of the last configure command sent to the selected device */
    private readonly _sent_id = linkedSignal({
        source: this.device_id,
        computation: () => '',
    });
    /** Whether this page sent a clear to the selected device */
    private readonly _clear_sent = linkedSignal({
        source: this.device_id,
        computation: () => false,
    });
    /** Whether the driver listed the clear that this page sent */
    private readonly _clear_listed = linkedSignal({
        source: this.device_id,
        computation: () => false,
    });
    /** Whether the selected device is in the clear list of the driver */
    public readonly clearing = computed(() =>
        this._clear_list().includes(this.device_id()),
    );
    /** Whether the device has a change that it has not applied */
    public readonly pending = computed(
        () => isRemoteSetupCommand(this._command()) || this.clearing(),
    );
    /** Whether the device applied the last change sent from this page */
    public readonly done = computed(() =>
        this._sent_id()
            ? this.device()?.last_command === this._sent_id()
            : this._clear_listed() && !this.clearing(),
    );

    /** Application of the devices to clear by system */
    public readonly clear_app = linkedSignal(() => this.apps()[0]);
    /** System whose devices to clear */
    public readonly clear_system_id = signal('');

    /** Text of the system search. The device list searches for a clear */
    private readonly _search = computed(() =>
        this.state() === 'list' ? this.clear_system_id() : this.system_id(),
    );
    private readonly _debounced_search = debounced(this._search, 300);
    /** Search params of the system list. Equal values do not load again */
    private readonly _systems_params = computed<{
        q: string;
        signage: boolean;
    }>(
        () => ({
            q: this._org.initialised() ? this._debounced_search.value() : '',
            signage:
                (this.setup_app() ??
                    (this.state() === 'list' ? this.clear_app() : '')) ===
                'signage',
        }),
        { equal: jsonEqual },
    );
    private readonly _systems = resource({
        params: this._systems_params,
        loader: async ({ params, abortSignal }) => {
            if (params.q.length < 2) return [] as System[];
            const { data } = await systems
                .query(
                    {
                        q: params.q,
                        limit: 20,
                        zone_id: this._org.organisation?.id
                            ? [this._org.organisation.id]
                            : undefined,
                        fields: ['id', 'name', 'display_name'],
                        ...(params.signage ? { signage: true } : {}),
                    },
                    { signal: abortSignal },
                )
                .then(orThrowPage);
            return data;
        },
    });
    /** Systems that match the system search */
    public readonly systems = computed(() =>
        this._systems.hasValue() ? this._systems.value() : [],
    );

    private readonly _templates = resource({
        params: () => this.setup_app() === 'signage',
        loader: async ({ params: enabled, abortSignal }) => {
            if (!enabled) return [] as SignageTemplate[];
            const { data } = await signage_templates
                .query({ limit: 500 }, { signal: abortSignal })
                .then(orThrowPage)
                .catch(() => ({ data: [] as SignageTemplate[] }));
            return [...data].sort((a, b) => a.name.localeCompare(b.name));
        },
    });
    /** Signage templates for a signage device */
    public readonly templates = computed(() => this._templates.value() ?? []);

    constructor() {
        // A clear is done when its device ID leaves the clear list. Wait
        // until the ID is in the list, so the list from before the clear
        // does not count.
        effect(() => {
            if (this._clear_sent() && this.clearing()) {
                untracked(() => this._clear_listed.set(true));
            }
        });
        effect((on_cleanup) => {
            if (!initialisationComplete()()) return;
            const mod = untracked(() => remoteSetupModule());
            this._module.set(mod);
            if (!mod) return;
            const unbind_connected = mod
                .variable<boolean>('connected')
                .subscribe((value) =>
                    this._connected.set(value === undefined ? null : !!value),
                );
            const unbind_clear_list = mod
                .variable<unknown>(REMOTE_SETUP_CLEAR_LIST)
                .subscribe((value) =>
                    this._clear_list.set(remoteSetupClearList(value)),
                );
            const unbind_devices = mod
                .variable<Record<string, RemoteSetupDevice> | null>('devices')
                .subscribe((value) =>
                    this._devices.set(
                        value && typeof value === 'object' ? value : {},
                    ),
                );
            on_cleanup(() => {
                unbind_connected();
                unbind_clear_list();
                unbind_devices();
            });
        });
        effect((on_cleanup) => {
            const mod = this._module();
            const device_id = this.device_id();
            this._command.set(null);
            if (!mod || !device_id) return;
            const unbind = mod
                .variable<unknown>(remoteSetupCommandBinding(device_id))
                .subscribe((value) => this._command.set(value));
            on_cleanup(unbind);
        });
    }

    /** Translation key of the name of an application */
    public appName(app: RemoteSetupApp) {
        return APP_NAMES[app] || app;
    }

    /** Open a device. An empty ID goes back to the device list */
    public selectDevice(id: string) {
        this.device_input.set('');
        this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { device: id.trim() || null },
            queryParamsHandling: 'merge',
        });
    }

    /**
     * Send the configuration in the form to the device. A device that is set
     * up also applies it, so this also changes the setup of a device.
     */
    public async apply() {
        const app = this.setup_app();
        const system_id = this.system_id().trim();
        if (!app || !system_id) return;
        const config: RemoteSetupConfig = { system_id };
        if (app === 'signage' && this.template_id()) {
            config.template_id = this.template_id();
        }
        if (app === 'booking-panel') {
            config.event_view = this.event_view();
        }
        await this._send('configure', [this.device_id(), config]);
    }

    /**
     * Remove the configuration from the device, after the user confirms.
     * The driver keeps the device ID in its clear list until the device
     * registers from its setup screen.
     */
    public async clear() {
        const state = this.state();
        if (state !== 'device' && state !== 'missing') return;
        const device_id = this.device_id();
        const result = await openConfirmModal(
            {
                title: i18n('COMMON.REMOTE_SETUP_CLEAR'),
                content: i18n('COMMON.REMOTE_SETUP_CLEAR_CONFIRM', {
                    id: device_id,
                }),
                icon: { type: 'icon', content: 'restart_alt' },
                destructive: true,
            },
            this._dialog,
        );
        if (result.reason !== 'done') return;
        result.close();
        this._sent_id.set('');
        this._clear_listed.set(false);
        await this._send('clear', [device_id]);
    }

    /**
     * Clear all devices of an application that show a system, after the
     * user confirms. Only devices that are on before the driver time limit
     * clear.
     */
    public async clearSystem() {
        const app = this.clear_app();
        const system_id = this.clear_system_id().trim();
        const mod = this._module();
        if (!mod || !app || !system_id) return;
        const result = await openConfirmModal(
            {
                title: i18n('COMMON.REMOTE_SETUP_CLEAR_SYSTEM'),
                content: i18n('COMMON.REMOTE_SETUP_CLEAR_SYSTEM_CONFIRM', {
                    app: i18n(this.appName(app)),
                    id: system_id,
                }),
                icon: { type: 'icon', content: 'restart_alt' },
                destructive: true,
            },
            this._dialog,
        );
        if (result.reason !== 'done') return;
        result.close();
        this.sending.set(true);
        try {
            await mod.execute('clear_system', [app, system_id]);
            this.clear_system_id.set('');
            notifySuccess(i18n('COMMON.REMOTE_SETUP_CLEAR_SYSTEM_SENT'));
        } catch (error) {
            notifyError(
                i18n('COMMON.REMOTE_SETUP_SEND_ERROR', {
                    error: `${error?.message || error}`,
                }),
            );
        } finally {
            this.sending.set(false);
        }
    }

    private async _send(method: 'configure' | 'clear', args: unknown[]) {
        const mod = this._module();
        if (!mod) return;
        this.sending.set(true);
        try {
            const id = await mod.execute<unknown>(method, args);
            if (method === 'configure') {
                this._sent_id.set(typeof id === 'string' ? id : '');
            } else {
                this._clear_sent.set(true);
            }
        } catch (error) {
            notifyError(
                i18n('COMMON.REMOTE_SETUP_SEND_ERROR', {
                    error: `${error?.message || error}`,
                }),
            );
        } finally {
            this.sending.set(false);
        }
    }
}
