import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent, MockProvider } from 'ng-mocks';
import { BehaviorSubject } from 'rxjs';

import { ParkingReportChartsComponent } from 'apps/concierge/src/app/reports/parking/parking-report-charts.component';
import { ParkingReportDailyUsageComponent } from 'apps/concierge/src/app/reports/parking/parking-report-daily-usage.component';
import { ParkingReportListComponent } from 'apps/concierge/src/app/reports/parking/parking-report-list.component';
import { ParkingReportOverallComponent } from 'apps/concierge/src/app/reports/parking/parking-report-overall.component';
import { ParkingReportComponent } from 'apps/concierge/src/app/reports/parking/parking-report.component';
import { ParkingReportService } from 'apps/concierge/src/app/reports/parking/parking-report.service';
import { ReportMetricGuideComponent } from 'apps/concierge/src/app/reports/report-metric-guide.component';
import { ReportsOptionsComponent } from 'apps/concierge/src/app/reports/reports-options.component';

describe('ParkingReportComponent', () => {
    let spectator: Spectator<ParkingReportComponent>;
    let query_params: BehaviorSubject<unknown>;
    let bookings: ReturnType<typeof signal<unknown[]>>;
    let set_options: unknown;
    let generate: unknown;
    let download: unknown;

    const createComponent = createComponentFactory({
        component: ParkingReportComponent,
        declarations: [
            MockComponent(ReportsOptionsComponent),
            MockComponent(ReportMetricGuideComponent),
            MockComponent(ParkingReportOverallComponent),
            MockComponent(ParkingReportChartsComponent),
            MockComponent(ParkingReportListComponent),
            MockComponent(ParkingReportDailyUsageComponent),
        ],
        providers: [
            MockProvider(ParkingReportService, {
                bookings: signal<any[]>([]),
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
        bookings = signal<unknown[]>([]);
        set_options = vi.fn();
        generate = vi.fn();
        download = vi.fn();
        spectator = createComponent({
            providers: [
                {
                    provide: ParkingReportService,
                    useValue: {
                        bookings,
                        loading: signal(''),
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

    it('should expose the booking count as the total', () => {
        bookings.set([{ asset_id: 'a' }, { asset_id: 'b' }]);
        expect(spectator.component.total_count()).toBe(2);
    });

    it('should generate and download the report from the report options', () => {
        // The mocked child, so the test sends its real outputs
        const options = () => spectator.query(ReportsOptionsComponent)!;
        options().generate.emit();
        expect(generate).toHaveBeenCalledTimes(1);
        expect(download).not.toHaveBeenCalled();

        options().download.emit();
        expect(download).toHaveBeenCalledTimes(1);
    });
});
