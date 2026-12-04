import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    debounced,
    ElementRef,
    input,
    model,
    resource,
    signal,
    viewChild,
} from '@angular/core';
import { ControlValueAccessor, FormsModule } from '@angular/forms';
import {
    AsyncHandler,
    authority,
    EMPTY_USER,
    settingSignal,
    User,
} from '@placeos/common';
import { provideValueAccessor } from '@placeos/common/value-accessor';
import { users } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';

import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { UserAvatarComponent } from 'libs/components/src/lib/user-avatar.component';
import { VirtualKeyboardComponent } from 'libs/components/src/lib/virtual-keyboard.component';
import { searchGuests } from 'libs/users/src/lib/guests.fn';
import { searchStaff } from 'libs/users/src/lib/staff.fn';

@Component({
    selector: 'a-user-search-field',
    template: `
        <div class="flex w-full space-x-2">
            <app-form-field
                class="w-1/2 flex-1"
                [class.no-subscript]="!error() && !selected_user()"
            >
                <div
                    prefix
                    class="mr-2 -ml-1 flex h-8 w-8 items-center justify-center"
                >
                    @if (selected_user(); as user) {
                        <a-user-avatar [user]="user" />
                    } @else {
                        <icon
                            class="block flex w-6 items-center justify-center text-2xl"
                            >search</icon
                        >
                    }
                </div>
                <input
                    #input
                    keyboard
                    [attr.autocomplete]="autocomplete()"
                    [ngModel]="search_text()"
                    (ngModelChange)="search_term.set($event)"
                    [disabled]="disabled()"
                    [appAutocomplete]="auto"
                    [placeholder]="placeholder() | translate"
                    [attr.aria-labelledby]="labelled_by() || null"
                    (focus)="selectInputText()"
                    (blur)="resetTerm()"
                />
                @if (loading()) {
                    <app-spinner suffix diameter="24"></app-spinner>
                }
                <app-autocomplete
                    #auto="appAutocomplete"
                    [displayWith]="displayFn"
                    (optionSelected)="selectOption($event.value)"
                >
                    @let user_list = search_results();
                    @let term = search_term();
                    @for (user of user_list; track $index) {
                        <app-option [value]="user">
                            <div class="flex items-center space-x-2">
                                <a-user-avatar class="-ml-2" [user]="user" />
                                <div class="leading-tight">
                                    <div>{{ user.name }}</div>
                                    <div class="text-xs opacity-30">
                                        {{ user.email }}
                                    </div>
                                </div>
                            </div>
                        </app-option>
                    }
                    @if (term && allow_externals() && isValidEmail(term)) {
                        <!--
                            A string value marks the typed email option. Keep focus in the
                            input on mousedown: blur resets the term, which removes this option
                            before its click
                        -->
                        <app-option
                            [value]="term"
                            (mousedown)="$event.preventDefault()"
                        >
                            {{
                                'FORM.USER_SET_EXTERNAL'
                                    | translate: { name: term }
                            }}
                        </app-option>
                    }
                    @if (
                        !user_list?.length &&
                        (search_term() || error()) &&
                        !disable_search()
                    ) {
                        <app-option disabled>
                            {{ (term ? 'FORM.USER_EMPTY' : '') | translate }}
                            {{ error() }}
                        </app-option>
                    }
                </app-autocomplete>
                <div error>{{ error() }}</div>
            </app-form-field>
            @if (clear()) {
                <button
                    icon
                    ripple
                    class="border-secondary text-secondary h-12 w-12 rounded-sm border"
                    (click)="clearUser()"
                    [attr.aria-label]="'COMMON.CLEAR' | translate"
                >
                    <icon>person_cancel</icon>
                </button>
            }
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
            }
            icon {
                top: 0.15em;
                left: -0.15em;
            }
        `,
    ],
    providers: [provideValueAccessor(() => UserSearchFieldComponent)],
    imports: [
        CommonModule,
        FormsModule,
        FormFieldComponent,
        SpinnerComponent,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        IconComponent,
        TranslatePipe,
        UserAvatarComponent,
        VirtualKeyboardComponent,
    ],
})
export class UserSearchFieldComponent
    extends AsyncHandler
    implements ControlValueAccessor
{
    /** Native browser autocomplete mode for the search input. */
    public readonly autocomplete = input<string>();
    /** Same default as the apps' settings and the user list field */
    private use_basic_search = settingSignal('basic_user_search', false);

    public readonly search_term = signal<string>('');
    public readonly loading = computed(() => this._search.isLoading());
    public readonly user = signal<User | null>(null);
    /**
     * Text of the input. The term holds the picked user after a pick, and
     * the input shows the name of that user.
     */
    public readonly search_text = computed(() => {
        const term = this.search_term() as string | User | null;
        return term && typeof term !== 'string' ? this.displayFn(term) : term;
    });
    public readonly selected_user = computed<User | null>(() => {
        const term = this.search_term() as string | User;
        return term &&
            typeof term !== 'string' &&
            term.email !== EMPTY_USER.email
            ? term
            : null;
    });

    /** Whether form field is disabled */
    public readonly disabled = model<boolean>(undefined);
    /** Placeholder text to display */
    public readonly placeholder = input<string>('FORM.USER_SEARCH');
    /**
     * ID of the visible label of the field. The search input gets its name
     * from it, not from the placeholder, which goes away when the user types
     */
    public readonly labelled_by = input<string>('');
    /** Limit available options to these */
    public readonly options = input<User[]>(undefined);
    /** Whether guests should also show when searching for users */
    public readonly guests = input<boolean>(undefined);
    /** Whether only guests should show when searching for users */
    public readonly guests_only = input<boolean>(false);
    /** Whether directory search should be disabled */
    public readonly disable_search = input<boolean>(false);
    /** Whether to show clear button */
    public readonly clear = input<boolean>(false);
    /** Message to display when no user matches have been found */
    public readonly error = input('');
    /** Whether to allow selecting an external user from a typed email address */
    public readonly allow_externals = input<boolean>(false);
    /** Function for querying the user list */
    public readonly query_fn = input<
        (_: string, signal?: AbortSignal) => Promise<User[]>
    >(async (q, signal) => {
        const guest_query = () =>
            searchGuests(q, { signal }).catch(() => [] as User[]);
        if (this.guests_only()) return guest_query();
        const staff = this.use_basic_search()
            ? await users
                  .query(
                      {
                          q,
                          // No `fields`: the response schema needs all the
                          // required fields of a user
                          authority_id: authority()?.id,
                      },
                      { signal },
                  )
                  .then(orThrowPage)
                  .then((_) => _.data.map((u) => new User(u)))
                  .catch(() => [] as User[])
            : await searchStaff(q, { signal }).catch(() => [] as User[]);
        if (!this.guests()) return staff;
        return [...staff, ...(await guest_query())];
    });

    private readonly _debounced_term = debounced(this.search_term, 300);
    private readonly _search = resource({
        params: () => ({ term: this._debounced_term.value() }),
        loader: async ({ params: { term }, abortSignal }): Promise<User[]> => {
            if (term && typeof term !== 'string') {
                const user = term as User;
                return user.email === EMPTY_USER.email ? [] : [user];
            }
            const selected = this.user();
            if (selected && term === selected.name) return [selected];
            if (this.disable_search()) return [];
            const s = `${term || ''}`.toLowerCase();
            if (this.options()?.length) {
                return this.options().filter(
                    (_) =>
                        _.email !== EMPTY_USER.email &&
                        (_.name?.toLowerCase().includes(s) ||
                            _.email?.toLowerCase().includes(s)),
                );
            }
            if (s.length <= 2) return [];
            const list = await this.query_fn()(s, abortSignal).catch(
                () => [] as User[],
            );
            return list
                .filter((_) => !!_ && _.email !== EMPTY_USER.email)
                .sort((a, b) =>
                    (a.name?.toLowerCase() || '').localeCompare(
                        b.name?.toLowerCase(),
                    ),
                );
        },
    });
    public readonly search_results = computed(() => this._search.value() ?? []);

    private _onChange: (_: User) => void;
    private _onTouch: (_: User) => void;
    public readonly registerOnChange = (fn) => (this._onChange = fn);
    public readonly registerOnTouched = (fn) => (this._onTouch = fn);
    public readonly setDisabledState = (s) => this.disabled.set(s);

    /** Number of the latest selection, so older user detail requests are ignored */
    private _selection_count = 0;

    private readonly _input_el = viewChild('input', { read: ElementRef });
    private readonly _autocomplete_trigger = viewChild(
        AutocompleteTriggerDirective,
    );

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: User | string, email?: string): void {
        const selection = ++this._selection_count;
        const value =
            typeof new_value === 'string'
                ? new User({ name: new_value, email })
                : new_value;
        this._onChange ? this._onChange(value) : null;
        this._onTouch ? this._onTouch(value) : null;
        this.user.set(value);
        this.search_term.set(value as any);
        if (
            typeof new_value !== 'string' &&
            !this.use_basic_search() &&
            (value?.id || value?.email)
        ) {
            users
                .show({ id: value.email || value.id })
                .then(orThrow)
                .then((details) => {
                    if (!details || selection !== this._selection_count) return;
                    const updated = new User({
                        ...value,
                        ...new User(details),
                    });
                    this._onChange ? this._onChange(updated) : null;
                    this.user.set(updated);
                    this.search_term.set(updated as any);
                })
                .catch(() => value);
        }
    }

    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: User) {
        this._selection_count++;
        this.user.set(value);
        this.resetTerm();
    }

    public displayFn(user: User): string {
        return user && user.email !== EMPTY_USER.email && user.name
            ? user.name
            : '';
    }

    /** Check if a string is a valid email address */
    public isValidEmail(value: string): boolean {
        const re =
            /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(value);
    }

    /**
     * Set the value from a typed email address
     * @param email Email address to create a user from
     */
    public setValueFromEmail(email: string): void {
        const name = email.split('@')[0];
        this.setValue(name, email);
        this.dismissAutocomplete();
    }

    /** Set the value from a picked option. A string is a typed email address */
    public selectOption(value: User | string) {
        if (typeof value === 'string') this.setValueFromEmail(value);
        else this.setValue(value);
    }

    public clearUser() {
        this._selection_count++;
        this.user.set(null);
        this._onChange ? this._onChange(null) : null;
        this._onTouch ? this._onTouch(null) : null;
        this.resetTerm();
    }

    public blurInput() {
        this._input_el()?.nativeElement?.blur();
    }

    public selectInputText() {
        setTimeout(() => this._input_el()?.nativeElement?.select());
    }

    public dismissAutocomplete() {
        setTimeout(() => {
            this._autocomplete_trigger()?.close();
            this.blurInput();
        });
    }

    public resetTerm() {
        this.search_term.set(this.user() as any);
        const input = this._input_el()?.nativeElement;
        if (input) input.value = this.displayFn(this.user());
    }
}
