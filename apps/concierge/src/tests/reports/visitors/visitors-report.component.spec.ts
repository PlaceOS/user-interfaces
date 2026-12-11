import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent, MockProvider } from 'ng-mocks';
import { BehaviorSubject } from 'rxjs';

import { ReportMetricGuideComponent } from 'apps/concierge/src/app/reports/report-metric-guide.component';
import { ReportsOptionsComponent } from 'apps/concierge/src/app/reports/reports-options.component';
import { VisitorReportDailyUsageComponent } from 'apps/concierge/src/app/reports/visitors/visitor-report-daily-usage.component';
import { VisitorReportListComponent } from 'apps/concierge/src/app/reports/visitors/visitor-report-list.component';
import { VisitorReportOverallComponent } from 'apps/concierge/src/app/reports/visitors/visitor-report-overall.component';
import { VisitorsReportComponent } from 'apps/concierge/src/app/reports/visitors/visitors-report.component';
import { VisitorsReportService } from 'apps/concierge/src/app/reports/visitors/visitors-report.service';

describe('VisitorsReportComponent', () => {
    let spectator: Spectator<VisitorsReportComponent>;
    let query_params: BehaviorSubject<unknown>;
    let bookings: ReturnType<typeof signal<unknown[]>>;
    let loading: ReturnType<typeof signal<boolean>>;
    let set_options: unknown;
    let generate: unknown;
    let download: unknown;

    const createComponent = createComponentFactory({
        component: VisitorsReportComponent,
        declarations: [
            MockComponent(ReportsOptionsComponent),
            MockComponent(ReportMetricGuideComponent),
            MockComponent(VisitorReportOverallComponent),
            MockComponent(VisitorReportDailyUsageComponent),
            MockComponent(VisitorReportListComponent),
        ],
        providers: [
            MockProvider(VisitorsReportService, {
                bookings: signal<any[]>([]),
                loading: signal(false),
                can_download: signal(false),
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
        bookings = signal<unknown[]>([]);
        loading = signal(false);
        set_options = vi.fn();
        generate = vi.fn();
        download = vi.fn();
        spectator = createComponent({
            providers: [
                {
                    provide: VisitorsReportService,
                    useValue: {
                        bookings,
                        loading,
                        can_download: signal(false),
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

    it('should expose the booking count and has_data flag', () => {
        expect(spectator.component.total_count()).toBe(0);
        expect(spectator.component.has_data()).toBe(false);
        bookings.set([{ asset_id: 'a' }]);
        expect(spectator.component.total_count()).toBe(1);
        expect(spectator.component.has_data()).toBe(true);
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
