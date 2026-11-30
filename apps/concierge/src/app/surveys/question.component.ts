import {
    AfterViewInit,
    Component,
    computed,
    ElementRef,
    input,
    model,
    OnInit,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SettingsToggleComponent,
    TranslatePipe,
} from '@placeos/components';
import { CounterComponent } from '@placeos/form-fields';
import { SurveyQuestion } from '@placeos/ts-client';

import { QuestionType, QuestionTypeOptions } from './types';

let next_radio_id = 0;

@Component({
    selector: 'placeos-question',
    styles: [],
    template: `
        <div
            #container_el
            class="flex w-full flex-col items-center justify-between px-4 py-2"
        >
            @if (!is_card()) {
                <div
                    class="flex w-full flex-row items-center justify-end space-x-4 pb-2"
                >
                    <settings-toggle
                        [(ngModel)]="preview"
                        [label]="'COMMON.PREVIEW' | translate"
                    ></settings-toggle>
                    <div class="flex-1"></div>
                    @if (!preview()) {
                        <app-form-field class="no-subscript">
                            <app-select [(ngModel)]="question().type">
                                @for (item of type_options; track item) {
                                    @if (item.id[0] !== '0') {
                                        <app-option [value]="item.id">
                                            {{ item.name }}
                                        </app-option>
                                    }
                                }
                            </app-select>
                        </app-form-field>

                        <settings-toggle
                            [(ngModel)]="question().required"
                            [label]="'COMMON.REQUIRED' | translate"
                        ></settings-toggle>
                    }
                </div>
            }

            <div
                class="border-base-200 my-2 flex w-full flex-col rounded-sm"
                [class.border]="!is_card()"
                [class.p-4]="!is_card()"
            >
                @if (!preview()) {
                    <app-form-field class="no-subscript mb-2 w-full">
                        <input
                            [placeholder]="
                                'APP.CONCIERGE.SURVEY_QUESTION_ENTER'
                                    | translate
                            "
                            type="text"
                            [(ngModel)]="question().title"
                        />
                        @if (!question()?.title) {
                            <div error class="input-error">
                                {{
                                    'APP.CONCIERGE.SURVEY_QUESTION_ENTER_ERROR'
                                        | translate
                                }}
                            </div>
                        }
                    </app-form-field>
                } @else {
                    <span class="mb-4 w-full text-xl">{{
                        question().title
                    }}</span>
                    @if (!question().title) {
                        <span class="mb-4 w-full text-xl opacity-70">{{
                            'Untitled Question'
                        }}</span>
                    }
                }
                @if (question().type === QuestionType.Comment_Box) {
                    @if (preview()) {
                        <div class="flex w-full flex-col">
                            <app-form-field>
                                <textarea
                                    cols="30"
                                    rows="5"
                                    placeholder="Enter option text"
                                ></textarea>
                                <div hint>
                                    {{
                                        'APP.CONCIERGE.SURVEY_QUESTION_HINT_MULTILINE'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                } @else if (question().type === QuestionType.Single_Line_Text) {
                    @if (preview()) {
                        <div class="flex w-full flex-col">
                            <app-form-field>
                                <input
                                    type="text"
                                    placeholder="Enter option text"
                                />
                                <div hint>
                                    {{
                                        'APP.CONCIERGE.SURVEY_QUESTION_HINT_LINE'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                } @else if (
                    question().type === QuestionType.Check_Box ||
                    question().type === QuestionType.Radio_Group ||
                    question().type === QuestionType.Drop_Down
                ) {
                    @if (question()) {
                        <div class="flex w-full flex-col">
                            @if (!preview()) {
                                <div
                                    class="mb-4 flex w-full flex-col space-y-2 pl-2"
                                >
                                    @for (
                                        item of question().choices;
                                        track item;
                                        let i = $index
                                    ) {
                                        <div
                                            class="flex w-full flex-row items-center space-x-2"
                                        >
                                            <span class="p-2 font-mono"
                                                >{{ i + 1 }}.
                                            </span>
                                            <app-form-field
                                                class="no-subscript w-full"
                                            >
                                                <input
                                                    type="text"
                                                    [(ngModel)]="item.text"
                                                    placeholder="Enter option text"
                                                    name="item{{ i }}"
                                                />
                                            </app-form-field>
                                            <button
                                                icon
                                                ripple
                                                class="border-error text-error h-12 min-w-12 rounded-sm border"
                                                (click)="deleteOption(i)"
                                                [attr.aria-label]="
                                                    'COMMON.DELETE' | translate
                                                "
                                            >
                                                <icon> delete_outline</icon>
                                            </button>
                                        </div>
                                    }
                                </div>
                                <button
                                    btn
                                    ripple
                                    class="w-full"
                                    (click)="addOption()"
                                >
                                    <div
                                        class="flex flex-row items-center text-gray-800"
                                    >
                                        <icon>add_circle</icon>
                                        <span>Add option</span>
                                    </div>
                                </button>
                            } @else {
                                @if (is_dropdown()) {
                                    <app-form-field>
                                        <app-select
                                            placeholder="Select an option"
                                        >
                                            @for (
                                                item of question().choices;
                                                track item
                                            ) {
                                                <app-option
                                                    [value]="item.value"
                                                    >{{ item.text }}</app-option
                                                >
                                            }
                                        </app-select>
                                    </app-form-field>
                                } @else if (is_checkbox()) {
                                    <div
                                        class="grid grid-cols-1 sm:grid-cols-2"
                                    >
                                        @for (
                                            choice of question().choices;
                                            track choice
                                        ) {
                                            <label
                                                class="flex items-center gap-2"
                                            >
                                                <input type="checkbox" />
                                                {{ choice.text }}
                                            </label>
                                        }
                                    </div>
                                } @else {
                                    <div class="flex w-full flex-col pl-2">
                                        <div
                                            role="radiogroup"
                                            class="grid grid-cols-1 sm:grid-cols-2"
                                        >
                                            @for (
                                                choice of question().choices;
                                                track choice
                                            ) {
                                                <label
                                                    class="flex items-center gap-2"
                                                >
                                                    <input
                                                        type="radio"
                                                        [name]="radio_name"
                                                    />
                                                    {{ choice.text }}
                                                </label>
                                            }
                                        </div>
                                    </div>
                                }
                            }
                        </div>
                    }
                } @else if (question().type === QuestionType.Rating) {
                    <div class="flex w-full flex-col">
                        <div btn-grp class="divide-secondary divide-x">
                            @for (idx of rating_options(); track idx) {
                                <button
                                    ripple
                                    class="border-secondary h-12 w-12 border-y first:rounded-l first:border-l last:rounded-r last:border-r!"
                                >
                                    {{ idx }}
                                </button>
                            }
                        </div>
                        @if (!preview()) {
                            <div class="flex flex-col">
                                <a-counter
                                    [max]="10"
                                    [min]="3"
                                    [(ngModel)]="question().max_rating"
                                    class="mb-1 w-40"
                                ></a-counter>
                            </div>
                        }
                    </div>
                }
            </div>
        </div>
    `,
    imports: [
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        TranslatePipe,
        SettingsToggleComponent,
        IconComponent,
        CounterComponent,
    ],
})
export class QuestionComponent implements AfterViewInit, OnInit {
    /** Shared `name` of the preview radio buttons of this question */
    public readonly radio_name = `question-choice-${next_radio_id++}`;
    public is_card = input(true);
    public preview = model(false);
    public readonly question = model(
        new SurveyQuestion({ title: '', type: QuestionType.Single_Line_Text }),
    );

