import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BookingFormService } from '@placeos/bookings';
import {
    Booking,
    i18n,
    notifyError,
    notifySuccess,
    settingSignal,
    User,
} from '@placeos/common';
import {
    IconComponent,
    openConfirmModal,
    TranslatePipe,
    UserAvatarComponent,
} from '@placeos/components';
import { EventFormService } from '@placeos/events';
import { LandingStateService } from '../landing/landing-state.service';
import { TeamScheduleService } from '../team-schedule/team-schedule.service';
import { AddColleaguesModalComponent } from './add-colleagues-modal.component';
import { landingFeatures } from './landing-features';

@Component({
    selector: 'landing-colleagues-new',
    template: `
        <div class="border-base-300 bg-base-100 rounded-lg border p-4">
            @let contact_list = contacts();
            <div class="mb-2 flex items-center justify-between">
                <h3 class="text-lg font-medium">
                    {{ 'APP.WORKPLACE.COLLEAGUES' | translate }}
                </h3>
                <div class="rounded px-2 py-1 text-xs opacity-60">
                    @if (selected_users().length > 0) {
                        <span>{{
                            'COMMON.SELECTED_COUNT'
                                | translate: { count: selected_users().length }
                        }}</span>
                        •
                    }
                    <span>{{
                        'APP.WORKPLACE.COLLEAGUES_COUNT'
                            | translate
                                : {
                                      count: contact_list?.length,
                                  }
                                : contact_list?.length
                    }}</span>
                </div>
            </div>
            @if (selected_users().length > 0) {
                <div class="mt-2 flex space-x-2">
                    @if (can_book_group_desk()) {
                        <button
                            btn
                            ripple
                            name="book-desk-selected"
                            class="flex-1 space-x-2 text-sm"
                            (click)="bookDeskWithSelected()"
                        >
                            <icon class="text-lg">desk</icon>
                            <span>{{
                                'APP.WORKPLACE.COLLEAGUES_BOOK_DESK' | translate
                            }}</span>
                        </button>
                    }
                    @if (features().includes('spaces')) {
                        <button
                            btn
                            ripple
                            name="book-room-selected"
                            class="flex-1 space-x-2 text-sm"
                            (click)="bookMeetingWithSelected()"
                        >
                            <icon class="text-lg">event</icon>
                            <span>{{
                                'APP.WORKPLACE.COLLEAGUES_BOOK_ROOM' | translate
                            }}</span>
                        </button>
                    }
                </div>
            }
            @if (contact_list?.length) {
                <div class="mt-2 flex w-full flex-col space-y-2">
                    @for (user of contact_list; track user) {
                        <div
                            class="border-base-300 relative flex items-center space-x-2 overflow-hidden rounded border p-2"
                            [class.border-secondary]="isSelected(user)"
                        >
                            <input
                                type="checkbox"
                                [attr.aria-label]="user.name"
                                [checked]="isSelected(user)"
                                (change)="toggleSelection(user)"
                                (click)="$event.stopPropagation()"
                            />
                            <a-user-avatar [user]="user" />
                            <div
                                class="flex w-16 flex-1 flex-col leading-tight"
                            >
                                <div class="truncate">{{ user.name }}</div>
                                <a
                                    [href]="'mailto:' + user.email"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="truncate text-xs underline opacity-60"
                                    >{{ user.email }}</a
                                >
                            </div>
                            <button
                                icon
                                ripple
                                [cdkMenuTriggerFor]="menu"
                                [attr.aria-label]="
                                    'APP.WORKPLACE.COLLEAGUE_OPTIONS'
                                        | translate: { name: user.name }
                                "
                            >
                                <icon>more_vert</icon>
                            </button>
                            <ng-template #menu
                                ><div cdkMenu>
                                    @if (features().includes('spaces')) {
                                        <button
                                            cdkMenuItem
                                            (click)="bookMeeting(user)"
                                        >
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <icon class="text-2xl"
                                                    >event</icon
                                                >
                                                <div>
                                                    {{
                                                        'APP.WORKPLACE.COLLEAGUES_BOOK_MEETING'
                                                            | translate
                                                    }}
                                                </div>
                                            </div>
                                        </button>
                                    }
                                    @if (has_team_schedule()) {
                                        <button
                                            cdkMenuItem
                                            (click)="toggleFavorite(user)"
                                        >
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <icon class="text-2xl">{{
                                                    isFavorite(user)
                                                        ? 'star'
                                                        : 'star_outline'
                                                }}</icon>
                                                <div>
                                                    {{
                                                        (isFavorite(user)
                                                            ? 'APP.WORKPLACE.COLLEAGUES_REMOVE_FAVORITE'
                                                            : 'APP.WORKPLACE.COLLEAGUES_ADD_FAVORITE'
                                                        ) | translate
                                                    }}
                                                </div>
                                            </div>
                                        </button>
                                        <button
                                            cdkMenuItem
                                            (click)="toggleTeamMember(user)"
                                        >
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <icon class="text-2xl">{{
                                                    isTeamMember(user)
                                                        ? 'group_remove'
                                                        : 'group_add'
                                                }}</icon>
                                                <div>
                                                    {{
                                                        (isTeamMember(user)
                                                            ? 'APP.WORKPLACE.COLLEAGUES_REMOVE_TEAM'
                                                            : 'APP.WORKPLACE.COLLEAGUES_ADD_TEAM'
                                                        ) | translate
                                                    }}
                                                </div>
                                            </div>
                                        </button>
                                    }
                                    <button
                                        cdkMenuItem
                                        (click)="removeColleague(user)"
                                    >
                                        <div
                                            class="flex items-center space-x-2"
                                        >
                                            <icon class="text-error text-2xl"
                                                >person_remove</icon
                                            >
                                            <div>
                                                {{
                                                    'APP.WORKPLACE.COLLEAGUE_REMOVE'
                                                        | translate
                                                }}
                                            </div>
                                        </div>
                                    </button>
                                </div></ng-template
                            >
                            @if (isSelected(user)) {
                                <!-- Tint only. It covers the row, so it must
                                     let clicks through to the checkbox -->
                                <div
                                    class="bg-secondary pointer-events-none absolute inset-0 !m-0 opacity-10"
                                ></div>
                            }
                        </div>
                    }
                </div>
            } @else {
                <div
                    class="bg-base-200 flex h-48 w-full flex-col items-center justify-center space-y-2 rounded-xl p-8"
                >
                    <img src="assets/icons/no-contacts.svg" alt="" />
                    <p class="text-center text-sm opacity-60">
                        {{ 'APP.WORKPLACE.COLLEAGUES_EMPTY' | translate }}
                    </p>
                </div>
            }
            <button
                btn
                ripple
                class="mt-4 w-full"
                (click)="openAddColleaguesModal()"
            >
                <icon class="text-xl">person_add</icon>
                <div>{{ 'APP.WORKPLACE.COLLEAGUES_ADD' | translate }}</div>
            </button>
        </div>
    `,
    imports: [
        CommonModule,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        IconComponent,
        TranslatePipe,
        UserAvatarComponent,
    ],
})
export class LandingColleaguesNewComponent {
    private _state = inject(LandingStateService);
    private _dialog = inject(Dialog);
    private _event_form = inject(EventFormService);
    private _booking_form = inject(BookingFormService);
    private _router = inject(Router);
    private _team_schedule = inject(TeamScheduleService);

