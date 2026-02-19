// tests/core/facelet/FaceletConversion.test.js
// Purpose: Comprehensive tests for geometric mapping and orientation

import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { FaceletCube } from '../../../core/facelet/FaceletCube.js';
import { cubieToFacelet, faceletToCubie } from '../../../core/facelet/conversion.js';
import { MoveApplier } from '../../../core/moves/MoveApplier.js';

describe('Facelet Conversion - Full Geometric Mapping', () => {

    it('Solved Cubie → Facelet → Cubie should remain solved', () => {
        const original = new CubieCube();
        const facelet = cubieToFacelet(original);
        const converted = faceletToCubie(facelet);
        expect(converted.equals(original)).toBe(true);
    });

    // ✅ Correct U move verification
    it('U move should rotate top-layer side stickers', () => {
        const cube = new CubieCube();
        const moved = cube.applyMove('U');

        const facelet = cubieToFacelet(moved);
        const original = cubieToFacelet(cube);

        // Center of U face stays U
        expect(facelet.facelets[4]).toBe('U');

        // Front top row (18,19,20) should change
        let changed = false;
        for (let i = 18; i <= 20; i++) {
            if (facelet.facelets[i] !== original.facelets[i]) {
                changed = true;
                break;
            }
        }

        expect(changed).toBe(true);
    });

    it('U move applied to Facelet then converted should match Cubie', () => {
        const cube = new CubieCube();
        const moved = cube.applyMove('U');
        const faceletMoved = cubieToFacelet(moved);
        const converted = faceletToCubie(faceletMoved);
        expect(converted.equals(moved)).toBe(true);
    });

    it('R move should preserve conversion integrity', () => {
        const cube = new CubieCube();
        const moved = cube.applyMove('R');
        const facelet = cubieToFacelet(moved);
        const converted = faceletToCubie(facelet);
        expect(converted.equals(moved)).toBe(true);
    });

    it('F move should preserve conversion integrity', () => {
        const cube = new CubieCube();
        const moved = cube.applyMove('F');
        const facelet = cubieToFacelet(moved);
        const converted = faceletToCubie(facelet);
        expect(converted.equals(moved)).toBe(true);
    });

    it('Multiple moves should preserve conversion integrity', () => {
        const cube = new CubieCube();
        const moved = MoveApplier.applySequence(
            cube,
            ['R', 'U', "R'", "U'"]
        );

        const facelet = cubieToFacelet(moved);
        const converted = faceletToCubie(facelet);
        expect(converted.equals(moved)).toBe(true);
    });

    it('Should reject invalid center colors', () => {
        const facelets = new Array(54).fill('U');
        expect(() => {
            faceletToCubie(new FaceletCube(facelets));
        }).toThrow(/center color/);
    });

    it('FaceletCube should have exactly 54 facelets', () => {
        const cube = new CubieCube();
        const facelet = cubieToFacelet(cube);
        expect(facelet.facelets.length).toBe(54);
    });

    it('All facelets should contain valid colors', () => {
        const cube = new CubieCube();
        const facelet = cubieToFacelet(cube);
        const valid = ['U','R','F','D','L','B'];

        facelet.facelets.forEach(color => {
            expect(valid).toContain(color);
        });
    });
});

describe('Orientation Convention Verification', () => {

    it('Corner twist should round-trip correctly (valid sum)', () => {
        const twistedState = {
            corners: Array(8).fill().map((_, i) => {
                if (i === 0) return { piece: 0, orientation: 1 };
                if (i === 1) return { piece: 1, orientation: 2 };
                return { piece: i, orientation: 0 };
            }),
            edges: Array(12).fill().map((_, i) => ({
                piece: i,
                orientation: 0
            }))
        };

        const twisted = new CubieCube(twistedState);
        const facelet = cubieToFacelet(twisted);
        const converted = faceletToCubie(facelet);

        expect(converted.equals(twisted)).toBe(true);
    });

    it('Edge flip should round-trip correctly (valid sum)', () => {
        const flippedState = {
            corners: Array(8).fill().map((_, i) => ({
                piece: i,
                orientation: 0
            })),
            edges: Array(12).fill().map((_, i) => {
                if (i === 0 || i === 1)
                    return { piece: i, orientation: 1 };
                return { piece: i, orientation: 0 };
            })
        };

        const flipped = new CubieCube(flippedState);
        const facelet = cubieToFacelet(flipped);
        const converted = faceletToCubie(facelet);

        expect(converted.equals(flipped)).toBe(true);
    });

    it('F move orientation should round-trip correctly', () => {
        const cube = new CubieCube();
        const moved = cube.applyMove('F');
        const facelet = cubieToFacelet(moved);
        const converted = faceletToCubie(facelet);
        expect(converted.equals(moved)).toBe(true);
    });

    it('R move orientation should round-trip correctly', () => {
        const cube = new CubieCube();
        const moved = cube.applyMove('R');
        const facelet = cubieToFacelet(moved);
        const converted = faceletToCubie(facelet);
        expect(converted.equals(moved)).toBe(true);
    });

    it('Complex sequence should preserve orientation', () => {
        const cube = new CubieCube();
        const moved = MoveApplier.applySequence(
            cube,
            ['R','U',"R'","U'",'F','R','U',"R'","U'","F'"]
        );

        const facelet = cubieToFacelet(moved);
        const converted = faceletToCubie(facelet);

        expect(converted.equals(moved)).toBe(true);
    });
});