    public QuestionType = QuestionType;
    public type_options = QuestionTypeOptions;
    public readonly rating_options = computed(() =>
        this.generateArray(this.question()?.max_rating || 3),
    );

    private readonly _container_el =
        viewChild<ElementRef<HTMLDivElement>>('container_el');

    public readonly valid = computed(() => {
        const q = this.question();
        if (!q?.title) return false;
        let is_valid = true;

        switch (q.type) {
            case QuestionType.Check_Box:
            case QuestionType.Radio_Group:
            case QuestionType.Drop_Down:
                const checkop = q.choices?.map((e) => !!e?.text?.length);
                is_valid =
                    !!checkop?.length &&
                    checkop.reduce((acc, val) => acc && val);
                break;
            case QuestionType.Rating:
                is_valid = q.max_rating >= 3;
        }

        return is_valid;
    });

    public readonly is_dropdown = computed(
        () => this.question()?.type === QuestionType.Drop_Down,
    );

    public readonly is_checkbox = computed(
        () => this.question()?.type === QuestionType.Check_Box,
    );

    public ngOnInit() {
        const q = this.question();
        if (!q) return;
        // The API can return `{}` for questions created without choices.
        if (!Array.isArray(q.choices)) q.choices = [];
        if (!q.max_rating) q.max_rating = 3;
    }

    public ngAfterViewInit() {
        if (this.is_card()) {
            this._container_el().nativeElement.classList.add(
                'border',
                'border-base-400',
                'bg-base-100',
                'shadow-sm',
            );
        }
    }

    public addOption() {
        this.question.update((q) => {
            q.choices.push({ text: '' });
            return q;
        });
    }

    public deleteOption(index: number) {
        this.question.update((q) => {
            q.choices.splice(index, 1);
            return q;
        });
    }

    public generateArray(max: number) {
        return Array.from({ length: max }, (_, index) => index + 1);
    }
}