    public readonly contacts = this._state.contacts;
    public readonly features = landingFeatures();
    public readonly has_team_schedule = computed(() =>
        this.features().includes('team-schedule'),
    );
    public readonly selected_users = signal<User[]>([]);
    private readonly _allow_desk_groups = settingSignal<boolean>(
        'desks.allow_groups',
        false,
    );
    /** A desk booking for the selected colleagues is a group booking */
    public readonly can_book_group_desk = computed(
        () => this.features().includes('desks') && this._allow_desk_groups(),
    );

    public openAddColleaguesModal() {
        // The modal saves through the landing state, which updates `contacts`
        const dialog_ref = this._dialog.open(AddColleaguesModalComponent, {
            maxWidth: '100vw',
            maxHeight: '100vh',
            panelClass: 'panel',
            data: {},
        });
        // The team schedule loads the colleagues one time
        dialog_ref.closed.subscribe((added) => {
            if (added) this._team_schedule.refresh();
        });
    }

    public isSelected(user: User): boolean {
        return this.selected_users().some((u) => u.email === user.email);
    }

    public toggleSelection(user: User) {
        const current = this.selected_users();
        if (this.isSelected(user)) {
            this.selected_users.set(
                current.filter((u) => u.email !== user.email),
            );
        } else {
            this.selected_users.set([...current, user]);
        }
    }

    public clearSelection() {
        this.selected_users.set([]);
    }

    /**
     * Open the meeting form with the colleague invited. The attendees are
     * saved with the form at once, so the form page restores them at any
     * load time.
     */
    public bookMeeting(user: User) {
        this._event_form.newFormWith({ attendees: [user] });
        this._router.navigate(['/book', 'meeting', 'form']);
    }

    /** Open the meeting form with the selected colleagues invited */
    public bookMeetingWithSelected() {
        const attendees = this.selected_users();
        if (attendees.length === 0) return;
        this._event_form.newFormWith({ attendees });
        this.clearSelection();
        this._router.navigate(['/book', 'meeting', 'form']);
    }

    public async bookDeskWithSelected() {
        const members = this.selected_users();
        if (members.length === 0) return;
        this._router.navigate(['/book', 'desk', 'form']);
        setTimeout(() => {
            this._booking_form.newForm(
                'desk',
                new Booking({ booking_type: 'desk' }),
            );
            this._booking_form.setOptions({ group: true, members });
            this.clearSelection();
        }, 300);
    }

    public async removeColleague(user: User) {
        const resp = await openConfirmModal(
            {
                title: i18n('APP.WORKPLACE.COLLEAGUE_REMOVE'),
                content: i18n('APP.WORKPLACE.COLLEAGUES_REMOVE_MSG', {
                    name: user.name,
                }),
                icon: { content: 'person_remove' },
            },
            this._dialog,
        );

        if (resp.reason !== 'done') return;
        resp.loading(i18n('APP.WORKPLACE.COLLEAGUES_REMOVE_LOADING'));
        try {
            await this._state.removeContact(user);
        } catch {
            notifyError(i18n('APP.WORKPLACE.COLLEAGUES_REMOVE_ERROR'));
            resp.close();
            return;
        }
        this._team_schedule.refresh();
        // Remove from selection if selected
        if (this.isSelected(user)) {
            this.selected_users.set(
                this.selected_users().filter((u) => u.email !== user.email),
            );
        }
        notifySuccess(i18n('APP.WORKPLACE.COLLEAGUES_REMOVE_SUCCESS'));
        this._dialog.closeAll();
    }

    public isFavorite(user: User): boolean {
        return this._team_schedule.isFavorite(user);
    }

    public isTeamMember(user: User): boolean {
        return this._team_schedule.isTeamMember(user);
    }

    public toggleFavorite(user: User) {
        this._team_schedule.toggleFavoriteByUser(user);
    }

    public toggleTeamMember(user: User) {
        this._team_schedule.toggleTeamMemberByUser(user);
    }
}
