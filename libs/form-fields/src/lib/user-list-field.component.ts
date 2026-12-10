import {
    Component,
    computed,
    debounced,
    ElementRef,
    inject,
    input,
    model,
    output,
    resource,
    signal,
    viewChild,
} from '@angular/core';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, FormsModule } from '@angular/forms';
import {
    AsyncHandler,
    authority,
    csvToJson,
    currentUser,
    downloadFile,
    i18n,
    notifyError,
    SettingsService,
    unique,
} from '@placeos/common';
import { provideValueAccessor } from '@placeos/common/value-accessor';
import { filter, take } from 'rxjs/operators';

import { CommonModule } from '@angular/common';
import {
    toVisitorInternalOrExternal,
    User,
    type AttendeeFlags,
    type VisitorInternalOrExternal,
} from '@placeos/common';
import { users as users_v7 } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import { openConfirmModal } from 'libs/components/src/lib/confirm-modal.component';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { UserAvatarComponent } from 'libs/components/src/lib/user-avatar.component';
import { searchGuests } from 'libs/users/src/lib/guests.fn';
import { NewUserModalComponent } from 'libs/users/src/lib/new-user-modal.component';
import { searchStaff } from 'libs/users/src/lib/staff.fn';
import { USER_DOMAIN } from 'libs/users/src/lib/user.utilities';
import { escapeHtml } from './escape-html';

function validateEmail(email) {
    const re =
        /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
}

let next_id = 0;

const ACCEPTED_FILE_TYPES = ['text/csv', 'text/plain'];
/** Most external visitors kept in the user's `visitor-invitees` setting */
const MAX_SAVED_VISITORS = 50;
/** Most rows read from an attendee CSV file */
const MAX_CSV_ROWS = 500;
/** Number of attendees listed in the CSV import preview */
const CSV_PREVIEW_COUNT = 5;

/**
 * Whether the file is a CSV file. Check the extension too, as Windows with
 * Excel installed reports `.csv` files as `application/vnd.ms-excel`.
 */
function isCsvFile(file: File) {
    return (
        /\.csv$/i.test(file.name || '') ||
        ACCEPTED_FILE_TYPES.includes(file.type)
    );
}

/** Second-level labels used under country domains, as in `acme.com.au` */
const COUNTRY_SECOND_LEVEL = ['ac', 'co', 'com', 'edu', 'gov', 'net', 'org'];

/**
 * Email domains that count as internal when the setting is not set: the
 * user's email domain and its root domain. For `staff.place.tech` this
 * returns `staff.place.tech` and `place.tech`. Country domains keep three
 * labels, so `staff.acme.com.au` gives `acme.com.au`, not `com.au`.
 */
export function defaultInternalDomains(email = ''): string[] {
    const domain = email.split('@')[1]?.toLowerCase();
    if (!domain) return [];
    const labels = domain.split('.');
    const country_domain =
        labels.length > 2 &&
        labels[labels.length - 1].length === 2 &&
        COUNTRY_SECOND_LEVEL.includes(labels[labels.length - 2]);
    const root = labels.slice(country_domain ? -3 : -2).join('.');
    return unique([domain, root]);
}

/** Whether the email is on one of the domains or one of their subdomains */
export function isInternalEmail(email = '', domains: string[]) {
    const domain = email.split('@')[1]?.toLowerCase() || '';
    return domains.some((item) => {
        // The setting can hold `@place.tech` or `place.tech`
        const internal = `${item}`.toLowerCase().replace(/^[@.]/, '');
        return (
            !!internal &&
            (domain === internal || domain.endsWith(`.${internal}`))
        );
    });
}

