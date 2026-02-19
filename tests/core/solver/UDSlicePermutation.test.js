import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { UDSlicePermutation } from '../../../core/solver/coordinates/UDSlicePermutation.js';

describe('UDSlicePermutation Coordinate', () => {

    it('Solved cube should encode to 0', () => {
        const cube = new CubieCube();
        expect(UDSlicePermutation.encode(cube)).toBe(0);
    });

    it('Encode → Decode → Encode should preserve coordinate', () => {

        // Instead of manually swapping edges (illegal),
        // we test all 24 coordinates directly.

        for (let coord = 0; coord < 24; coord++) {

            const cube = UDSlicePermutation.decode(coord);
            const encoded = UDSlicePermutation.encode(cube);

            expect(encoded).toBe(coord);
        }
    });

    it('All coordinates must be within 0–23', () => {

        for (let coord = 0; coord < 24; coord++) {

            const cube = UDSlicePermutation.decode(coord);
            const encoded = UDSlicePermutation.encode(cube);

            expect(encoded).toBeGreaterThanOrEqual(0);
            expect(encoded).toBeLessThan(24);
        }
    });
});