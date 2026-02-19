import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { CornerPermutation } from '../../../core/solver/coordinates/CornerPermutation.js';

describe('CornerPermutation Coordinate', () => {

    it('Solved cube should encode to 0', () => {
        const cube = new CubieCube();
        expect(CornerPermutation.encode(cube)).toBe(0);
    });

    it('Encode → Decode → Encode should preserve coordinate', () => {

        // Start from a VALID cube (use a legal move sequence)
        const cube = new CubieCube().applyMove('R').applyMove('U');

        const coord1 = CornerPermutation.encode(cube);

        const decoded = CornerPermutation.decode(coord1);

        const coord2 = CornerPermutation.encode(decoded);

        expect(coord2).toBe(coord1);
    });

});