@Component({
    selector: 'a-user-list-field',
    template: `
        <div class="mb-4" form-field [attr.disabled]="disabled()">
            <div search>
                <app-form-field class="w-full">
                    <div
                        class="flex min-w-0 flex-1 flex-wrap items-center gap-2 py-2"
                        role="list"
                        [attr.aria-label]="'FORM.USER_SELECTION' | translate"
                    >
                        @for (item of active_list(); track $index) {
                            <span
                                user
                                class="chip"
                                role="listitem"
                                [class.bg-warning]="item.is_external"
                                [class.text-warning-content]="item.is_external"
                                [appTooltip]="item.email"
                            >
                                <span class="chip-text">{{
                                    item.name || item.email
                                }}</span>
                                @if (!disabled()) {
                                    <button
                                        type="button"
                                        remove
                                        class="chip-action"
                                        [attr.aria-label]="
                                            'COMMON.REMOVE_ITEM'
                                                | translate
                                                    : {
                                                          item:
                                                              item.name ||
                                                              item.email,
                                                      }
                                        "
                                        (click)="removeUser($index)"
                                    >
                                        <icon>cancel</icon>
                                    </button>
                                }
                            </span>
                        }
                        <input
                            #search_field
                            class="chip-input"
                            [placeholder]="
                                'FORM.USER_LIST_PLACEHOLDER' | translate
                            "
                            name="user_email"
                            [ngModel]="search()"
                            (ngModelChange)="updateSearch($event)"
                            [disabled]="disabled()"
                            [appAutocomplete]="auto"
                            (keydown)="onKeydown($event, search_field)"
                        />
                    </div>
                    @if (loading()) {
                        <app-spinner diameter="24" suffix></app-spinner>
                    }
                </app-form-field>
                <app-autocomplete
                    #auto="appAutocomplete"
                    (optionSelected)="onOptionSelected($event.value)"
                >
                    @if (search_valid_email()) {
                        <!--
                            The email is the option value. Picking an option writes its
                            value to the input, so the search text is gone by the time
                            a click handler would run
                        -->
                        <app-option [value]="search()">
                            {{
                                'FORM.USER_LIST_ADD_EXTERNAL'
                                    | translate: { email: search() }
                            }}
                        </app-option>
                    }
                    @for (user of user_list(); track user) {
                        <app-option [value]="user" class="leading-tight">
                            <div class="flex items-center space-x-2">
                                <a-user-avatar class="-ml-2" [user]="user" />
                                <div class="leading-tight">
                                    <div>{{ user.name }}</div>
                                    <div class="text-xs opacity-30">
                                        {{ user.email }}
                                        @if (
                                            user.username &&
                                            user.username !== user.email
                                        ) {
                                            (<span class="truncate">{{
                                                user.username
                                            }}</span
                                            >)
                                        }
                                    </div>
                                </div>
                            </div>
                        </app-option>
                    }
                </app-autocomplete>
            </div>
            @if (!hide_actions()) {
                <div class="-mt-4 flex items-center space-x-2" actions>
                    <button
                        btn
                        ripple
                        type="button"
                        name="new-contact"
                        class="inverse flex-1 sm:flex-none"
                        [disabled]="disabled()"
                        (click)="openNewUserModal()"
                    >
                        <div class="flex items-center justify-center">
                            <span class="hidden sm:inline">
                                {{ 'FORM.USER_BTN_ADD_EXTERNAL' | translate }}
                            </span>
                            <span class="inline sm:hidden">
                                {{
                                    'FORM.USER_BTN_ADD_EXTERNAL_SIMPLE'
                                        | translate
                                }}
                            </span>
                        </div>
                    </button>
                    <!--
                        The button is the control. The file input on top takes mouse clicks
                        and dropped files, and the button opens it for keyboard users
                    -->
                    <button
                        btn
                        ripple
                        type="button"
                        name="upload-csv"
                        class="inverse relative flex-1 sm:flex-none"
                        [disabled]="disabled()"
                        (click)="
                            $event.target !== file_input
                                ? file_input.click()
                                : undefined
                        "
                    >
                        <div class="flex items-center justify-center">
                            <span class="hidden sm:inline">
                                {{ 'FORM.USER_BTN_UPLOAD' | translate }}
                            </span>
                            <span class="inline sm:hidden">
                                {{ 'FORM.USER_BTN_UPLOAD_SIMPLE' | translate }}
                            </span>
                        </div>
                        <input
                            #file_input
                            tabindex="-1"
                            aria-hidden="true"
                            class="absolute inset-0 opacity-0"
                            type="file"
                            accept=".csv,text/csv"
                            [disabled]="disabled()"
                            (change)="addUsersFromFile($event)"
                        />
                    </button>
                    <button
                        btn
                        ripple
                        type="button"
                        name="download-template"
                        class="inverse flex-1 sm:flex-none"
                        [disabled]="disabled()"
                        (click)="downloadCSVTemplate(); download.emit()"
                    >
                        <div class="flex items-center justify-center">
                            <span class="hidden sm:inline">
                                {{ 'FORM.USER_BTN_TEMPLATE' | translate }}
                            </span>
                            <span class="inline sm:hidden">
                                {{
                                    'FORM.USER_BTN_TEMPLATE_SIMPLE' | translate
                                }}
                            </span>
                        </div>
                    </button>
                    <ng-content />
                </div>
            }
            @if (show_international() && active_list().length) {
                <div class="mt-2 flex flex-col">
                    <label>{{
                        'BOOKINGS.INTERNATIONAL_VISITORS' | translate
                    }}</label>
                    <div class="flex flex-wrap gap-x-4 gap-y-2">
                        @for (
                            item of active_list();
                            track item.id || item.email
                        ) {
                            <label class="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    [ngModel]="getAttendeeInternational(item)"
                                    (ngModelChange)="
                                        setAttendeeInternational(item, $event)
                                    "
                                    [ngModelOptions]="{
                                        standalone: true,
                                    }"
                                    [disabled]="disabled()"
                                />
                                {{ item.name || item.email }}
                            </label>
                        }
                    </div>
                </div>
            }
            @if (show_internal_or_external() && active_list().length) {
                <div class="mt-2 flex flex-col">
                    <label>{{
                        'BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL' | translate
                    }}</label>
                    <div class="flex flex-col gap-y-2">
                        @for (
                            item of active_list();
                            track item.id || item.email
                        ) {
                            <div class="flex flex-wrap items-center gap-x-4">
                                <span>{{ item.name || item.email }}</span>
                                <div
                                    role="radiogroup"
                                    class="flex items-center gap-4"
                                    [attr.aria-label]="
                                        'BOOKINGS.VISITOR_INTERNAL_OR_EXTERNAL'
                                            | translate
                                    "
                                >
                                    <label class="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            [name]="radio_name + '-' + $index"
                                            [attr.name]="
                                                radio_name + '-' + $index
                                            "
                                            value="internal"
                                            [ngModel]="getAttendeeType(item)"
                                            (ngModelChange)="
                                                setAttendeeType(item, $event)
                                            "
                                            [ngModelOptions]="{
                                                standalone: true,
                                            }"
                                            [disabled]="disabled()"
                                        />
                                        {{ 'COMMON.TYPE_INTERNAL' | translate }}
                                    </label>
                                    <label class="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            [name]="radio_name + '-' + $index"
                                            [attr.name]="
                                                radio_name + '-' + $index
                                            "
                                            value="external"
                                            [ngModel]="getAttendeeType(item)"
                                            (ngModelChange)="
                                                setAttendeeType(item, $event)
                                            "
                                            [ngModelOptions]="{
                                                standalone: true,
                                            }"
                                            [disabled]="disabled()"
                                        />
                                        {{ 'COMMON.TYPE_EXTERNAL' | translate }}
                                    </label>
                                </div>
                            </div>
                        }
                    </div>
                </div>
            }
        </div>
    `,
    styles: [``],
    providers: [provideValueAccessor(() => UserListFieldComponent)],
    imports: [
        CommonModule,
        FormFieldComponent,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        SpinnerComponent,
        FormsModule,
        TranslatePipe,
        IconComponent,
        TooltipDirective,
        UserAvatarComponent,
    ],
})
export class UserListFieldComponent
    extends AsyncHandler
    implements ControlValueAccessor
{
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);

    public readonly time = input(Date.now());
    /** Whether form field is disabled */
    public readonly disabled = model<boolean>(undefined);
    /** Number of characters needed before a search will start */
    public readonly limit = input(3);
    /** Whether guests should also show when searching for users */
    public readonly guests = input(false);
    /** Whether guests should also show when searching for users */
    public readonly guests_only = input(false);
    /** Whether optional actions should be shown */
    public readonly hide_actions = input(false);
    /**
     * Whether each selected user can be flagged as international and marked
     * internal or external. Values are stored on the user's `extension_data`.
     */
    public readonly flags = input(false);
    /** Whether as custom template will be provided outside the component */
    public readonly custom_template = input(false);
    /** Emitter for action to make a new user */
    public readonly new_user = output<void>();
    /** Whether user should download the CSV template */
    public readonly download = output<void>();

    /** Keys that add the typed email as a user */
    private readonly _separators = ['Enter', ','];
    /** Start of the `name` of the internal/external radios of each user */
    public readonly radio_name = `user-list-type-${next_id++}`;

    public readonly search = signal('');

    private readonly _search_el =
        viewChild<ElementRef<HTMLInputElement>>('search_field');
    private readonly _autocomplete = viewChild(AutocompleteTriggerDirective);
    private readonly _use_basic_user_search = this._settings.signal(
        'basic_user_search',
        false,
    );
    private readonly _allow_international = this._settings.signal(
        'events.allow_international',
        false,
    );
    private readonly _allow_internal_or_external = this._settings.signal(
        'events.allow_attendee_internal_or_external',
        false,
    );

    /** Whether the per-user international checkbox block should show */
    public readonly show_international = computed(
        () => this.flags() && !!this._allow_international(),
    );
    /** Whether the per-user internal/external radio block should show */
    public readonly show_internal_or_external = computed(
        () => this.flags() && !!this._allow_internal_or_external(),
    );

    private async searchStaff(
        q: string,
        signal?: AbortSignal,
    ): Promise<User[]> {
        // Preserve the shared attendee search, including directory guests,
        // independently of staff/host directory restrictions.
        return this._use_basic_user_search()
            ? users_v7
                  .query({ q, authority_id: authority()?.id }, { signal })
                  .then(orThrowPage)
                  .then((_) => _.data.map((u) => new User(u)))
            : searchStaff(q, { signal, exclude_guests: false });
    }

    private readonly _debounced_search = debounced(this.search, 300);
    private readonly _user_search = resource({
        params: () => ({ q: this._debounced_search.value() }),
        loader: async ({ params: { q }, abortSignal }): Promise<User[]> => {
            if (!q || q.length < this.limit()) return [];
            try {
                if (!this.guests())
                    return await this.searchStaff(q, abortSignal);
                const [staff_results, guests] = await Promise.all([
                    this.searchStaff(q, abortSignal),
                    searchGuests(q, { signal: abortSignal }),
                ]);
                const staff = this.guests_only() ? [] : staff_results;
                const visitors_list = [];
                const visitors = this._settings.get('visitor-invitees') || [];
                const search = q.toLowerCase();
                for (const item of visitors) {
                    if (typeof item !== 'string') continue;
                    const [email, name, company, international] =
                        item.split('|');
                    const text = `${email} ${name}`.toLowerCase();
                    if (!text.includes(search)) continue;
                    visitors_list.push({
                        email,
                        name,
                        company,
                        international: international === '1',
                    });
                }
                return unique(
                    staff.concat(guests).concat(visitors_list),
                    'email',
                );
            } catch {
                return [];
            }
        },
    });
    /** User list to display */
    public readonly user_list = computed(() =>
        [...(this._user_search.value() ?? [])].sort((a, b) =>
            (a.name || '').localeCompare(b.name || ''),
        ),
    );
    /** Whether user list is loading */
    public readonly loading = computed(() => this._user_search.isLoading());
    /** List of active selected users on the list */
    public readonly active_list = signal<User[]>([]);

    /** Form control on change handler */
    private _onChange: (_: User[]) => void;
    /** Form control on touch handler */
    private _onTouch: (_: User[]) => void;

    public readonly search_valid_email = computed(() =>
        validateEmail(this.search()),
    );

    constructor() {
        super();
    }

    /** Update the search text. The search request is debounced */
    public updateSearch(new_value = '') {
        this.search.set(new_value);
    }

    /**
     * Add the typed email as a user on a separator key. Ignored while an
     * option is highlighted, as the key picks the option instead.
     */
    public onKeydown(event: KeyboardEvent, input: HTMLInputElement) {
        if (!this._separators.includes(event.key)) return;
        if (event.defaultPrevented || this._autocomplete()?.active_id()) {
            return;
        }
        if (!input.value.trim()) return;
        event.preventDefault();
        this.addUserFromEmail(input.value.trim());
    }

    public addUserFromEmail(email = '') {
        if (!email) email = this.search();
        if (!validateEmail(email)) return;
        const user = new User({ id: email, email, name: email.split('@')[0] });
        this.addUser(user);
        const { name, organisation } = user;
        const visitor_details = `${email}|${name}|${organisation}|0`;
        const old_visitors: string[] =
            this._settings.get('visitor-invitees') || [];
        this._settings.saveUserSetting(
            'visitor-invitees',
            [
                ...old_visitors.filter(
                    (_) =>
                        typeof _ === 'string' &&
                        _.split('|')[0].toLowerCase() !== email.toLowerCase(),
                ),
                visitor_details,
            ].slice(-MAX_SAVED_VISITORS),
        );
        this.timeout(
            'clear_search',
            () => {
                this.search.set('');
                this._search_el().nativeElement.value = '';
            },
            100,
        );
    }

    /**
     * Add user to the user list
     * @param user
     */
    public addUser(user: User) {
        this.addUsers([user]);
    }

    /**
     * Add users to the user list. A user that is already in the list is
     * replaced. The form value changes once for the whole list.
     * A user keeps its `visit_expected` value. It is `true` when not set.
     */
    public addUsers(users: User[]) {
        let list = this.active_list();
        for (const user of users) {
            const user_id = user.id || user.email;
            list = [
                ...list.filter((_) => (_.id || _.email) !== user_id),
                new User({
                    ...user,
                    id: user.id || user.email,
                    visit_expected: user.visit_expected ?? true,
                }),
            ];
        }
        this.setValue(list);
        this.timeout(
            'clear_search',
            () => {
                this.search.set('');
                this._search_el().nativeElement.value = '';
            },
            100,
        );
    }

    /**
     * Remove the user at the given position in the list.
     *
     * Removal is positional rather than identity based. Visitor lists are built
     * from booking data where `id`/`email` can be blank or shared between
     * entries, and an identity filter then drops every matching row instead of
     * the one the user clicked. (PPT-2634)
     * @param index Index of the user in `active_list`
     */
    public removeUser(index: number) {
        const list = [...this.active_list()];
        if (index < 0 || index >= list.length) return;
        list.splice(index, 1);
        this.setValue(list);
    }

    /** Whether the given user is flagged as an international visitor */
    public getAttendeeInternational(item: User): boolean {
        return !!item?.extension_data?.international;
    }

    /** Internal/external type of the given user. Defaults to `internal` */
    public getAttendeeType(item: User): VisitorInternalOrExternal {
        return toVisitorInternalOrExternal(
            item?.extension_data?.visitor_internal_or_external,
        );
    }

    /** Flag the given user as international, or not */
    public setAttendeeInternational(item: User, international: boolean) {
        this._setAttendeeFlags(item, { international: !!international });
    }

    /** Set the internal/external type of the given user */
    public setAttendeeType(item: User, type: VisitorInternalOrExternal) {
        this._setAttendeeFlags(item, {
            visitor_internal_or_external: toVisitorInternalOrExternal(type),
        });
    }

    /**
     * Replace the user with a copy that holds the new flags, and emit the
     * updated list. The user is copied, not changed, because it can be shared
     * with a cached event, and a cancelled edit must not change that event.
     */
    private _setAttendeeFlags(item: User, flags: AttendeeFlags) {
        if (!item) return;
        this.setValue(
            this.active_list().map((user) =>
                user === item
                    ? new User({
                          ...user,
                          extension_data: { ...user.extension_data, ...flags },
                      })
                    : user,
            ),
        );
    }

    /**
     * Load CSV file and populate the user list with the contents
     * @param event File input field event
     */
    public addUsersFromFile(event) {
        /* istanbul ignore else */
        if (event.target) {
            const file: File = event.target.files[0];
            /* istanbul ignore else */
            if (file) {
                if (!isCsvFile(file)) {
                    notifyError(i18n('FORM.USER_CSV_ONLY'));
                    return;
                }
                const reader = new FileReader();
                reader.readAsText(file, 'UTF-8');
                reader.addEventListener('load', (evt) => {
                    this.processCsvData(
                        (evt.srcElement as any).result,
                        file.name,
                    );
                    event.target.value = '';
                });
                reader.addEventListener('error', (_) =>
                    notifyError(i18n('FORM.FILE_READ_ERROR')),
                );
            }
        }
    }

    /**
     * Read users from CSV data, then add them after the user confirms a
     * preview. Only the first `MAX_CSV_ROWS` rows are read.
     * @param data CSV data
     * @param file_name Name of the file, for the preview
     */
    private async processCsvData(data: string, file_name = '') {
        // Skip blank rows, such as the one a trailing newline makes
        const rows = (csvToJson(data || '') || []).filter((row) =>
            Object.values(row).some((value) => value !== '' && value != null),
        );
        if (!rows.length) {
            notifyError(i18n('FORM.USER_CSV_EMPTY', { name: file_name }));
            return;
        }
        const list = rows.slice(0, MAX_CSV_ROWS);
        const id = currentUser()?.staff_id || 'unknown';
        const users: User[] = [];
        for (const el of list) {
            el.name =
                el.name ||
                [el.first_name, el.last_name].filter((_) => !!_).join(' ');
            const display = (
                el.name || `${Math.floor(Math.random() * 9999_9999)}`
            )
                .split(' ')
                .join('_')
                .toLowerCase();
            /* istanbul ignore else */
            if (!el.email) {
                // USER_DOMAIN can start with `@`
                const domain = USER_DOMAIN.replace(/^@/, '');
                el.email = `${display}+${id}@guest.${domain}`;
            }
            const internal_domains: string[] =
                this._settings.get('app.bookings.internal_emails') ||
                defaultInternalDomains(currentUser()?.email);
            el.visit_expected =
                el.visit_expected ??
                !isInternalEmail(el.email, internal_domains);

            /** Convert phone to string. PWCME-544 */
            el.phone = el.phone == null ? '' : `${el.phone}`;

            users.push(new User(el));
        }
        const confirmed = await this.confirmCsvImport(
            users,
            file_name,
            rows.length > list.length,
        );
        if (confirmed) this.addUsers(users);
    }

    /**
     * Show the users read from a CSV file, and return whether the user wants
     * to add them
     * @param users Users read from the file
     * @param file_name Name of the file
     * @param limited Whether rows after `MAX_CSV_ROWS` were left out
     */
    public async confirmCsvImport(
        users: User[],
        file_name: string,
        limited: boolean,
    ) {
        const shown = users
            .slice(0, CSV_PREVIEW_COUNT)
            .map(
                (user) =>
                    `<li>${escapeHtml(user.name)} (${escapeHtml(user.email)})</li>`,
            )
            .join('');
        const more = users.length - CSV_PREVIEW_COUNT;
        const content = [
            `<p>${escapeHtml(
                i18n('FORM.USER_CSV_PREVIEW', {
                    count: users.length,
                    name: file_name,
                }),
            )}</p>`,
            `<ul class="my-2 text-left">${shown}</ul>`,
            more > 0
                ? `<p>${escapeHtml(i18n('FORM.USER_CSV_PREVIEW_MORE', { count: more }))}</p>`
                : '',
            limited
                ? `<p>${escapeHtml(i18n('FORM.USER_CSV_ROW_LIMIT', { count: MAX_CSV_ROWS }))}</p>`
                : '',
        ].join('');
        const result = await openConfirmModal(
            {
                title: i18n('FORM.USER_CSV_PREVIEW_TITLE'),
                content,
                icon: { content: 'upload_file' },
            },
            this._dialog,
        );
        result.close?.();
        return result.reason === 'done';
    }

    /* istanbul ignore next */
    /** Download template CSV file */
    public downloadCSVTemplate() {
        if (this.custom_template()) return;
        const template = `Organisation,First Name,Last Name,Email,Phone,Assistance Required,Visit Expected\nFake Org,John,Smith,john.smith@example.com,01234567898,false,true`;
        downloadFile('template.csv', template);
    }

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: User[]): void {
        this.active_list.set(new_value || []);
        if (this._onChange) {
            this._onChange(new_value || []);
        }
    }

    /* istanbul ignore next */
    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: User[]) {
        this.active_list.set(value || []);
    }

    public setDisabledState(disabled: boolean) {
        this.disabled.set(disabled);
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function that is called when the control's value changes in the UI.
     * @param fn The callback function to register
     */
    public registerOnChange(fn: (_: User[]) => void): void {
        this._onChange = fn;
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function is called by the forms API on initialization to update the form model on blur.
     * @param fn The callback function to register
     */
    public registerOnTouched(fn: (_: User[]) => void): void {
        this._onTouch = fn;
    }

    /** Add the picked user, or the typed email of an external user */
    public onOptionSelected(value: unknown) {
        if (typeof value === 'string') {
            if (value) this.addUserFromEmail(value);
        } else if (value && typeof value === 'object' && 'email' in value) {
            // An item of `user_list`
            this.addUser(value as User);
        }
    }

    public displayFn(item): string {
        return item?.name || '';
    }

    /**
     * Open modal to add or update user details
     */
    public openNewUserModal(user: User = new User()) {
        const ref = this._dialog.open<unknown, unknown, NewUserModalComponent>(
            NewUserModalComponent,
            {
                width: 'auto',
                height: 'auto',
                data: { user },
            },
        );
        const event = ref.componentInstance?.event;
        if (!event) return;
        outputToObservable(event)
            // The output completes without an event when the modal closes
            .pipe(
                filter((_) => _.reason === 'done'),
                take(1),
            )
            .subscribe((event) => {
                this.addUser(event.metadata);
                ref.close();
            });
    }
}
