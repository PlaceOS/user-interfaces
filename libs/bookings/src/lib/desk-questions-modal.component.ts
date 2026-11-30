import { Component, EventEmitter, Output, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { DialogEvent } from '@placeos/common';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { IconComponent } from 'libs/components/src/lib/icon.component';

type DeskQuestion = 'travelled' | 'unwell' | 'contact';

@Component({
    selector: 'desk-question-modal',
    template: `
        @if (!failure()) {
            <div class="relative">
                <h2 class="p-4 text-xl">COVID-19 Questionnaire</h2>
                <main class="p-4">
                    @for (question of questions; track question.id) {
                        <div class="flex flex-col" [class.mb-4]="!$last">
                            <label [id]="'question-' + question.id">
                                {{ question.text }}<span>*</span>
                            </label>
                            <div
                                role="radiogroup"
                                class="flex gap-4"
                                [attr.aria-labelledby]="
                                    'question-' + question.id
                                "
                            >
                                @for (answer of answers; track answer.value) {
                                    <label class="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            [name]="question.id"
                                            [checked]="
                                                model()[question.id] ===
                                                answer.value
                                            "
                                            (change)="
                                                setAnswer(
                                                    question.id,
                                                    answer.value
                                                )
                                            "
                                        />
                                        {{ answer.label }}
                                    </label>
                                }
                            </div>
                        </div>
                    }
                </main>
                <footer class="flex items-center justify-center p-2">
                    <button btn ripple (click)="submit()">Submit</button>
                </footer>
                <button aria-label="Close" close icon ripple appDialogClose>
                    <icon>close</icon>
                </button>
            </div>
        } @else {
            <main failure class="relative pt-8">
                <p class="p-4">
                    Your request to work from the office has been rejected based
                    on your response to the compulsory Covid-19 questions.
                    Please feel free to submit a new request when circumstances
                    change in a way that changes your answer to the questions.
                </p>
                <button aria-label="Close" close icon ripple appDialogClose>
                    <icon>close</icon>
                </button>
            </main>
        }
    `,
    styles: [
        `
            main {
                width: 24rem;
                max-width: calc(100vw - 4.5rem);
            }

            [close] {
                position: absolute;
                top: 0.5rem;
                right: 0.5rem;
            }
        `,
    ],
    imports: [IconComponent, DialogCloseDirective],
})
export class DeskQuestionsModalComponent {
    @Output() public readonly event = new EventEmitter<DialogEvent>();

    public readonly model = signal({
        travelled: false,
        unwell: false,
        contact: false,
    });
    public readonly form = form(this.model);
    /** Questions that the user must answer before a desk booking */
    public readonly questions: readonly {
        id: DeskQuestion;
        text: string;
    }[] = [
        {
            id: 'travelled',
            text: 'Have you travelled overseas within the last 14 days?',
        },
        {
            id: 'unwell',
            text: 'Are you unwell or experiencing any cold or flu-like symptoms?',
        },
        {
            id: 'contact',
            text: 'Have you had contact with anyone with suspected COVID-19?',
        },
    ];
    public readonly answers = [
        { value: true, label: 'Yes' },
        { value: false, label: 'No' },
    ] as const;
    public readonly failure = signal(false);

    /** Set the answer of one question */
    public setAnswer(id: DeskQuestion, value: boolean) {
        this.model.update((m) => ({ ...m, [id]: value }));
    }

    public submit() {
        this.form().markAsTouched();
        if (Object.values(this.model()).find((value) => value === true)) {
            this.failure.set(true);
            return;
        }
        this.event.emit({ reason: 'done' });
    }
}
