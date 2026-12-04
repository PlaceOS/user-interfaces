import { isJsonRecord, type RequestOptions } from '@placeos/common';
import { type JsonValue, metadata, type Metadata } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
export { jsonList, toJsonValue } from '@placeos/common';

/**
 * The metadata `name` of the zone, system or user `id`. Rejects when the request fails.
 * When the item has no metadata with this name, it gives an empty metadata with
 * `details` set to `{}`, as `showMetadata` of 6.x did. A JSON string `details`
 * is parsed, as 6.x did. `options.signal` cancels the request.
 */
export async function showMetadata(
    id: string,
    name: string,
    options: RequestOptions = {},
): Promise<Metadata> {
    const item = (
        await metadata
            .show({ id, name }, { signal: options.signal })
            .then(orThrow)
    )[name];
    return {
        name,
        description: '',
        parent_id: id,
        schema_id: null,
        editors: [],
        modified_by_id: null,
        updated_at: 0,
        created_at: 0,
        ...item,
        details: parseDetails(item?.details),
    };
}

/**
 * The API can give `details` as a JSON string. 6.x parsed it, and 7.x gives the
 * string, so this parses it. A string that is not JSON stays as it is.
 */
function parseDetails(details: JsonValue | undefined): JsonValue {
    if (typeof details !== 'string') return details ?? {};
    try {
        const parsed: JsonValue = JSON.parse(details);
        return parsed ?? {};
    } catch {
        return details || {};
    }
}

/**
 * JSON that this app stores, as the record type `T`. Gives `{}` when the value is
 * not an object. See `jsonList`.
 */
export function jsonRecord<T extends object = Record<string, unknown>>(
    details: JsonValue,
): Partial<T> {
    if (!isJsonRecord(details)) return {};
    const record: object = details;
    return { ...record } as Partial<T>;
}
