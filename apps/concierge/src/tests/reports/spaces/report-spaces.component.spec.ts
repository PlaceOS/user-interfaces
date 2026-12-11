import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent, MockProvider } from 'ng-mocks';
import { BehaviorSubject } from 'rxjs';

import { ReportMetricGuideComponent } from 'apps/concierge/src/app/reports/report-metric-guide.component';
import { ReportUsageChartsComponent } from 'apps/concierge/src/app/reports/report-usage-charts.component';
import { ReportUsageListComponent } from 'apps/concierge/src/app/reports/report-usage-list.component';
import { ReportsOptionsComponent } from 'apps/concierge/src/app/reports/reports-options.component';
import { ReportsStateService } from 'apps/concierge/src/app/reports/reports-state.service';
import { ReportSpacesOverallComponent } from 'apps/concierge/src/app/reports/spaces/report-spaces-overall.component';
import { ReportSpacesSpaceListingComponent } from 'apps/concierge/src/app/reports/spaces/report-spaces-space-listing.component';
import { ReportSpacesUserListingComponent } from 'apps/concierge/src/app/reports/spaces/report-spaces-user-listing.component';
import { ReportSpacesComponent } from 'apps/concierge/src/app/reports/spaces/report-spaces.component';

describe('ReportSpacesComponent', () => {
    let spectator: Spectator<ReportSpacesComponent>;
    let query_params: BehaviorSubject<unknown>;
    let stats: ReturnType<typeof signal<unknown>>;
    let loading: ReturnType<typeof signal<string>>;
    let set_options: unknown;
    let generate: unknown;
    let download: unknown;

    const createComponent = createComponentFactory({
        component: ReportSpacesComponent,
        declarations: [
            MockComponent(ReportsOptionsComponent),
            MockComponent(ReportMetricGuideComponent),
            MockComponent(ReportSpacesOverallComponent),
            MockComponent(ReportUsageChartsComponent),
            MockComponent(ReportUsageListComponent),
            MockComponent(ReportSpacesSpaceListingComponent),
            MockComponent(ReportSpacesUserListingComponent),
        ],
        providers: [
            MockProvider(ReportsStateService, {
                stats: signal<unknown>({ count: 0 }),
                loading: signal(''),
                setOptions: vi.fn(),
                generateReport: vi.fn(),
                downloadReport: vi.fn(),
            }),
            MockProvider(ActivatedRoute, {
                queryParamMap: new BehaviorSubject(convertToParamMap({})),
            }),
        ],
    });

    beforeEach(() => {
        query_params = new BehaviorSubject(
            convertToParamMap({
                start: '100',
                end: '200',
                zone_ids: 'lvl-1,lvl-2',
            }),
        );
        stats = signal<unknown>({ count: 0 });
        loading = signal('');
        set_options = vi.fn();
        generate = vi.fn();
        download = vi.fn();
        spectator = createComponent({
            providers: [
                {
                    provide: ReportsStateService,
                    useValue: {
                        stats,
                        loading,
                        setOptions: set_options,
                        generateReport: generate,
                        downloadReport: download,
                    },
                },
                {
                    provide: ActivatedRoute,
                    useValue: { queryParamMap: query_params },
                },
            ],
        });
    });

    it('should default the report type to events on init', () => {
        expect(set_options).toHaveBeenCalledWith({ type: 'events' });
    });

    it('should apply query params to the report options', () => {
        expect(set_options).toHaveBeenCalledWith({
            start: 100,
            end: 200,
            zones: ['lvl-1', 'lvl-2'],
        });
    });

    it('should clear zones when the query params omit them', () => {
        query_params.next(convertToParamMap({ start: '100', end: '200' }));
        expect(set_options).toHaveBeenCalledWith({
            start: 100,
            end: 200,
            zones: [],
        });
    });

    it('should derive total_count and has_data from the report stats', () => {
        expect(spectator.component.total_count()).toBe(0);
        expect(spectator.component.has_data()).toBe(false);
        stats.set({ total_count: 12, count: 9 });
        expect(spectator.component.total_count()).toBe(12);
        expect(spectator.component.has_data()).toBe(true);
    });

    it('should fall back to count when total_count is absent', () => {
        stats.set({ count: 5 });
        expect(spectator.component.total_count()).toBe(5);
    });

    it('should generate and download the report from the report options', () => {
        // The mocked child, so the test sends its real outputs
        const options = () => spectator.query(ReportsOptionsComponent)!;
        options().generate.emit();
        expect(generate).toHaveBeenCalledTimes(1);
        expect(download).not.toHaveBeenCalled();

        options().download.emit();
        expect(download).toHaveBeenLastCalledWith(false);

        options().downloadWithoutCancelled.emit();
        expect(download).toHaveBeenLastCalledWith(true);
    });
});
