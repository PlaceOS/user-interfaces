import { Component, computed, input, model } from '@angular/core';
import { TranslatePipe } from '@placeos/components';
import {
    type VideoWallCell,
    videoWallCells,
    videoWallGrid,
    videoWallLayout,
} from './video-wall.util';

/** Width over height of one display of a wall */
const DISPLAY_ASPECT = 16 / 9;
/** Least height of a cell button, as a pointer target */
const MIN_TARGET_PX = 24;

/**
 * A video wall layout: a grid of displays and empty space.
 *
 * - `view` draws the layout as an image, with the display at `index`
 *   highlighted. Small sizes make an icon.
 * - `select` makes each display a button that sets `index`, to pick the
 *   position of a display in the wall.
 * - `edit` makes each cell a button that switches between a display and empty
 *   space, and updates `layout`.
 *
 * The buttons of `select` and `edit` keep a usable size, so a large layout
 * can be bigger than `size` and scrolls.
 */
@Component({
    selector: 'video-wall-layout',
    template: `
        <div
            class="m-auto grid shrink-0"
            [style.width.px]="width()"
            [style.height.px]="height()"
            [style.gap.px]="gap()"
            [style.grid-template-columns]="
                'repeat(' + grid().columns + ', 1fr)'
            "
            [style.grid-template-rows]="'repeat(' + grid().rows + ', 1fr)'"
            [attr.role]="mode() === 'view' ? 'img' : 'group'"
            [attr.aria-label]="label() || null"
        >
            @for (cell of grid().cells; track $index) {
                @if (mode() === 'view') {
                    <span
                        cell
                        class="block"
                        [class.rounded-sm]="!small()"
                        [class.rounded-[1px]]="small()"
                        [class]="cellClass(cell)"
                        [attr.highlight]="isHighlighted(cell) ? '' : null"
                    ></span>
                } @else if (mode() === 'select') {
                    @if (cell.display) {
                        <button
                            cell
                            type="button"
                            class="flex min-h-0 min-w-0 items-center justify-center rounded-sm border text-xs font-medium transition-colors"
                            [class]="cellClass(cell)"
                            [attr.aria-pressed]="isHighlighted(cell)"
                            [attr.aria-label]="
                                'SIGNAGE_MANAGER.VIDEO_WALL_POSITION'
                                    | translate
                                        : {
                                              position: cell.index + 1,
                                              count: grid().displays,
                                          }
                            "
                            (click)="index.set(cell.index)"
                        >
                            {{ cell.index + 1 }}
                        </button>
                    } @else {
                        <span cell class="block"></span>
                    }
                } @else {
                    <button
                        cell
                        type="button"
                        class="flex min-h-0 min-w-0 items-center justify-center rounded-sm border text-xs font-medium transition-colors"
                        [class]="cellClass(cell)"
                        [attr.aria-pressed]="cell.display"
                        [attr.aria-label]="
                            (cell.display
                                ? 'SIGNAGE_MANAGER.VIDEO_WALL_CELL_DISPLAY'
                                : 'SIGNAGE_MANAGER.VIDEO_WALL_CELL_EMPTY'
                            )
                                | translate
                                    : {
                                          row: cell.row + 1,
                                          column: cell.column + 1,
                                      }
                        "
                        (click)="toggle(cell)"
                    >
                        @if (cell.display) {
                            {{ cell.index + 1 }}
                        }
                    </button>
                }
            }
        </div>
    `,
    styles: [
        `
            :host {
                display: inline-flex;
                max-width: 100%;
                overflow: auto;
                flex-shrink: 0;
            }
        `,
    ],
    imports: [TranslatePipe],
    // Room for the 3px focus outline at a 2px offset, as the host can scroll
    host: { '[style.padding.px]': "mode() === 'view' ? null : 5" },
})
export class VideoWallLayoutComponent {
    /** The `sign_layout` of the zone. Blank is a single display */
    public readonly layout = model<string | null | undefined>('');
    /** Index of the highlighted or selected display, -1 for none */
    public readonly index = model(-1);
    public readonly mode = input<'view' | 'select' | 'edit'>('view');
    /** Width and height of the box that the layout fits in, in pixels */
    public readonly size = input(24);
    /** Label of the layout image or button group */
    public readonly label = input('');
    /**
     * Class of the highlighted display in `view` mode. Use `bg-current` on a
     * primary background.
     */
    public readonly highlight_class = input('bg-primary');

    public readonly grid = computed(() => videoWallGrid(this.layout()));
    /** Whether the layout is an icon, with thin gaps and no labels */
    public readonly small = computed(() => this.size() < 64);
    public readonly gap = computed(() => (this.small() ? 1 : 4));
    private readonly _cell_width = computed(() => {
        const { rows, columns } = this.grid();
        const size = this.size();
        const gap = this.gap();
        const min_width =
            this.mode() === 'view' ? 1 : MIN_TARGET_PX * DISPLAY_ASPECT;
        return Math.max(
            min_width,
            Math.min(
                (size - gap * (columns - 1)) / columns,
                ((size - gap * (rows - 1)) / rows) * DISPLAY_ASPECT,
            ),
        );
    });
    public readonly width = computed(
        () =>
            this._cell_width() * this.grid().columns +
            this.gap() * (this.grid().columns - 1),
    );
    public readonly height = computed(
        () =>
            (this._cell_width() / DISPLAY_ASPECT) * this.grid().rows +
            this.gap() * (this.grid().rows - 1),
    );

    public isHighlighted(cell: VideoWallCell) {
        return cell.display && cell.index === this.index();
    }

    public cellClass(cell: VideoWallCell) {
        if (this.mode() === 'edit') {
            return cell.display
                ? 'bg-secondary text-secondary-content border-secondary'
                : 'border-base-content/50 border-dashed bg-transparent';
        }
        if (this.isHighlighted(cell)) {
            return this.mode() === 'select'
                ? 'bg-primary text-primary-content border-primary'
                : this.highlight_class();
        }
        if (!cell.display) return 'bg-transparent';
        return this.mode() === 'select'
            ? 'bg-base-200 border-base-300 hover:bg-base-300'
            : 'bg-current opacity-35';
    }

    /** Switch a cell between a display and empty space */
    public toggle(cell: VideoWallCell) {
        // A wall keeps at least one display
        if (cell.display && this.grid().displays <= 1) return;
        const grid = videoWallCells(this.layout());
        grid[cell.row][cell.column] = !cell.display;
        this.layout.set(videoWallLayout(grid));
    }
}
