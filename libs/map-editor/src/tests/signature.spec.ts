import { canonicalSignature, elementHash } from '../lib/signature';

function parse(body: string): Element {
    return new DOMParser().parseFromString(
        `<svg xmlns="http://www.w3.org/2000/svg">${body}</svg>`,
        'image/svg+xml',
    ).documentElement.firstElementChild as Element;
}

describe('canonicalSignature', () => {
    it('ignores attribute order, editor attributes and children', () => {
        const a = parse('<g id="a" fill="red"><rect/></g>');
        const b = parse(
            '<g fill="red" data-map-editor-anchor="e7" id="a"><circle/></g>',
        );
        expect(canonicalSignature(a)).toBe(canonicalSignature(b));
        expect(elementHash(a)).toBe(elementHash(b));
        b.setAttribute('fill', 'blue');
        expect(elementHash(a)).not.toBe(elementHash(b));
    });

    it('covers its own text but not the text of a child', () => {
        const text = parse('<text>Room <tspan>A</tspan></text>');
        const hash = elementHash(text);
        (text.firstElementChild as Element).textContent = 'B';
        expect(elementHash(text)).toBe(hash);
        (text.firstChild as Text).data = 'Hall ';
        expect(elementHash(text)).not.toBe(hash);
    });
});
