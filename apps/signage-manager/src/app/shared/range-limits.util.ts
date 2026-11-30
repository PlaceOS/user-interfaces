import {
    LogicFn,
    MAX,
    MAX_NUMBER,
    metadata,
    MIN,
    MIN_NUMBER,
    PathKind,
    SchemaPath,
    SchemaPathRules,
} from '@angular/forms/signals';

/**
 * Set the `min` and `max` of a range input from its form schema. A template
 * cannot bind them on an input with `[formField]`. Unlike the `min()` and
 * `max()` rules, a stored value out of the range stays valid.
 * @param path Field of the range input
 * @param min Lowest value of the range
 * @param max Highest value of the range
 */
export function rangeLimits<K extends PathKind>(
    path: SchemaPath<number, SchemaPathRules.Supported, K>,
    min: LogicFn<number, number, K>,
    max: LogicFn<number, number, K>,
) {
    metadata(path, MIN_NUMBER, min);
    metadata(path, MIN, () => MIN_NUMBER);
    metadata(path, MAX_NUMBER, max);
    metadata(path, MAX, () => MAX_NUMBER);
}
