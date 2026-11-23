import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import {
    AsyncHandler,
    OrganisationService,
    withTimeout,
} from '@placeos/common';
import { IconComponent, SafePipe, SpinnerComponent } from '@placeos/components';
import { metadata } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { StagehandPageComponent } from './ui/stagehand-page.component';

/** Time before a stalled load shows the error state */
const LOAD_TIMEOUT_MS = 15 * 1000;

interface RecorderStreamImage {
    id: string;
    name: string;
    ip_address: string;
}

interface RecorderStreamMetadata {
    domain: string;
    api_path: string;
    images: RecorderStreamImage[];
}

@Component({
    selector: `recorder-grid-view`,
    template: `
        <stagehand-page heading="Recorder Streams">
            @if (state() === 'loading') {
                <div class="flex h-48 w-full items-center justify-center">
                    <app-spinner
                        label="Loading recorder streams"
                        [diameter]="36"
                    />
                </div>
            } @else if (state() === 'ready') {
                <div
                    class="grid min-h-full w-full grid-cols-1 gap-4 p-4 sm:grid-cols-3"
                >
                    @for (image of images(); track image.id) {
                        <div
                            class="border-base-300 bg-base-100 relative min-h-[25vh] overflow-hidden rounded-xl border"
                            animate.enter="stagehand-fade-in"
                        >
                            <div
                                class="bg-base-300 absolute inset-2 overflow-hidden rounded-lg"
                            >
                                <img
                                    class="h-full w-full object-contain object-center"
                                    [alt]="
                                        'Recorder stream preview for ' +
                                        image.name
                                    "
                                    [src]="image.url | safe: 'url'"
                                />
                            </div>
                            <div
                                class="overflow bg-base-400 bg-opacity-30 absolute bottom-4 left-1/2 -translate-x-1/2 rounded-sm px-2 py-1 text-xs"
                            >
                                {{ image.name }}
                            </div>
                        </div>
                    }
                </div>
            } @else {
                <div
                    class="stagehand-subtle flex h-full w-full flex-col items-center justify-center space-y-4 p-12 text-center"
                >
                    <icon class="text-8xl">videocam_off</icon>
                    <p>
                        {{
                            state() === 'error'
                                ? 'Could not load the recorder streams'
                                : 'No recorder streams are set up'
                        }}
                    </p>
                </div>
            }
        </stagehand-page>
    `,
    styles: ``,
    imports: [
        StagehandPageComponent,
        SafePipe,
        IconComponent,
        SpinnerComponent,
    ],
})
export class RecorderGridViewComponent extends AsyncHandler implements OnInit {
    private _org = inject(OrganisationService);
    private _destroy_ref = inject(DestroyRef);

    public readonly images = signal([]);
    /** What the page shows: the streams, or why there are none */
    public readonly state = signal<'loading' | 'ready' | 'empty' | 'error'>(
        'loading',
    );
    public domain = '';
    public api_path = '';
    public image_data = [];
    public refresh_index = 0;
    public readonly refresh_delay = 1000;

    public async ngOnInit() {
        try {
            const block = await withTimeout(
                this._org
                    .waitUntilInitialised()
                    .then(() =>
                        metadata
                            .show({
                                id: this._org.organisation.id,
                                name: 'recorder-streams',
                            })
                            .then(orThrow),
                    )
                    .then((data) => data['recorder-streams']),
                LOAD_TIMEOUT_MS,
            );
            // The page closed while loading: start no refresh timers
            if (this._destroy_ref.destroyed) return;
            const details = block?.details;
            // The metadata is JSON that this app writes, so it has this shape
            const { domain, api_path, images } = (
                details && typeof details === 'object' ? details : {}
            ) as Partial<RecorderStreamMetadata>;
            // Streams load only from a recorder host set in the metadata
            if (!domain || !images?.length) return this.state.set('empty');
            this.domain = domain;
            this.api_path = api_path;
            this.image_data = images;
            this.refresh();
            this.state.set('ready');
        } catch {
            this.state.set('error');
        }
    }

    public refresh_image() {
        this.images.update((images) => {
            if (images.length <= 0) return images;
            let index = this.refresh_index;
            if (index >= images.length || index < 0) index = 0;
            // the id stays the same, so only the image's source changes
            images[index].url = `${images[index].raw_url}&t=${Date.now()}`;
            this.refresh_index = index + 1;
            return [...images];
        });
        this.timeout(
            'refresh_image',
            () => this.refresh_image(),
            this.refresh_delay,
        );
    }

    public refresh() {
        const image_list = [];
        for (const image of this.image_data) {
            const { name, ip_address, id } = image;
            const request_path = this.api_path
                .replace('{IP_ADDRESS}', encodeURIComponent(ip_address))
                .replace('{DEVICE_ID}', encodeURIComponent(id));
            image_list.push({
                id: `${ip_address}+${id}`,
                name,
                raw_url: `https://${this.domain}${request_path}`,
                url: `https://${this.domain}${request_path}`,
            });
        }
        this.images.set(image_list);
        this.refresh_image();
    }
}
