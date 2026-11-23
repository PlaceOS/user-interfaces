import {
    Component,
    computed,
    EventEmitter,
    inject,
    Output,
    signal,
} from '@angular/core';
import { AsyncHandler } from '@placeos/common';
import { metadata } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { FormsModule } from '@angular/forms';
import { DialogEvent, Identity } from 'libs/common/src/lib/types';
import { DialogCloseDirective, DialogTitleDirective } from './controls/dialog';
import { FormFieldComponent } from './controls/form-field.component';
import { OptionComponent } from './controls/option.component';
import { SelectComponent } from './controls/select.component';
import { IconComponent } from './icon.component';
import { SettingsToggleComponent } from './settings-toggle.component';
import { TranslatePipe } from './translate.pipe';

export type AttachedResourceRule =
    | ['after_hour' | 'before_hour' | 'is_before' | 'within_hours', number]
    | ['min_length' | 'max_length' | 'visitor_type', string]
    | ['groups', string[]];

export interface AttachedResourceRuleset {
    /** ID of the ruleset. Zone ID, category or tag */
    id: string;
    /** Descriptive name of the ruleset */
    name: string;
    /** List of rules for the id */
    rules: AttachedResourceRule[];
}

/**
 * Make a cached loader for the rulesets stored in a zone metadata field.
 * The loader resolves an empty list when the zone has no valid rules. Pass
 * `fresh` to skip the cache.
 */
export function zoneRulesetLoader(metadata_name: string) {
    const requests: Record<string, Promise<AttachedResourceRuleset[]>> = {};
    return (zone_id: string, fresh = false) => {
        if (!zone_id) return Promise.resolve([] as AttachedResourceRuleset[]);
        if (!requests[zone_id] || fresh) {
            requests[zone_id] = metadata
                .show({ id: zone_id, name: metadata_name })
                .then(orThrow)
                .then((data) => data[metadata_name])
                .then((_) =>
                    _.details instanceof Array
                        ? (_.details as unknown as AttachedResourceRuleset[])
                        : [],
                )
                .catch(() => [] as AttachedResourceRuleset[]);
        }
        return requests[zone_id];
    };
}

export const RULE_TYPES: Identity[] = [
    { id: 'after_hour', name: 'After Hour of Day' },
    { id: 'before_hour', name: 'Before Hour of Day' },
    { id: 'min_length', name: 'Min. Meeting Length' },
    { id: 'max_length', name: 'Max. Meeting Length' },
    { id: 'is_before', name: 'Is Hours before Meeting' },
    { id: 'within_hours', name: 'Within Hours before Meeting' },
    { id: 'visitor_type', name: 'Visitor Type' },
    { id: 'groups', name: 'User in Groups' },
];

export interface AttachedResourceConfigModalData {
    resource_name?: string;
    /** List of catering rules */
    config: AttachedResourceRuleset[];
    /** List of available categories and tags */
    types?: string[];
    require_notes?: boolean;
    saveNotes?: (v: boolean) => void;
}

