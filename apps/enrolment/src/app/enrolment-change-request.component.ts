import { Component, inject } from '@angular/core';
import { EnrolmentStateService } from './enrolment-state.service';

@Component({
    selector: 'enrolment-change-request',
    template: `
        @if (state.change_request_url(); as url) {
            <a
                btn
                class="inverse inline-flex max-w-full items-center justify-center px-4"
                [href]="url"
                >Request a change</a
            >
        } @else {
            <button
                btn
                type="button"
                class="inverse max-w-full px-4"
                (click)="state.unavailableChangeRequest()"
            >
                Request a change
            </button>
        }
    `,
})
export class EnrolmentChangeRequestComponent {
    protected readonly state = inject(EnrolmentStateService);
}
