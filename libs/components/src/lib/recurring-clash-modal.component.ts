import { Dialog, DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { BookingClash, DialogEvent, SettingsService } from '@placeos/common';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { firstValueFrom } from 'rxjs';
import { first, map } from 'rxjs/operators';
import { DialogCloseDirective, DialogTitleDirective } from './controls/dialog';

export interface RecurringClashModalData {
    clashes: BookingClash[];
}

export async function openRecurringClashModal(
    data: RecurringClashModalData,
    dialog: Dialog,
): Promise<{ reason: 'done' | '' | null }> {
    const ref = dialog.open<
        { reason: 'done' },
        RecurringClashModalData,
        RecurringClashModalComponent
    >(RecurringClashModalComponent, {
        data,
    });
    const confirmed = ref.componentInstance.event.pipe(
        first((_) => _.reason === 'done'),
        map(() => ({ reason: 'done' as const })),
    );
    // The first of a confirm or a close. A close without a result has no reason
    const result = await Promise.race([
        firstValueFrom(confirmed),
        firstValueFrom(ref.closed),
    ]);
    return { reason: result?.reason ?? null };
}

@Component({
    selector: 'placeos-recurring-clash-modal',
    template: `
        <div class="relative">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 h-14 w-[calc(100%-1rem)] min-w-[20rem] rounded-sm border-none p-2"
            >
                <h2 appDialogTitle class="px-2 text-xl font-medium">
                    {{ 'BOOKINGS.RECURRING_CLASHES_TITLE' | translate }}
                </h2>
            </header>
            <main
                class="flex max-h-[60vh] w-full max-w-[calc(100vw-2rem)] flex-col items-center space-y-4 overflow-auto px-4 py-2 sm:max-w-md"
            >
                <div
                    class="border-base-200 bg-warning text-warning-content flex items-center space-x-2 rounded-xl border p-2 shadow-sm"
                >
                    <icon class="text-5xl">warning</icon>
                    <p>
                        {{ 'BOOKINGS.RECURRING_CLASHES_MSG' | translate }}
                    </p>
                </div>
                <div
                    class="border-base-300 bg-base-100 max-h-48 w-full overflow-auto rounded-sm border"
                >
                    <table class="w-full text-sm">
                        <thead class="bg-base-200 sticky top-0">
                            <tr>
                                <th class="p-2 text-left">
                                    {{ 'FORM.DATE' | translate }}
                                </th>
                                <th class="p-2 text-left">
                                    {{ 'COMMON.TIME' | translate }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            @for (clash of clashes; track clash.booking_start) {
                                <tr class="border-base-300 border-t">
                                    <td class="p-2">
                                        {{
                                            clash.booking_start * 1000
                                                | date: 'EEE, MMM d, yyyy'
                                        }}
                                    </td>
                                    <td class="p-2">
                                        {{
                                            clash.booking_start * 1000
                                                | date: time_format()
                                        }}
                                        -
                                        {{
                                            clash.booking_end * 1000
                                                | date: time_format()
                                        }}
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
                <p class="text-base-content/70 text-center text-xs">
                    {{ 'BOOKINGS.RECURRING_CLASHES_CONFIRM' | translate }}
                </p>
            </main>
            <footer
                class="bg-base-200 sticky bottom-0 m-2 flex items-center justify-center space-x-2 rounded-sm border-none p-2"
            >
                <button
                    btn
                    ripple
                    class="inverse bg-base-100 flex-1"
                    appDialogClose
                >
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button btn ripple class="flex-1" (click)="onConfirm()">
                    {{ 'BOOKINGS.CONTINUE_BOOKING' | translate }}
                </button>
            </footer>
        </div>
    `,
    imports: [
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        TranslatePipe,
        DatePipe,
    ],
})
export class RecurringClashModalComponent {
    @Output() public event = new EventEmitter<DialogEvent>();

    private _data = inject<RecurringClashModalData>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<{ reason: 'done' }, RecurringClashModalComponent>>(
            DialogRef,
        );

    /** Time format from the user's 12 or 24 hour setting */
    public readonly time_format = inject(SettingsService).time_format_signal;

    public get clashes(): BookingClash[] {
        return this._data.clashes || [];
    }

    public onConfirm() {
        this.event.emit({ reason: 'done' });
        this._dialog_ref.close({ reason: 'done' });
    }
}
