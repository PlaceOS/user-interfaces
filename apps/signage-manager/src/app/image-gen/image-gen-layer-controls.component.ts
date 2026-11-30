import { Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';

import { BRAND_FONTS } from '../branding/brand-fonts';
import {
    ImageGenBrandKit,
    ImageGenLayerState,
    ImageGenTextBlock,
    ImageGenTextRole,
} from './image-gen.types';
import { hexColour } from './image-gen.util';

/** first block sits under the top left margin, each next one below it */
const FIRST_Y = 0.06;
const BLOCK_GAP = 0.18;

export function newTextBlock(
    role: ImageGenTextRole,
    index = 0,
): ImageGenTextBlock {
    return {
        id: `${Date.now()}-${Math.round(Math.random() * 1e6)}`,
        text: '',
        role,
        x: 0.06,
        y: FIRST_Y + BLOCK_GAP * index,
        align: 'left',
        colour: '#ffffff',
        font: '',
        panel: true,
    };
}

/**
 * The words and the logo, as a sidebar panel beside the preview.
 */
@Component({
    selector: 'image-gen-layer-controls',
    template: `
        <div class="flex flex-col gap-3">
            <p class="text-base-content/60 m-0 text-xs">
                {{ 'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_DRAG_HINT' | translate }}
            </p>

            @for (block of state().blocks; track block.id) {
                <div
                    class="border-base-300 flex flex-col gap-2 rounded-lg border p-3"
                >
                    <div class="flex items-start gap-2">
                        <app-form-field class="no-subscript flex-1">
                            <textarea
                                rows="2"
                                [ngModel]="block.text"
                                (ngModelChange)="
                                    patchBlock(block.id, { text: $event })
                                "
                                [placeholder]="
                                    placeholderFor(block.role) | translate
                                "
                                [attr.aria-label]="
                                    placeholderFor(block.role) | translate
                                "
                            ></textarea>
                        </app-form-field>
                        <button
                            icon
                            default
                            error
                            type="button"
                            [disabled]="state().blocks.length < 2"
                            [appTooltip]="
                                'SIGNAGE_MANAGER.IMAGE_GEN_REMOVE_TEXT'
                                    | translate
                            "
                            (click)="removeBlock(block.id)"
                            [attr.aria-label]="
                                'SIGNAGE_MANAGER.IMAGE_GEN_REMOVE_TEXT'
                                    | translate
                            "
                        >
                            <icon>delete</icon>
                        </button>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <app-form-field class="no-subscript w-32">
                            <app-select
                                [ngModel]="block.role"
                                (ngModelChange)="
                                    patchBlock(block.id, { role: $event })
                                "
                                [aria-label]="
                                    'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_SIZE'
                                        | translate
                                "
                            >
                                <app-option value="headline">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_ROLE_HEADLINE'
                                        | translate
                                }}</app-option>
                                <app-option value="subheading">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_ROLE_SUBHEADING'
                                        | translate
                                }}</app-option>
                                <app-option value="body">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_ROLE_BODY'
                                        | translate
                                }}</app-option>
                            </app-select>
                        </app-form-field>

                        <app-form-field class="no-subscript w-32">
                            <app-select
                                [ngModel]="block.align"
                                (ngModelChange)="
                                    patchBlock(block.id, { align: $event })
                                "
                                [aria-label]="
                                    'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_ALIGN'
                                        | translate
                                "
                            >
                                <app-option value="left">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_ALIGN_LEFT'
                                        | translate
                                }}</app-option>
                                <app-option value="centre">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_ALIGN_CENTRE'
                                        | translate
                                }}</app-option>
                                <app-option value="right">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_ALIGN_RIGHT'
                                        | translate
                                }}</app-option>
                            </app-select>
                        </app-form-field>

                        <app-form-field class="no-subscript w-full">
                            <app-select
                                [ngModel]="block.font"
                                (ngModelChange)="
                                    patchBlock(block.id, { font: $event })
                                "
                                [aria-label]="
                                    'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_FONT'
                                        | translate
                                "
                            >
                                <app-option value="">{{
                                    brand_font_label() | translate
                                }}</app-option>
                                @for (option of fonts; track option.family) {
                                    @if (option.family) {
                                        <app-option [value]="option.family">{{
                                            option.label
                                        }}</app-option>
                                    }
                                }
                            </app-select>
                        </app-form-field>
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        @for (colour of palette(); track colour) {
                            <button
                                type="button"
                                class="border-base-300 ring-primary ring-offset-base-100 h-6 w-6 rounded-full border ring-offset-2"
                                [style.background]="colour"
                                [class.ring-2]="block.colour === colour"
                                [attr.aria-pressed]="block.colour === colour"
                                (click)="patchBlock(block.id, { colour })"
                                [attr.aria-label]="colour"
                            ></button>
                        }
                        <input
                            type="color"
                            class="border-base-300 h-6 w-8 cursor-pointer rounded border bg-transparent p-0"
                            [value]="block.colour"
                            (input)="setBlockColour(block.id, $event)"
                            [appTooltip]="
                                'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_ANY_COLOUR'
                                    | translate
                            "
                            [attr.aria-label]="
                                'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_ANY_COLOUR'
                                    | translate
                            "
                        />
                        <label class="flex items-center gap-2"
                            ><input
                                type="checkbox"
                                role="switch"
                                [ngModel]="block.panel"
                                (ngModelChange)="
                                    patchBlock(block.id, { panel: $event })
                                "
                            />
                            {{
                                'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_PANEL'
                                    | translate
                            }}
                        </label>
                    </div>
                </div>
            }

            <button
                btn
                ripple
                type="button"
                class="inverse self-start"
                (click)="addBlock()"
            >
                {{ 'SIGNAGE_MANAGER.IMAGE_GEN_ADD_TEXT' | translate }}
            </button>

            <div
                class="border-base-300 flex flex-wrap items-center gap-3 rounded-lg border p-3"
            >
                @if (!has_logo()) {
                    <span class="text-sm">{{
                        no_logo_note() | translate
                    }}</span>
                    @if (can_set_logo()) {
                        <button
                            btn
                            ripple
                            type="button"
                            class="inverse"
                            [disabled]="uploading()"
                            (click)="logo_input.click()"
                        >
                            {{
                                (uploading()
                                    ? 'SIGNAGE_MANAGER.IMAGE_GEN_LOGO_UPLOADING'
                                    : 'SIGNAGE_MANAGER.IMAGE_GEN_ADD_LOGO'
                                ) | translate
                            }}
                        </button>
                    }
                } @else {
                    <label class="flex items-center gap-2"
                        ><input
                            type="checkbox"
                            role="switch"
                            [ngModel]="state().logo"
                            (ngModelChange)="patch({ logo: $event })"
                        />
                        {{ 'SIGNAGE_MANAGER.IMAGE_GEN_SHOW_LOGO' | translate }}
                    </label>
                    @if (state().logo) {
                        <app-form-field class="no-subscript w-36">
                            <app-select
                                [ngModel]="state().logo_position"
                                (ngModelChange)="
                                    patch({ logo_position: $event })
                                "
                                [aria-label]="
                                    'SIGNAGE_MANAGER.IMAGE_GEN_LOGO_POSITION'
                                        | translate
                                "
                            >
                                <app-option value="bottom-right">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_POS_BOTTOM_RIGHT'
                                        | translate
                                }}</app-option>
                                <app-option value="bottom-left">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_POS_BOTTOM_LEFT'
                                        | translate
                                }}</app-option>
                                <app-option value="top-right">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_POS_TOP_RIGHT'
                                        | translate
                                }}</app-option>
                                <app-option value="top-left">{{
                                    'SIGNAGE_MANAGER.IMAGE_GEN_POS_TOP_LEFT'
                                        | translate
                                }}</app-option>
                            </app-select>
                        </app-form-field>

                        <!-- both versions exist, so which one is a real choice -->
                        @if (has_both_logos()) {
                            <app-form-field class="no-subscript w-44">
                                <app-select
                                    [ngModel]="state().logo_choice"
                                    (ngModelChange)="
                                        patch({ logo_choice: $event })
                                    "
                                    [aria-label]="
                                        'SIGNAGE_MANAGER.IMAGE_GEN_LOGO_VERSION'
                                            | translate
                                    "
                                >
                                    <app-option value="auto">{{
                                        'SIGNAGE_MANAGER.IMAGE_GEN_LOGO_AUTO'
                                            | translate
                                    }}</app-option>
                                    <app-option value="on_light">{{
                                        'SIGNAGE_MANAGER.BRAND_LOGO_ON_LIGHT'
                                            | translate
                                    }}</app-option>
                                    <app-option value="on_dark">{{
                                        'SIGNAGE_MANAGER.BRAND_LOGO_ON_DARK'
                                            | translate
                                    }}</app-option>
                                </app-select>
                            </app-form-field>
                        }
                    }
                }
                <input
                    #logo_input
                    type="file"
                    tabindex="-1"
                    aria-hidden="true"
                    class="sr-only"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    [attr.aria-label]="
                        'SIGNAGE_MANAGER.IMAGE_GEN_ADD_LOGO' | translate
                    "
                    (change)="pickLogo($event)"
                />
            </div>
        </div>
    `,
    imports: [
        FormsModule,
        IconComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        TooltipDirective,
        TranslatePipe,
    ],
})
export class ImageGenLayerControlsComponent {
    public readonly state = input.required<ImageGenLayerState>();
    public readonly logo_on_light = input<string>('');
    public readonly logo_on_dark = input<string>('');
    public readonly brand = input<ImageGenBrandKit | null>(null);
    public readonly uploading = input(false);
    public readonly can_set_logo = input(true);
    /** whether the brand kit can be changed by anyone */
    public readonly branding_editing = input(true);

    public readonly changed = output<ImageGenLayerState>();
    public readonly logo_picked = output<File>({ alias: 'logoPicked' });

    public readonly has_logo = computed(
        () => !!(this.logo_on_light() || this.logo_on_dark()),
    );
    public readonly has_both_logos = computed(
        () => !!this.logo_on_light() && !!this.logo_on_dark(),
    );

    /** points at the branding page only when someone can use it */
    public readonly no_logo_note = computed(() =>
        this.can_set_logo()
            ? 'SIGNAGE_MANAGER.IMAGE_GEN_NO_LOGO_YET'
            : this.branding_editing()
              ? 'SIGNAGE_MANAGER.IMAGE_GEN_NO_LOGO_ADMIN'
              : 'SIGNAGE_MANAGER.IMAGE_GEN_NO_LOGO_LOCKED',
    );

    public readonly fonts = BRAND_FONTS;

    /** names the face a block falls back to */
    public readonly brand_font_label = computed(() => {
        const font = this.brand()?.font;
        const family = typeof font === 'string' ? font : font?.family;
        return family || 'SIGNAGE_MANAGER.IMAGE_GEN_TEXT_BRAND_FONT';
    });

    /** white, near black, then the brand's own, each once and as `#rrggbb` */
    public readonly palette = computed(() => {
        const colours = Object.values(this.brand()?.palette || {});
        return [
            ...new Set(
                ['#ffffff', '#1b2420', ...colours]
                    .map(hexColour)
                    .filter(Boolean),
            ),
        ];
    });

    public patch(changes: Partial<ImageGenLayerState>) {
        this.changed.emit({ ...this.state(), ...changes });
    }

    public patchBlock(id: string, changes: Partial<ImageGenTextBlock>) {
        this.patch({
            blocks: this.state().blocks.map((block) =>
                block.id === id ? { ...block, ...changes } : block,
            ),
        });
    }

    public setBlockColour(id: string, event: Event) {
        const input = event.target;
        if (input instanceof HTMLInputElement) {
            this.patchBlock(id, { colour: input.value });
        }
    }

    public addBlock() {
        const blocks = this.state().blocks;
        const role: ImageGenTextRole =
            blocks.length === 1 ? 'subheading' : 'body';
        this.patch({ blocks: [...blocks, newTextBlock(role, blocks.length)] });
    }

    public removeBlock(id: string) {
        if (this.state().blocks.length < 2) return;
        this.patch({
            blocks: this.state().blocks.filter((block) => block.id !== id),
        });
    }

    public pickLogo(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        input.value = '';
        if (file) this.logo_picked.emit(file);
    }

    public placeholderFor(role: ImageGenTextRole) {
        return role === 'headline'
            ? 'SIGNAGE_MANAGER.IMAGE_GEN_HEADLINE'
            : role === 'subheading'
              ? 'SIGNAGE_MANAGER.IMAGE_GEN_SUBHEADING'
              : 'SIGNAGE_MANAGER.IMAGE_GEN_BODY_TEXT';
    }
}
