import { Component, computed, input } from '@angular/core';
import {
    AuthenticatedImageDirective,
    TranslatePipe,
} from '@placeos/components';

const DARK_INK = '#111111';
const LIGHT_INK = '#FFFFFF';
/** Ground of a poster whose main colour is not a valid value */
const FALLBACK_GROUND = '#1B2420';
const HEX_COLOUR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Rows of seats on the poster, front row last */
const SEATS = [0, 1, 2].flatMap((row) =>
    Array.from({ length: 7 }, (_, column) => ({
        x: column * 48 + (row % 2 ? 0 : 24) - 8,
        y: 40 + row * 44,
        // The seat that takes the accent colour
        taken: row === 1 && column === 4,
    })),
);

/** Relative luminance of a hex colour, from 0 for black to 1 for white */
function luminance(hex: string) {
    const digits = hex.slice(1);
    const full =
        digits.length === 3
            ? digits.replace(/./g, (digit) => digit + digit)
            : digits;
    const [red, green, blue] = [0, 2, 4].map((start) => {
        const value = parseInt(full.slice(start, start + 2), 16) / 255;
        return value <= 0.04045
            ? value / 12.92
            : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** Black or white, whichever has more contrast on a hex colour */
export function inkOn(hex: string) {
    // Contrast with black and with white is equal at this luminance
    return luminance(hex) > 0.179 ? DARK_INK : LIGHT_INK;
}

/**
 * Sample poster in the colours, font and logo of a brand kit, so the parts
 * can be judged together. It does not show what image generation makes.
 */
@Component({
    selector: 'brand-poster',
    template: `
        <div
            class="border-base-300 flex aspect-[4/5] w-full flex-col overflow-hidden rounded-lg border"
            [style.font-family]="font()"
        >
            <div
                class="relative flex min-h-0 flex-1 flex-col p-6"
                data-poster-ground
                [style.background-color]="ground()"
                [style.color]="ink()"
            >
                <p class="text-4xl leading-tight font-bold text-balance">
                    {{ 'SIGNAGE_MANAGER.BRAND_POSTER_TITLE' | translate }}
                </p>
                <p class="mt-3 text-base">
                    {{ 'SIGNAGE_MANAGER.BRAND_POSTER_DETAIL' | translate }}
                </p>
                <svg
                    class="absolute inset-x-0 bottom-0 w-full"
                    viewBox="0 0 320 144"
                    aria-hidden="true"
                >
                    @for (seat of seats; track $index) {
                        <path
                            [attr.d]="
                                'M' +
                                seat.x +
                                ' ' +
                                (seat.y + 60) +
                                'v-42a18 18 0 0 1 36 0v42z'
                            "
                            [attr.fill]="seat.taken ? accent() : seat_colour()"
                            [attr.stroke]="ground()"
                            stroke-width="3"
                        />
                    }
                </svg>
            </div>
            <div
                class="flex h-20 shrink-0 items-center px-6 py-4"
                [style.background-color]="logo().ground"
                [style.color]="logo().ink"
            >
                @if (logo().url) {
                    <img
                        auth
                        [source]="logo().url"
                        class="max-h-full max-w-[60%]"
                        alt=""
                    />
                } @else {
                    <span class="truncate text-lg font-bold">{{
                        organisation() ||
                            ('SIGNAGE_MANAGER.BRAND_ORGANISATION' | translate)
                    }}</span>
                }
            </div>
        </div>
    `,
    imports: [AuthenticatedImageDirective, TranslatePipe],
})
export class BrandPosterComponent {
    public readonly organisation = input('');
    /** Hex colours in palette order. Values that are not valid are not used. */
    public readonly colours = input<readonly string[]>([]);
    public readonly font = input('');
    /** URL of the logo for light backgrounds */
    public readonly logo_on_light = input('');
    /** URL of the logo for dark backgrounds */
    public readonly logo_on_dark = input('');

    public readonly seats = SEATS;
    public readonly ground = computed(() => this._colour(0) || FALLBACK_GROUND);
    public readonly ink = computed(() => inkOn(this.ground()));
    public readonly seat_colour = computed(
        () =>
            this._colour(1) ||
            `color-mix(in srgb, ${this.ink()} 25%, ${this.ground()})`,
    );
    public readonly accent = computed(() => this._colour(2) || this.ink());
    /** Logo with the ground that it is made for */
    public readonly logo = computed(() => {
        const dark = !this.logo_on_light() && !!this.logo_on_dark();
        return {
            url: this.logo_on_light() || this.logo_on_dark(),
            ground: dark ? FALLBACK_GROUND : LIGHT_INK,
            ink: DARK_INK,
        };
    });

    private _colour(index: number) {
        const value = this.colours()[index] || '';
        return HEX_COLOUR.test(value) ? value : '';
    }
}
