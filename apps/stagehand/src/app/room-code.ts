/** Longest scanned or typed code that is checked. Room links are shorter */
export const MAX_ROOM_CODE_LENGTH = 2048;
/** Most parts of a link that are compared with the room IDs */
const MAX_LINK_PARTS = 64;

/** The fields of a room that a room code can match */
export interface CodeRoom {
    id: string;
    name?: string;
    display_name?: string;
}

export type RoomCodeResult<T extends CodeRoom> =
    | { room: T }
    | { error: 'unknown' | 'other_site' };

/**
 * Finds the room of a scanned or typed room code. Only rooms in `rooms`
 * match, so a code can't open a room that the user can't support.
 * - A system ID, such as `sys-AbC123`, matches that room.
 * - With `match_names`, for typed codes, the name of one room matches that
 *   room. A name that more than one room has does not match.
 * - A link on the PlaceOS server matches the room whose ID is in the link,
 *   for example `https://server/control/#/tabbed/sys-AbC123`.
 *   A link to another site does not match.
 * The code is never opened as a link.
 */
export function findRoomByCode<T extends CodeRoom>(
    code: string,
    rooms: readonly T[],
    server_origin: string,
    match_names = false,
): RoomCodeResult<T> {
    const text = (code || '').trim();
    if (!text || text.length > MAX_ROOM_CODE_LENGTH)
        return { error: 'unknown' };
    const link = parseLink(text);
    if (link && link.origin !== server_origin) return { error: 'other_site' };
    const parts = link ? linkParts(link) : [text];
    for (const part of parts) {
        const room = rooms.find((r) => r.id === part);
        if (room) return { room };
    }
    if (!link && match_names) {
        const name = text.toLowerCase();
        const named = rooms.filter(
            (r) =>
                r.name?.toLowerCase() === name ||
                r.display_name?.toLowerCase() === name,
        );
        if (named.length === 1) return { room: named[0] };
    }
    return { error: 'unknown' };
}

/** The text as a web link, or null when it is not one */
function parseLink(text: string): URL | null {
    if (!/^https?:\/\//i.test(text)) return null;
    try {
        return new URL(text);
    } catch {
        return null;
    }
}

/** Parts of the path, query and hash of a link */
function linkParts(link: URL): string[] {
    const parts = `${link.pathname}?${link.search}#${link.hash}`
        .split(/[/?&=#]/)
        .filter((part) => part)
        .slice(0, MAX_LINK_PARTS);
    return parts.map((part) => {
        try {
            return decodeURIComponent(part);
        } catch {
            return part;
        }
    });
}
