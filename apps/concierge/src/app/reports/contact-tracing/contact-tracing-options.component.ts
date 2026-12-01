import { Component, computed, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SettingsService } from '@placeos/common';
import { IconComponent, TooltipDirective } from '@placeos/components';
import {
    DateRangeFieldComponent,
    UserSearchFieldComponent,
} from '@placeos/form-fields';
import { ContactTracingStateService } from './contact-tracing-state.service';

@Component({
    selector: 'contact-tracing-options',
    template: `
        <div
            class="bg-base-100 flex w-full items-center space-x-2 p-4 shadow-sm"
        >
            <date-range-field [week_start]="week_start" [from]="0">
                <input
                    #startDate
                    [ngModel]="options()?.start"
                    (ngModelChange)="
                        $event ? setOptions({ start: $event }) : ''
                    "
                />
                <input
                    #endDate
                    [ngModel]="options()?.end"
                    (ngModelChange)="$event ? setOptions({ end: $event }) : ''"
                />
            </date-range-field>
            <a-user-search-field
                class="w-64"
                placeholder="Search for user to trace..."
                [ngModel]="options()?.user"
                (ngModelChange)="setOptions({ user: $event })"
            ></a-user-search-field>
            <div class="flex-1"></div>
            <button
                icon
                default
                ripple
                appTooltip="Download Report"
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!can_download()"
                (click)="download.emit()"
                aria-label="Download Report"
            >
                <icon>download</icon>
            </button>
            <button
                icon
                ripple
                class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                [disabled]="!can_download()"
                appTooltip="Print Report"
                (click)="print()"
                aria-label="Print Report"
            >
                <icon>print</icon>
            </button>
        </div>
    `,
    styles: [
        `
            button[icon][disabled] {
                background-color: var(--neutral) !important;
            }
        `,
    ],
    imports: [
        DateRangeFieldComponent,
        TooltipDirective,
        IconComponent,
        UserSearchFieldComponent,
        FormsModule,
    ],
})
export class ContactTracingOptionsComponent {
    private _state = inject(ContactTracingStateService);
    private _settings = inject(SettingsService);

    public readonly printing = output<boolean>();
    public readonly download = output<void>();

    public readonly options = this._state.options;
    public readonly can_download = computed(() => !!this.options()?.user);
    public readonly setOptions = (_) => this._state.setOptions(_);
    public readonly generate = () => this._state.generateReport();

    public get week_start() {
        return this._settings.get('app.week_start');
    }

    public print() {
        this.printing.emit(true);
        setTimeout(() => {
            window.print();
            this.printing.emit(false);
        }, 300);
    }
}
