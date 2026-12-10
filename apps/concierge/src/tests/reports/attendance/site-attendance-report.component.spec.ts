import { signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { OrganisationService } from '@placeos/common';
import { SiteAttendanceReportComponent } from 'apps/concierge/src/app/reports/attendance/site-attendance-report.component';
import {
    EMPTY_REPORT,
    SiteAttendanceReportService,
} from 'apps/concierge/src/app/reports/attendance/site-attendance-report.service';
import { MockComponent, MockProvider } from 'ng-mocks';

import { ReportsOptionsComponent } from 'apps/concierge/src/app/reports/reports-options.component';

describe('SiteAttendanceReportComponent', () => {
    let spectator: Spectator<SiteAttendanceReportComponent>;
    let query_params: BehaviorSubject<unknown>;
    let report: ReturnType<typeof signal<unknown>>;
    let loading: ReturnType<typeof signal<boolean>>;
    let active_building: ReturnType<typeof signal<unknown>>;

    const createComponent = createComponentFactory({
        component: SiteAttendanceReportComponent,
        shallow: true,
        detectChanges: false,
        // A mock of the options bar, so the tests can send its outputs
        overrideComponents: [
            [
                SiteAttendanceReportComponent,
                {
                    remove: { imports: [ReportsOptionsComponent] },
                    add: { imports: [MockComponent(ReportsOptionsComponent)] },
                },
            ],
        ],
        providers: [
            MockProvider(SiteAttendanceReportService, {
                report: signal(EMPTY_REPORT),
                loading: signal(false),
                setOptions: vi.fn(),
                downloadReport: vi.fn(),
                generateReport: vi.fn(),
            }),
            MockProvider(OrganisationService, {
                initialised: signal(true),
                waitUntilInitialised: () => Promise.resolve(),
                active_building: signal({ id: 'building-1' }),
                active_region: signal({ id: 'region-1' }),
                levelsForBuilding: vi.fn(() => []),
                levelsForRegion: vi.fn(() => []),
                levelWithID: vi.fn(() => ({ parent_id: 'building-1' })),
                buildings: [{ id: 'building-1' }],
            } as any),
            MockProvider(Router, { navigate: vi.fn() }),
            MockProvider(ActivatedRoute, {
                queryParamMap: new BehaviorSubject(convertToParamMap({})),
                snapshot: { queryParamMap: convertToParamMap({}) },
            } as any),
        ],
    });

    beforeEach(() => {
        query_params = new BehaviorSubject(
            convertToParamMap({
                start: '100',
                end: '200',
                zone_ids: 'level-1,level-2',
            }),
        );
        report = signal(EMPTY_REPORT);
        loading = signal(false);
        active_building = signal({ id: 'building-1' });
        spectator = createComponent({
            providers: [
                {
                    provide: SiteAttendanceReportService,
                    useValue: {
                        report,
                        loading,
                        setOptions: vi.fn(),
                        downloadReport: vi.fn(),
                        generateReport: vi.fn(),
                    },
                },
                {
                    provide: OrganisationService,
                    useValue: {
                        initialised: signal(true),
                        waitUntilInitialised: () => Promise.resolve(),
                        active_building,
                        active_region: signal({ id: 'region-1' }),
                        levelsForBuilding: vi.fn(() => []),
                        levelsForRegion: vi.fn(() => []),
                        levelWithID: vi.fn(() => ({
                            parent_id: 'building-1',
                        })),
                        buildings: [{ id: 'building-1' }],
                    },
                },
                {
                    provide: ActivatedRoute,
                    useValue: {
                        queryParamMap: query_params,
                        snapshot: {
                            queryParamMap: query_params.getValue(),
                            queryParams: {
                                start: '100',
                                end: '200',
                                zone_ids: 'level-1,level-2',
                            },
                        },
                    },
                },
            ],
        });
        spectator.detectChanges();
    });

    it('should apply query params to report options', () => {
        expect(
            spectator.inject(SiteAttendanceReportService).setOptions,
        ).toHaveBeenCalledWith({
            start: 100,
            end: 200,
            zones: ['level-1', 'level-2'],
        });
    });

    it('should expose report state and has_data from the service', () => {
        report.set({
            business_days: 1,
            total_attendance: 8,
            total_bookings: 6,
            active_types: 5,
            unique_people: 6,
            daily_attendance: [],
            cards: [],
            hosts: [],
            attendees: [],
        });
        spectator.detectChanges();

        expect(spectator.component.report().total_attendance).toBe(8);
        expect(spectator.component.has_data()).toBe(true);
    });

    it('should expose loading state from the service', () => {
        loading.set(true);
        spectator.detectChanges();

        expect(spectator.component.loading()).toBe(true);
    });

    it('should generate and download the report from the report options', () => {
        const service = spectator.inject(SiteAttendanceReportService);
        const options = spectator.query(ReportsOptionsComponent)!;
        options.generate.emit();
        expect(service.generateReport).toHaveBeenCalledTimes(1);
        expect(service.downloadReport).not.toHaveBeenCalled();

        options.download.emit();
        expect(service.downloadReport).toHaveBeenCalledTimes(1);
    });

    it('should clear zones when query params do not include them', () => {
        query_params.next(convertToParamMap({ start: '100', end: '200' }));
        spectator.detectChanges();

        expect(
            spectator.inject(SiteAttendanceReportService).setOptions,
        ).toHaveBeenCalledWith({ start: 100, end: 200, zones: [] });
    });
});
