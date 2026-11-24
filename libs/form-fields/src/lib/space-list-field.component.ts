import { Dialog, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    OnDestroy,
    inject,
    input,
    linkedSignal,
    signal,
} from '@angular/core';
import { ControlValueAccessor, FormsModule } from '@angular/forms';
import {
    OrganisationService,
    SETTING_KEYS,
    SettingsService,
    Space,
    toggleListItem,
} from '@placeos/common';
import { provideValueAccessor } from '@placeos/common/value-accessor';
import { AuthenticatedImageDirective } from 'libs/components/src/lib/authenticated-image.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { SpaceSelectModalComponent } from 'libs/events/src/lib/space-select-modal/space-select-modal.component';

const EMPTY_FAVS: string[] = [];

let next_id = 0;

@Component({
    selector: `space-list-field`,
    template: `
        <div>
            <div class="mb-2 flex flex-wrap items-center sm:space-x-2">
                <div class="min-w-[256px] flex-1 space-y-2">
                    <label>
                        {{ 'CALENDAR_EVENT.SPACE_SELECT_SIZE' | translate
                        }}<span>*</span>
                    </label>
                    <div class="flex items-center">
                        <div
                            role="radiogroup"
                            [attr.aria-label]="
                                'CALENDAR_EVENT.SPACE_SELECT_SIZE' | translate
                            "
                            class="flex items-center gap-4"
                        >
                            <label class="flex items-center gap-2">
                                <input
                                    type="radio"
                                    [name]="radio_name"
                                    [attr.name]="radio_name"
                                    [value]="1"
                                    [disabled]="disabled()"
                                    [ngModel]="room_size()"
                                    (ngModelChange)="room_size.set($event)"
                                    [ngModelOptions]="{ standalone: true }"
                                />
                                {{
                                    'CALENDAR_EVENT.SPACE_SELECT_SIZE_1'
                                        | translate
                                }}
                            </label>
                            <label class="flex items-center gap-2">
                                <input
                                    type="radio"
                                    [name]="radio_name"
                                    [attr.name]="radio_name"
                                    [value]="4"
                                    [disabled]="disabled()"
                                    [ngModel]="room_size()"
                                    (ngModelChange)="room_size.set($event)"
                                    [ngModelOptions]="{ standalone: true }"
                                />
                                {{
                                    'CALENDAR_EVENT.SPACE_SELECT_SIZE_X'
                                        | translate: { count: 4 }
                                }}
                            </label>
                            <label class="flex items-center gap-2">
                                <input
                                    type="radio"
                                    [name]="radio_name"
                                    [attr.name]="radio_name"
                                    [value]="10"
                                    [disabled]="disabled()"
                                    [ngModel]="room_size()"
                                    (ngModelChange)="room_size.set($event)"
                                    [ngModelOptions]="{ standalone: true }"
                                />
                                {{
                                    'CALENDAR_EVENT.SPACE_SELECT_SIZE_X'
                                        | translate: { count: 10 }
                                }}
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div list class="space-y-2">
            @for (space of space_list(); track space) {
                <div
                    space
                    class="border-base-200 relative flex w-full items-center rounded-lg border p-2 shadow-sm"
                >
                    <div
                        class="bg-base-200 mr-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl"
                    >
                        @if (space.images?.length) {
                            <img
                                auth
                                [source]="space.images[0]"
                                class="min-h-full object-cover"
                            />
                        } @else {
                            <img
                                class="m-auto"
                                src="assets/icons/room-placeholder.svg"
                            />
                        }
                    </div>
                    <div class="pb-4 sm:space-y-2">
                        <div class="font-medium">
                            {{
                                space.display_name ||
                                    space.name ||
                                    ('COMMON.MEETING_SPACE' | translate)
                            }}
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <icon class="text-blue-500">place</icon>
                            <p>
                                {{ location(space) }}
                            </p>
                        </div>
                        <div class="flex items-center space-x-2 text-sm">
                            <icon class="text-blue-500">people</icon>
                            <p>
                                {{
                                    'CALENDAR_EVENT.CAPACITY_COUNT'
                                        | translate
                                            : {
                                                  count:
                                                      space.capacity < 1
                                                          ? 2
                                                          : space.capacity,
                                              }
                                }}
                            </p>
                        </div>
                        <div
                            class="absolute right-0 bottom-0 flex items-center justify-end text-xs"
                        >
                            <button
                                btn
                                ripple
                                name="edit-space"
                                class="clear"
                                [disabled]="disabled()"
                                (click)="changeSpaces()"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon>edit</icon>
                                    {{ 'COMMON.CHANGE' | translate }}
                                </div>
                            </button>
                            <button
                                btn
                                ripple
                                name="remove-space"
                                class="clear"
                                [disabled]="disabled()"
                                (click)="removeSpace(space)"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon>close</icon>
                                    {{ 'COMMON.REMOVE' | translate }}
                                </div>
                            </button>
                        </div>
                    </div>
                    <button
                        icon
                        ripple
                        name="toggle-space-favourite"
                        class="absolute top-1 right-1"
                        [disabled]="disabled()"
                        [class.text-info]="favorites().includes(space?.id)"
                        (click)="toggleFavourite(space)"
                        [attr.aria-label]="
                            (favorites().includes(space?.id)
                                ? 'COMMON.FAVOURITES_REMOVE'
                                : 'COMMON.FAVOURITES_ADD'
                            ) | translate
                        "
                        [attr.aria-pressed]="favorites().includes(space?.id)"
                    >
                        <icon
                            [className]="
                                favorites().includes(space?.id)
                                    ? 'material-symbols-rounded'
                                    : 'material-symbols-outlined'
                            "
                            >favorite</icon
                        >
                    </button>
                </div>
            }
        </div>
        <button
            btn
            ripple
            name="add-space"
            class="inverse mt-2 w-full"
            [disabled]="disabled()"
            (click)="changeSpaces()"
        >
            <div class="flex items-center justify-center space-x-2">
                <icon>search</icon>
                <span>{{ 'CALENDAR_EVENT.SPACE_ADD' | translate }}</span>
            </div>
        </button>
    `,
    styles: [``],
    providers: [provideValueAccessor(() => SpaceListFieldComponent)],
    imports: [
        FormsModule,
        IconComponent,
        TranslatePipe,
        AuthenticatedImageDirective,
    ],
})
export class SpaceListFieldComponent
    implements ControlValueAccessor, OnDestroy
{
    private _settings = inject(SettingsService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);

    readonly multiday = input(false);
    /** Shared `name` of the room size radios, unique to each field */
    public readonly radio_name = `space-list-size-${next_id++}`;
    public readonly room_size = signal(4);
    public readonly spaces = signal<Space[]>([]);
    public readonly space_list = this.spaces.asReadonly();
    public readonly disabled = signal(false);
    public _dialog_ref?: DialogRef<unknown, SpaceSelectModalComponent>;

    private _onChange: (_: Space[]) => void;
    private _onTouch: (_: Space[]) => void;
    /**
     * IDs of the user's favourite spaces. A toggle sets it at once, then it
     * follows the setting again when the saved value comes back.
     */
    public readonly favorites = linkedSignal<string[]>(
        () =>
            this._settings.signal<string[]>(
                SETTING_KEYS.FAVORITE_ROOMS,
                EMPTY_FAVS,
                true,
            )() || EMPTY_FAVS,
    );

    public ngOnDestroy() {
        if (this._dialog_ref) this._dialog_ref.close();
    }

    /** Get the region, building and level label for a selected space. */
    public location(space: Space) {
        return this._org.locationWithID(space.zones).label;
    }

    /** Add or edit selected spaces */
    public changeSpaces() {
        this._dialog_ref = this._dialog.open(SpaceSelectModalComponent, {
            data: {
                spaces: this.spaces(),
                options: { capacity: this.room_size() },
                multiday: this.multiday(),
            },
        });
        this._dialog_ref.closed.subscribe(() => {
            this.setValue(this._dialog_ref?.componentInstance?.selected());
            this._dialog_ref = undefined;
        });
    }

    /** Remove the selected space from the list */
    public removeSpace(space: Space) {
        this.setValue(this.spaces().filter((_) => _.id !== space.id));
    }

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: Space[]) {
        const value = new_value || [];
        this.spaces.set(value);
        if (this._onChange) this._onChange(value);
    }

    /* istanbul ignore next */
    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value?: Space[]) {
        this.spaces.set(value || []);
    }

    /* istanbul ignore next */
    public readonly registerOnChange = (fn: (_: Space[]) => void) =>
        (this._onChange = fn);
    /* istanbul ignore next */
    public readonly registerOnTouched = (fn: (_: Space[]) => void) =>
        (this._onTouch = fn);
    public readonly setDisabledState = (s: boolean) => this.disabled.set(s);

    public toggleFavourite(space: Space) {
        if (!space?.id) return;
        const updated = toggleListItem(this.favorites(), space.id);

        // Show the change before the setting is saved
        this.favorites.set(updated);

        // Save to settings in background
        this._settings.saveUserSetting(SETTING_KEYS.FAVORITE_ROOMS, updated);
    }
}
