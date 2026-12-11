import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { AsyncHandler } from '@placeos/common';
import {
    BuildingPipe,
    IconComponent,
    LevelPipe,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { type Survey } from '@placeos/ts-client/staff';
import { SurveyService } from './survey.service';

@Component({
    selector: 'survey-listings',
    template: `
        <div class="flex w-full items-center justify-between px-8 py-4">
            <div class="flex">
                <a
                    icon
                    ripple
                    [routerLink]="['/surveys']"
                    [attr.aria-label]="'COMMON.BACK' | translate"
                >
                    <icon class="mr-2 flex">arrow_back</icon>
                </a>
                <div class="flex flex-col">
                    <span class="text-2xl">{{
                        'APP.CONCIERGE.SURVEY_LIST_HEADER' | translate
                    }}</span>
                    <span class="text-4xl">
                        @let bld = building() | building;
                        {{ bld?.display_name || bld?.name }}
                    </span>
                </div>
            </div>
            <a
                btn
                ripple
                class="space-x-2"
                data-shortcut="new"
                [routerLink]="['/surveys', 'builder']"
                [queryParams]="{ building_id: building() }"
            >
                <span class="ml-4">{{
                    'APP.CONCIERGE.SURVEY_ADD' | translate
                }}</span>
                <icon class="text-xl">add</icon>
            </a>
        </div>
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="min-h-0 min-w-0 flex-1 px-8">
            <simple-table
                class="text-sm"
                [fill]="true"
                [data]="surveys()"
                [columns]="[
                    {
                        key: 'title',
                        name: 'FORM.TITLE' | translate,
                        size: 'minmax(12rem, 2fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'zone_id',
                        name: 'RESOURCE.LEVEL' | translate,
                        content: level_template,
                        size: 'minmax(8rem, 1fr)',
                        priority: 1,
                    },
                    {
                        key: 'trigger',
                        name: 'COMMON.TRIGGER' | translate,
                        content: trigger_template,
                        size: 'minmax(8rem, 1fr)',
                        priority: 2,
                    },
                    {
                        key: 'id',
                        name: 'Link',
                        size: '8rem',
                        priority: 3,
                        show: false,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: '3rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
                empty_message="No surveys found. Click on <i>Add survey</i> to create new surveys for this building."
            ></simple-table>
        </div>
        <ng-template #level_template let-data="data">
            @let level = data | level;
            @if (level) {
                <span class="min-w-0 truncate px-3">
                    {{ level.display_name || level.name }}
                </span>
            } @else {
                <span class="min-w-0 truncate px-3 opacity-60">
                    {{ 'COMMON.LEVEL_ALL' | translate }}
                </span>
            }
        </ng-template>
        <ng-template #trigger_template let-data="data">
            @if (data) {
                <span class="min-w-0 truncate px-3 capitalize">
                    {{ data }}
                </span>
            } @else {
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            }
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    [cdkMenuTriggerFor]="actionsMenu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon class="text-[1.5em]">more_vert</icon>
                </button>
                <ng-template #actionsMenu
                    ><div cdkMenu>
                        <a
                            cdkMenuItem
                            [routerLink]="['/surveys', 'responses', row.id]"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">analytics</icon>
                                <span>{{
                                    'APP.CONCIERGE.SURVEY_RESPONSES' | translate
                                }}</span>
                            </div>
                        </a>
                        <a
                            cdkMenuItem
                            [routerLink]="['/surveys', 'builder', row.id]"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">edit</icon>
                                <span>{{
                                    'APP.CONCIERGE.SURVEY_EDIT' | translate
                                }}</span>
                            </div>
                        </a>
                        <a
                            cdkMenuItem
                            [routerLink]="['/surveys', 'run', row.id]"
                            target="_blank"
                            rel="noopener noreferer"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">open_in_new</icon>
                                <span>{{
                                    'APP.CONCIERGE.SURVEY_TEST' | translate
                                }}</span>
                            </div>
                        </a>
                        <button cdkMenuItem (click)="remove(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-error text-xl"> delete </icon>
                                <span>{{
                                    'APP.CONCIERGE.SURVEY_REMOVE' | translate
                                }}</span>
                            </div>
                        </button>
                    </div></ng-template
                >
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
                background-color: var(--base-100);
            }
        `,
    ],
    imports: [
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        RouterModule,
        SimpleTableComponent,
        TranslatePipe,
        IconComponent,
        LevelPipe,
        BuildingPipe,
    ],
})
export class SurveyListingsComponent extends AsyncHandler implements OnInit {
    private _route = inject(ActivatedRoute);
    private _survey = inject(SurveyService);

    public readonly surveys = this._survey.building_surveys;
    public readonly building = this._survey.building;

    public ngOnInit() {
        this.subscription(
            'params',
            this._route.paramMap.subscribe((params) => {
                this._survey.setBuilding(params.get('id') || '');
            }),
        );
    }

    public async remove(survey: Survey) {
        await this._survey.removeSurvey(survey);
    }
}
