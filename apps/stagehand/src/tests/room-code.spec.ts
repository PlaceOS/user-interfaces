import { findRoomByCode, MAX_ROOM_CODE_LENGTH } from '../app/room-code';

const SERVER = 'https://org.place.tech';
const rooms = [
    { id: 'sys-A1', name: 'alpha', display_name: 'Alpha Room' },
    { id: 'sys-B2', name: 'bravo' },
    { id: 'sys-C3', name: 'charlie' },
    { id: 'sys-C4', display_name: 'Charlie' },
];

describe('findRoomByCode', () => {
    it('should find a room by its system ID', () => {
        expect(findRoomByCode(' sys-B2 ', rooms, SERVER)).toEqual({
            room: rooms[1],
        });
    });

    it('should find a room by its typed name, ignoring case', () => {
        expect(findRoomByCode('alpha room', rooms, SERVER, true)).toEqual({
            room: rooms[0],
        });
        expect(findRoomByCode('BRAVO', rooms, SERVER, true)).toEqual({
            room: rooms[1],
        });
    });

    it('should not match a name in a scanned code', () => {
        expect(findRoomByCode('bravo', rooms, SERVER)).toEqual({
            error: 'unknown',
        });
    });

    it('should not match a name that more than one room has', () => {
        expect(findRoomByCode('charlie', rooms, SERVER, true)).toEqual({
            error: 'unknown',
        });
    });

    it('should find the room whose ID is in a link on the server', () => {
        const links = [
            `${SERVER}/control/#/tabbed/sys-A1`,
            `${SERVER}/backoffice/#/systems/sys-A1/modules`,
            `${SERVER}/kiosk/?system=sys-A1`,
        ];
        for (const link of links) {
            expect(findRoomByCode(link, rooms, SERVER)).toEqual({
                room: rooms[0],
            });
        }
    });

    it('should not match a room name in a link', () => {
        expect(findRoomByCode(`${SERVER}/alpha`, rooms, SERVER)).toEqual({
            error: 'unknown',
        });
    });

    it('should reject a link to another site, also with a known room ID', () => {
        expect(
            findRoomByCode('https://evil.example/#/sys-A1', rooms, SERVER),
        ).toEqual({ error: 'other_site' });
        expect(
            findRoomByCode('http://org.place.tech/#/sys-A1', rooms, SERVER),
        ).toEqual({ error: 'other_site' });
    });

    it('should reject a code that matches no room the user can support', () => {
        expect(findRoomByCode('sys-Z9', rooms, SERVER)).toEqual({
            error: 'unknown',
        });
        expect(findRoomByCode('', rooms, SERVER)).toEqual({
            error: 'unknown',
        });
    });

    it('should reject a code that is too long', () => {
        const code = `sys-A1${' '.repeat(MAX_ROOM_CODE_LENGTH)}x`;
        expect(findRoomByCode(code, rooms, SERVER)).toEqual({
            error: 'unknown',
        });
    });
});
