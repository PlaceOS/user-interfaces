import { DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, computed, inject, signal } from '@angular/core';
import { LockerGridComponent } from 'libs/bookings/src/lib/locker-grid.component';
import { Locker, LockerBank } from 'libs/bookings/src/lib/locker.class';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

export interface LockerBankModalData {
    bank: LockerBank;
    lockers: Locker[];
}

@Component({
    selector: 'explore-locker-bank-modal',
    template: `
        <header>
            <h2 class="text-xl font-medium">{{ bank().name }}</h2>
            <button
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                btn
                icon
                ripple
                appDialogClose
            >
                <icon>close</icon>
            </button>
        </header>
        <main class="h-[65vh] overflow-hidden">
            <locker-grid
                [bank]="bank()"
                [bank_status]="lockers()"
            ></locker-grid>
        </main>
    `,
    styles: [``],
    imports: [
        LockerGridComponent,
        IconComponent,
        TranslatePipe,
        DialogCloseDirective,
    ],
})
export class ExploreLockerBankModalComponent {
    private _data = inject<LockerBankModalData>(DIALOG_DATA);

    public readonly bank = signal(this._data.bank);
    public readonly lockers = computed<Record<string, 'busy'>>(() =>
        this._data.lockers.reduce<Record<string, 'busy'>>((map, locker) => {
            map[locker.id] = 'busy';
            return map;
        }, {}),
    );
}
