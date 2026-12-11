import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { CateringOption, OrganisationService } from '@placeos/common';
import {
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    ReportMetricGuideComponent,
    ReportMetricGuideItem,
} from '../report-metric-guide.component';
import { CateringReportStateService } from './catering-report-state.service';

const TABLE_METRIC_GUIDE: ReportMetricGuideItem[] = [
    {
        label: 'Options',
        description:
            'Number of configured options on the catering item; hover shows option names.',
    },
    {
        label: 'Quantity',
        description:
            'Combined item quantity across all non-cancelled catering orders.',
    },
    {
        label: 'Item price',
        description:
            'Unit price converted from cents and displayed in the organisation currency.',
    },
    {
        label: 'Total cost',
        description:
            'Item total cost converted from cents and displayed in the organisation currency.',
    },
];

@Component({
    selector: 'catering-report-items',
    template: `
        <div
            class="border-base-200 bg-base-100 mx-auto my-2 w-5xl max-w-[calc(100%-2rem)] overflow-hidden rounded-sm border"
        >
            <div
                class="border-base-200 flex items-center justify-between border-b px-4"
            >
                <h2 class="py-2 text-xl font-medium">
                    {{
                        'APP.CONCIERGE.REPORTS_CATERING_ITEMS_HEADER'
                            | translate
                    }}
                </h2>
                <placeos-report-metric-guide
                    title="Table column calculations"
                    [items]="table_metric_guide"
                    [inline]="true"
                />
            </div>
            <!-- The card border frames the table. Wide tables scroll here. -->
            <div class="overflow-x-auto">
                <simple-table
                    class="text-sm"
                    [bordered]="false"
                    [wrap]="true"
                    [data]="items()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'FORM.NAME' | translate,
                            size: 'minmax(8.5rem, auto)',
                            sticky: 'start',
                        },
                        {
                            key: 'options',
                            name: 'COMMON.OPTIONS' | translate,
                            content: option_template,
                            size: 'minmax(6rem, auto)',
                        },
                        {
                            key: 'caterer',
                            name: 'CATERING.CATERER' | translate,
                            size: 'minmax(7rem, auto)',
                        },
                        {
                            key: 'quantity',
                            name: 'CATERING.QUANTITY' | translate,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'unit_price',
                            name: 'COMMON.ITEM_PRICE' | translate,
                            content: cost_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                        {
                            key: 'total_cost',
                            name: 'CATERING.TOTAL_COST' | translate,
                            content: cost_template,
                            size: 'minmax(5rem, auto)',
                            align: 'end',
                        },
                    ]"
                    [page_size]="print() ? 0 : 10"
                    [empty_message]="
                        'APP.CONCIERGE.REPORTS_CATERING_ORDERS_EMPTY'
                            | translate
                    "
                    [sortable]="true"
                ></simple-table>
            </div>
            <ng-template #option_template let-data="data">
                @if (data?.length) {
                    <span class="px-3">
                        <span
                            class="bg-base-200 rounded-sm px-2 py-0.5 text-xs"
                            [appTooltip]="options(data)"
                        >
                            {{
                                'COMMON.OPTIONS'
                                    | translate: { count: data.length }
                            }}
                        </span>
                    </span>
                } @else {
                    <span class="px-3 opacity-50">
                        <span aria-hidden="true">&mdash;</span>
                        <span class="sr-only">
                            {{ 'COMMON.EMPTY' | translate }}
                        </span>
                    </span>
                }
            </ng-template>
            <ng-template #cost_template let-data="data">
                <span class="px-3">{{
                    (data || 0) / 100 | currency: code
                }}</span>
            </ng-template>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        SimpleTableComponent,
        TranslatePipe,
        TooltipDirective,
        ReportMetricGuideComponent,
    ],
})
export class CateringReportItemsComponent {
    private _report = inject(CateringReportStateService);
    private _org = inject(OrganisationService);

    public readonly print = input(false);
    public readonly table_metric_guide = TABLE_METRIC_GUIDE;
    public readonly items = this._report.catering_items;

    public get code() {
        return this._org.currency_code;
    }

    public options(opts: CateringOption[]) {
        return opts.map((_) => _.name).join('\n');
    }
}
