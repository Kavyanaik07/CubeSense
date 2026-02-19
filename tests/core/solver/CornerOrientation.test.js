import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { CornerOrientation } from '../../../core/solver/coordinates/CornerOrientation.js';

describe('CornerOrientation Coordinate', () => {

    it('Solved cube should encode to 0', () => {
        const cube = new CubieCube();
        expect(CornerOrientation.encode(cube)).toBe(0);
    });

    it('Encode → Decode should preserve cube', () => {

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

        const cube = new CubieCube(twistedState);

        const coord = CornerOrientation.encode(cube);
        const decoded = CornerOrientation.decode(coord);

        expect(decoded.equals(cube)).toBe(true);
    });
});