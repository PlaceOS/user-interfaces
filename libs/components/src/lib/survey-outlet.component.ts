import {
    Component,
    DestroyRef,
    inject,
    input,
    model,
    OnChanges,
    OnInit,
    output,
    signal,
    SimpleChanges,
} from '@angular/core';
import {
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    UntypedFormGroup,
    Validators,
} from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {
    AsyncHandler,
    notifyError,
    notifySuccess,
    themedLogo,
} from '@placeos/common';
import type { JsonValue } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import {
    type Survey,
    type SurveyAnswerInput,
    type SurveyQuestion,
    surveys,
    surveys_answers,
    surveys_questions,
} from '@placeos/ts-client/staff';
import { AuthenticatedImageDirective } from 'libs/components/src/lib/authenticated-image.directive';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { FormFieldComponent } from './controls/form-field.component';
import { OptionComponent } from './controls/option.component';
import { SelectComponent } from './controls/select.component';
import { SpinnerComponent } from './controls/spinner.component';

/** A choice of a survey question. The form value of a choice is the object */
type SurveyChoice = Readonly<Record<string, JsonValue>> & {
    readonly text: string;
};

/** A survey question, with the lists that the form shows */
interface OutletQuestion extends Omit<SurveyQuestion, 'choices' | 'options'> {
    /** Choices with a text. The API can send `{}` for no choices */
    choices: SurveyChoice[];
    /** Values of a rating question, `1` to `max_rating` */
    options: number[];
}

function surveyChoices(value: JsonValue): SurveyChoice[] {
    if (!Array.isArray(value)) return [];
    return value.filter(
        (choice: JsonValue): choice is SurveyChoice =>
            typeof choice === 'object' &&
            choice !== null &&
            !Array.isArray(choice) &&
            typeof choice['text'] === 'string',
    );
}