@Component({
    selector: 'attached-resource-config-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 appDialogTitle class="px-2 text-xl font-medium">
                {{
                    'RESOURCE.RULESET_HEADER'
                        | translate: { name: resource_name }
                }}
            </h2>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        <main
            class="max-w-lg min-w-xl space-y-4 overflow-auto px-4 pt-2 pb-4 text-center"
        >
            @if (can_save_notes()) {
                <settings-toggle
                    [ngModel]="require_notes()"
                    (ngModelChange)="saveNotesSetting($event)"
                    [label]="'RESOURCE.REQUIRE_NOTES' | translate"
                ></settings-toggle>
            }
            <button
                btn
                ripple
                class="w-full"
                (click)="rulesets.push({ id: newId(), name: '', rules: [] })"
            >
                {{ 'RESOURCE.RULESET_NEW' | translate }}
            </button>
            @for (set of rulesets; track set; let i = $index) {
                <div class="ruleset mb-2">
                    <div class="mb-2 flex items-center space-x-2">
                        <app-form-field class="no-subscript flex-1">
                            <input
                                name="name"
                                placeholder="Zone ID, Category or Tag"
                                [(ngModel)]="set.name"
                                required
                            />
                            <div error>
                                {{
                                    'RESOURCE.RULESET_NAME_REQUIRED' | translate
                                }}
                            </div>
                        </app-form-field>
                        <button
                            icon
                            ripple
                            class="h-12 w-12 rounded-sm"
                            [cdkMenuTriggerFor]="menu"
                            [attr.aria-label]="
                                'COMMON.MORE_OPTIONS' | translate
                            "
                        >
                            <icon>more_vert</icon>
                        </button>
                        <ng-template #menu
                            ><div cdkMenu>
                                <button
                                    cdkMenuItem
                                    class="w-52"
                                    (click)="
                                        set.rules.push($any(['', '']));
                                        show_rules.set(set.id)
                                    "
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">add</icon>
                                        <div>
                                            {{
                                                'RESOURCE.RULESET_ADD_RULE'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button
                                    cdkMenuItem
                                    (click)="
                                        show_rules.set(
                                            show_rules() !== set.id
                                                ? set.id
                                                : ''
                                        )
                                    "
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">{{
                                            show_rules() === set.id
                                                ? 'expand_less'
                                                : 'expand_more'
                                        }}</icon>
                                        <div>
                                            {{
                                                (show_rules() === set.id
                                                    ? 'RESOURCE.RULESET_HIDE_RULES'
                                                    : 'RESOURCE.RULESET_SHOW_RULES'
                                                ) | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button
                                    cdkMenuItem
                                    (click)="rulesets.splice(i, 1)"
                                >
                                    <div
                                        class="text-error flex items-center space-x-2"
                                    >
                                        <icon class="text-2xl">delete</icon>
                                        <div>
                                            {{
                                                'RESOURCE.RULESET_REMOVE_RULES'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                            </div></ng-template
                        >
                    </div>
                    <div
                        name="rules"
                        class="overflow-hidden"
                        [style.height]="
                            (show_rules() === set.id
                                ? 4 * set.rules.length
                                : 0) + 'em'
                        "
                    >
                        @for (rule of set.rules; track rule; let i = $index) {
                            <div
                                class="relative flex h-16 items-center space-x-2 pl-7"
                            >
                                <div
                                    class="border-base-200 absolute top-1/2 left-3 h-32 w-4 -translate-y-full border-b-2 border-l-2"
                                ></div>
                                <app-form-field class="no-subscript flex-1">
                                    <app-select
                                        name="booking-type"
                                        [(ngModel)]="rule[0]"
                                        placeholder="Select Rule"
                                    >
                                        @for (type of rule_types; track type) {
                                            <app-option [value]="type.id">
                                                {{ type.name }}
                                            </app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                                <app-form-field class="no-subscript flex-1">
                                    <input
                                        name="value"
                                        placeholder="Rule value"
                                        [(ngModel)]="rule[1]"
                                        required
                                    />
                                    <div error>
                                        {{
                                            'RESOURCE.RULESET_VALUE_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                                <button
                                    icon
                                    ripple
                                    class="border-error text-error h-12 w-12 rounded-sm border"
                                    [attr.aria-label]="
                                        'RESOURCE.RULESET_REMOVE_RULES'
                                            | translate
                                    "
                                    (click)="set.rules.splice(i, 1)"
                                >
                                    <icon>delete</icon>
                                </button>
                            </div>
                        }
                    </div>
                </div>
            }
        </main>
        <footer
            class="border-base-200 flex items-center justify-end border-t border-solid px-4 py-2"
        >
            <button btn ripple class="w-36" (click)="saveChanges()">
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </footer>
    `,
    styles: [
        `
            [name='rules'] {
                transition: height 200ms;
            }
        `,
    ],
    imports: [
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        SettingsToggleComponent,
        TranslatePipe,
        IconComponent,
        FormsModule,
    ],
})
export class AttachedResourceConfigModalComponent extends AsyncHandler {
    private _data = inject<AttachedResourceConfigModalData>(DIALOG_DATA);

    /** Emitter for events on the modal */
    @Output() public event = new EventEmitter<DialogEvent>();
    /** Whether changes are being saved */
    public loading = signal(false);
    /** Whether to show rules for a ruleset */
    public show_rules = signal<string>('');
    public require_notes = signal(this._data.require_notes);
    /** Notes setting that waits to be saved */
    private _pending_notes: boolean | null = null;
    public readonly resource_name = this._data.resource_name || 'Catering';

    public readonly rulesets: AttachedResourceRuleset[];

    public readonly rule_types: readonly Identity[] = RULE_TYPES;

    public newId() {
        return 'ruleset-' + Math.floor(Math.random() * 9999_9999);
    }

    public readonly can_save_notes = computed(() => !!this._data.saveNotes);

    constructor() {
        super();
        const _data = this._data;

        this.rulesets = (_data.config || []).map((set) => {
            set.rules = set.rules.map((i) => [
                i[0],
                JSON.stringify(i[1]),
            ]) as any;
            return set;
        });
    }

    public saveNotesSetting(value: boolean) {
        this._pending_notes = value;
        this.timeout('save-notes', () => this._saveNotes(), 1000);
    }

    public ngOnDestroy() {
        // Save a toggle that is still waiting when the modal closes
        this._saveNotes();
        super.ngOnDestroy();
    }

    private _saveNotes() {
        if (this._pending_notes === null) return;
        this._data.saveNotes?.(this._pending_notes);
        this._pending_notes = null;
    }

    /**
     * Emit the rulesets for the opener to save. The opener sets `loading` back
     * to false when the save fails, so the user can try again.
     */
    public saveChanges() {
        // A second click while a save runs must not save twice
        if (this.loading()) return;
        this.loading.set(true);
        const rulesets = this.rulesets.map((set) => {
            return {
                ...set,
                rules: set.rules.map((i) => {
                    let value = i[1];
                    try {
                        value = JSON.parse(i[1] as any);
                    } catch {}
                    return [i[0], value];
                }),
            };
        });
        this.event.emit({ reason: 'done', metadata: rulesets });
    }
}
