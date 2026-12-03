/** Most columns a list popup shows */
const MAX_COLUMNS = 3;

/**
 * Grid column classes for each column count. The strings are static so that
 * Tailwind finds them. Each extra column needs a wider screen, and the phone
 * layout (not `sm`) always uses one column.
 */
const COLUMN_CLASSES = [
    'grid-cols-1',
    'grid-cols-1 sm:md:grid-cols-2',
    'grid-cols-1 sm:md:grid-cols-2 sm:lg:grid-cols-3',
] as const;

/**
 * Grid column classes for a popup list with `count` items.
 * The popup adds one column for each `per_column` items, up to 3 columns.
 * Use on a `grid` element that holds the list items.
 */
export function popupColumnClasses(count: number, per_column: number): string {
    const columns = Math.min(
        MAX_COLUMNS,
        Math.max(1, Math.ceil(count / per_column)),
    );
    return COLUMN_CLASSES[columns - 1];
}
