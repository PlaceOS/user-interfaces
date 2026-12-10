import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { notifyError } from '@placeos/common';
import { IconComponent, TranslatePipe } from '@placeos/components';
import { PageHeadingDirective } from '../components/page-heading.directive';
import { CheckinStateService } from './checkin-state.service';

@Component({
    selector: '[checkin-covid]',
    template: `
        <div
            step-card
            class="bg-base-100 relative overflow-x-hidden overflow-y-auto rounded-sm p-4"
        >
            <h1 pageHeading class="mb-4 text-xl font-medium">
                COVID Disclaimer
            </h1>
            <ol class="list-inside list-decimal">
                <li>
                    <span id="checkin-covid-symptoms"
                        >Do you have any of the following symptoms?</span
                    ><br /><br />
                    <ul class="mb-4 list-inside list-disc px-4">
                        <li>Fever</li>
                        <li>Cough</li>
                        <li>Shortness of breath</li>
                        <li>Chills</li>
                        <li>Body aches</li>
                        <li>Sore or scratchy throat</li>
                        <li>Headache</li>
                        <li>Runny nose</li>
                        <li>Muscle pain</li>
                        <li>Vomitting</li>
                        <li>Nausea</li>
                        <li>Diarrhoa</li>
                        <li>Loss of taste or smell</li>
                    </ul>
                    <div
                        role="radiogroup"
                        aria-labelledby="checkin-covid-symptoms"
                        class="flex gap-4"
                    >
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-symptoms"
                                value="true"
                                [(ngModel)]="symptoms"
                            />
                            Yes
                        </label>
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-symptoms"
                                value="false"
                                [(ngModel)]="symptoms"
                            />
                            No
                        </label>
                    </div>
                </li>
                <hr class="my-4" />
                <li>
                    <span id="checkin-covid-contact"
                        >Have you been in contact with a COVID-19 case in the
                        last 14 days or been asked to self-isolate by a health
                        offical?</span
                    ><br /><br />
                    <div
                        role="radiogroup"
                        aria-labelledby="checkin-covid-contact"
                        class="flex gap-4"
                    >
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-contact"
                                value="true"
                                [(ngModel)]="contact"
                            />
                            Yes
                        </label>
                        <label class="flex items-center gap-2">
                            <input
                                type="radio"
                                name="covid-contact"
                                value="false"
                                [(ngModel)]="contact"
                            />
                            No
                        </label>
                    </div>
                </li>
            </ol>
            <button btn ripple (click)="confirm()">Confirm</button>
            <a
                icon
                ripple
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                [attr.disabled]="!symptoms() && !contact()"
                class="absolute top-0 right-0"
                [routerLink]="['/welcome']"
            >
                <icon>close</icon>
            </a>
        </div>
    `,
    styles: [
        `
            :host > div {
                width: 32rem;
                max-width: calc(100vw - 2rem);
                max-height: calc(100% - 2rem);
            }

            button {
                margin: 1rem 11rem 0;
                width: 8rem;
            }
        `,
    ],
    imports: [
        PageHeadingDirective,
        TranslatePipe,
        IconComponent,
        RouterModule,
        FormsModule,
    ],
})
export class CheckinCovidComponent {
    private _router = inject(Router);
    private _checkin = inject(CheckinStateService);

    public contact = signal<string>('');
    public symptoms = signal<string>('');

    public async confirm() {
        const symptoms = this.symptoms();
        const contact = this.contact();
        if (!symptoms || !contact)
            return notifyError('Please select yes or no for each question');
        try {
            await this._checkin.updateGuest({
                covid: contact === 'true',
                symptoms: symptoms === 'true',
            });
        } catch (err) {
            // Show visitors a plain message. Keep the details for staff.
            console.error('Error saving COVID-19 answers.', err);
            return notifyError('Error saving answers, please try again');
        }
        if (symptoms === 'false' && contact === 'false') {
            this._router.navigate(['/checkin', 'results']);
        } else {
            this._checkin.setError(
                'Please get tested for COVID-19 and self-isolate at home for 14 days',
            );
            this._router.navigate(['/checkin', 'error']);
        }
    }
}