@Component({
    selector: `survey-outlet`,
    template: `
        @if (survey()) {
            <div class="bg-base-100 h-full w-full overflow-auto px-2">
                <header
                    class="bg-base-200 sticky top-0 z-10 mx-auto my-2 flex min-h-18 w-[calc(100%-1rem)] w-full max-w-160 items-center justify-between rounded-sm border-none px-4 py-2"
                >
                    <h2 class="text-xl font-medium capitalize">
                        {{ survey().title }}
                    </h2>
                    <img
                        auth
                        class="h-12 sm:block"
                        alt="Logo"
                        [source]="logo()"
                    />
                </header>
                @if (!loading()) {
                    @if (success()) {
                        <main
                            loading
                            class="border-base-300 mx-auto flex min-h-64 w-[calc(100%-1rem)] w-full max-w-160 flex-col items-center justify-center space-y-2 space-y-4 rounded-sm border p-4"
                        >
                            <p>
                                {{
                                    'APP.CONCIERGE.SURVEY_COMPLETE' | translate
                                }}
                            </p>
                        </main>
                    } @else {
                        @if (form()) {
                            <main
                                page
                                class="border-base-300 mx-auto w-[calc(100%-1rem)] w-full max-w-160 space-y-2 rounded-sm border p-4"
                                [formGroup]="form()"
                            >
                                @let page = survey().pages[active_page()];
                                <h3 class="text-lg font-medium">
                                    {{ page.title }}
                                </h3>
                                @for (q_id of page.question_order; track q_id) {
                                    @let question = questions[q_id];
                                    @if (question) {
                                        <div class="py-2">
                                            <h4
                                                class="mb-2 flex items-center justify-between"
                                            >
                                                <div class="font-medium">
                                                    {{ question.title }}
                                                </div>
                                                @if (question.required) {
                                                    <span
                                                        class="bg-warning text-warning-content rounded-sm px-2 py-1 font-mono text-[0.625rem]"
                                                        >{{
                                                            'COMMON.REQUIRED'
                                                                | translate
                                                        }}</span
                                                    >
                                                }
                                            </h4>
                                            @switch (question.type) {
                                                @case ('rating') {
                                                    <div
                                                        btn-grp
                                                        class="divide-secondary divide-x py-2"
                                                    >
                                                        @for (
                                                            idx of question.options;
                                                            track idx
                                                        ) {
                                                            <button
                                                                ripple
                                                                class="border-secondary h-12 w-12 border-y first:rounded-l first:border-l last:rounded-r last:border-r!"
                                                                [class.bg-secondary]="
                                                                    form()
                                                                        .value[
                                                                        question
                                                                            .id
                                                                    ] === idx
                                                                "
                                                                [class.text-secondary-content]="
                                                                    form()
                                                                        .value[
                                                                        question
                                                                            .id
                                                                    ] === idx
                                                                "
                                                                (click)="
                                                                    setRating(
                                                                        '' +
                                                                            question.id,
                                                                        idx
                                                                    )
                                                                "
                                                            >
                                                                {{ idx }}
                                                            </button>
                                                        }
                                                    </div>
                                                }
                                                @case ('text') {
                                                    <app-form-field
                                                        class="no-subscript w-full"
                                                    >
                                                        <input
                                                            [formControlName]="
                                                                question.id
                                                            "
                                                            [placeholder]="
                                                                question.description ||
                                                                question.title
                                                            "
                                                        />
                                                    </app-form-field>
                                                }
                                                @case ('comment') {
                                                    <app-form-field
                                                        class="no-subscript w-full"
                                                    >
                                                        <textarea
                                                            [formControlName]="
                                                                question.id
                                                            "
                                                            [placeholder]="
                                                                question.description ||
                                                                question.title
                                                            "
                                                        ></textarea>
                                                    </app-form-field>
                                                }
                                                @case ('dropdown') {
                                                    <app-form-field
                                                        class="no-subscript w-full"
                                                    >
                                                        <app-select
                                                            [formControlName]="
                                                                question.id
                                                            "
                                                            [placeholder]="
                                                                question.description ||
                                                                question.title
                                                            "
                                                        >
                                                            @for (
                                                                choice of question.choices;
                                                                track choice
                                                            ) {
                                                                <app-option
                                                                    [value]="
                                                                        choice
                                                                    "
                                                                    >{{
                                                                        choice.text
                                                                    }}</app-option
                                                                >
                                                            }
                                                        </app-select>
                                                    </app-form-field>
                                                }
                                                @case ('radiogroup') {
                                                    <div
                                                        role="radiogroup"
                                                        class="grid grid-cols-1 sm:grid-cols-2"
                                                        [attr.aria-label]="
                                                            question.title
                                                        "
                                                    >
                                                        @for (
                                                            choice of question.choices;
                                                            track choice
                                                        ) {
                                                            <label
                                                                class="flex items-center gap-2 py-2"
                                                            >
                                                                <input
                                                                    type="radio"
                                                                    [attr.name]="
                                                                        '' +
                                                                        question.id
                                                                    "
                                                                    [formControlName]="
                                                                        '' +
                                                                        question.id
                                                                    "
                                                                    [value]="
                                                                        choice
                                                                    "
                                                                />
                                                                {{
                                                                    choice.text
                                                                }}
                                                            </label>
                                                        }
                                                    </div>
                                                }
                                                @case ('checkbox') {
                                                    <div
                                                        class="grid grid-cols-1 sm:grid-cols-2"
                                                    >
                                                        @for (
                                                            choice of question.choices;
                                                            track choice
                                                        ) {
                                                            <label
                                                                class="flex items-center gap-2 py-2"
                                                            >
                                                                <input
                                                                    #box
                                                                    type="checkbox"
                                                                    [checked]="
                                                                        form().value[
                                                                            question
                                                                                .id
                                                                        ].includes(
                                                                            choice.text
                                                                        )
                                                                    "
                                                                    (change)="
                                                                        toggleOption(
                                                                            '' +
                                                                                question.id,
                                                                            choice.text,
                                                                            box.checked
                                                                        )
                                                                    "
                                                                />
                                                                {{
                                                                    choice.text
                                                                }}
                                                            </label>
                                                        }
                                                    </div>
                                                }
                                                @default {}
                                            }
                                        </div>
                                    }
                                }
                            </main>
                            <footer
                                class="bg-base-200 sticky bottom-0 z-10 mx-auto my-2 flex h-16 w-[calc(100%-1rem)] w-full max-w-160 items-center justify-end space-x-2 rounded-sm border-none p-2"
                            >
                                @if (active_page() > 0) {
                                    <button
                                        btn
                                        ripple
                                        class="inverse bg-base-100 w-32"
                                        (click)="previousPage()"
                                    >
                                        {{ 'COMMON.PREVIOUS' | translate }}
                                    </button>
                                }
                                @if (
                                    active_page() >= survey().pages.length - 1
                                ) {
                                    <button
                                        btn
                                        ripple
                                        class="w-32"
                                        [disabled]="preview()"
                                        (click)="submitSurvey()"
                                    >
                                        {{ 'COMMON.SUBMIT' | translate }}
                                    </button>
                                } @else {
                                    <button
                                        btn
                                        ripple
                                        class="w-32"
                                        (click)="nextPage()"
                                    >
                                        {{ 'COMMON.NEXT' | translate }}
                                    </button>
                                }
                            </footer>
                        }
                    }
                } @else {
                    <main
                        loading
                        class="border-base-300 mx-auto flex min-h-64 w-[calc(100%-1rem)] w-full max-w-160 flex-col items-center justify-center space-y-2 space-y-4 rounded-sm border p-4"
                    >
                        <app-spinner diameter="32"></app-spinner>
                        <p>{{ loading() }}</p>
                    </main>
                }
            </div>
        }
    `,
    styles: [
        `
            :host {
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        RouterModule,
        AuthenticatedImageDirective,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        ReactiveFormsModule,
        SpinnerComponent,
        TranslatePipe,
    ],
})
export class SurveyOutletComponent
    extends AsyncHandler
    implements OnChanges, OnInit
{
    private readonly _route = inject(ActivatedRoute);

    public readonly preview = input<boolean>(false);
    public readonly not_found = output<boolean>();

    public readonly survey_id = model<string>('');
    public readonly active_page = signal(0);
    public readonly loading = signal('');
    public readonly success = signal(false);
    public readonly survey = model<Survey>(null);
    public readonly questions: Record<string | number, OutletQuestion> = {};
    public readonly form = signal<UntypedFormGroup>(null);

    public readonly logo = themedLogo();

    /** Controller of the survey load in progress */
    private _load?: AbortController;

    constructor() {
        super();
        inject(DestroyRef).onDestroy(() => this._load?.abort());
    }

    /** Abort the load in progress and give the signal of a new load */
    private _newLoad(): AbortSignal {
        this._load?.abort();
        this._load = new AbortController();
        return this._load.signal;
    }

    public ngOnInit() {
        this.subscription(
            'route.params',
            this._route.paramMap.subscribe((params) => {
                if (params.has('id')) {
                    this.survey_id.set(params.get('id'));
                    this._updateSurvey();
                }
            }),
        );
    }

    public async ngOnChanges(changes: SimpleChanges) {
        if (changes.survey_id) this._updateSurvey();
        if (changes.survey) this._loadQuestions();
    }

    public nextPage() {
        this.active_page.update((p) => p + 1);
    }

    public previousPage() {
        this.active_page.update((p) => p - 1);
    }

    public setRating(question_id: string, rating: number) {
        this.form().patchValue({ [question_id]: rating });
    }

    public toggleOption(question_id: string, value: string, state: boolean) {
        let list = this.form().value[question_id];
        list = list.filter((_: unknown) => _ !== value);
        if (state) list.push(value);
        this.form().patchValue({ [question_id]: list });
    }

    public async submitSurvey() {
        this.form().markAllAsTouched();
        if (!this.form().valid) return this._showFirstInvalidPage();
        this.loading.set('Saving survey answers...');
        const answers: SurveyAnswerInput[] = [];
        for (const q_id in this.questions) {
            const value = this.form().value[q_id];
            if (value !== null && value !== undefined) {
                answers.push({
                    survey_id: +`${this.survey().id}`,
                    question_id: +`${q_id}`,
                    type: this.questions[q_id].type,
                    answer_json: value,
                });
            }
        }
        try {
            await surveys_answers.create({ body: answers }).then(orThrow);
        } catch {
            notifyError('Failed to submit survey answers.');
            this.loading.set('');
            return;
        }
        notifySuccess('Successfully submitted survey answers.');
        this.success.set(true);
        this.loading.set('');
    }

    /** Show the first page with an invalid answer, so the user can fix it */
    private _showFirstInvalidPage() {
        const index = this.survey().pages.findIndex((page) =>
            page.question_order.some((id) => this.form().get(`${id}`)?.invalid),
        );
        if (index >= 0) this.active_page.set(index);
    }

    /**
     * Load the survey for `survey_id`. Emits `not_found` if the survey does
     * not exist. Other failures show an error.
     */
    private async _updateSurvey() {
        if (!this.survey_id()) return;
        // Survey IDs are integers. The client refuses other IDs before a
        // request, so the server cannot answer 404 for them.
        const id = Number(this.survey_id());
        if (!Number.isSafeInteger(id)) return this.not_found.emit(true);
        const signal = this._newLoad();
        this.loading.set('Loading survey details...');
        let survey: Survey | null = null;
        try {
            survey = await surveys.show({ id }, { signal }).then(orThrow);
        } catch (e) {
            if (signal.aborted) return;
            if ((e as { status?: number })?.status !== 404) {
                this.loading.set('');
                return notifyError('Failed to load survey.');
            }
        }
        if (signal.aborted) return;
        if (!survey) return this.not_found.emit(true);
        this.survey.set(survey);
        await this._loadQuestions(signal);
    }

    /** Load the questions of the survey. A new load aborts this one */
    private async _loadQuestions(signal = this._newLoad()) {
        // Drop questions, form and progress from a previous survey
        for (const id in this.questions) delete this.questions[id];
        this.form.set(null);
        this.active_page.set(0);
        this.success.set(false);
        // A survey with no pages has nothing to show
        if (!this.survey()?.pages?.length) return this.loading.set('');
        this.loading.set('Loading survey questions...');
        const requests: Promise<SurveyQuestion>[] = [];
        for (const page of this.survey().pages) {
            for (const question_id of page.question_order) {
                requests.push(
                    surveys_questions
                        .show({ id: question_id }, { signal })
                        .then(orThrow),
                );
            }
        }
        let questions: SurveyQuestion[];
        try {
            questions = await Promise.all(requests);
        } catch {
            if (signal.aborted) return;
            notifyError('Failed to load survey questions.');
            return this.loading.set('');
        }
        for (const q of questions) {
            this.questions[q.id] = {
                ...q,
                choices: surveyChoices(q.choices),
                options:
                    q.type === 'rating'
                        ? new Array(q.max_rating ?? 0)
                              .fill(0)
                              .map((_, idx) => idx + 1)
                        : [],
            };
        }
        console.log('Questions:', questions);
        this._generateForm();
    }

    private _generateForm() {
        const controls = {};
        for (const q_id in this.questions) {
            const v = this.questions[q_id].required
                ? [Validators.required]
                : [];
            switch (this.questions[q_id].type) {
                case 'rating':
                    controls[q_id] = new FormControl<number>(null, v);
                    break;
                case 'text':
                case 'comment':
                    controls[q_id] = new FormControl<string>('', v);
                    break;
                case 'dropdown':
                    controls[q_id] = new FormControl<string>('', v);
                    break;
                case 'radiogroup':
                    controls[q_id] = new FormControl<string>('', v);
                    break;
                case 'checkbox':
                    controls[q_id] = new FormControl<string[]>([], v);
                    break;
            }
        }
        this.form.set(new FormGroup(controls));
        this.loading.set('');
    }
}
