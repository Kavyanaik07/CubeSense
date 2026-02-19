import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { EdgeOrientation } from '../../../core/solver/coordinates/EdgeOrientation.js';

describe('EdgeOrientation Coordinate', () => {

    it('Solved cube should encode to 0', () => {
        const cube = new CubieCube();
        expect(EdgeOrientation.encode(cube)).toBe(0);
    });

    it('Encode → Decode should preserve orientations', () => {

        const flippedState = {
            corners: Array(8).fill().map((_, i) => ({
                piece: i,
                orientation: 0
            })),
            edges: Array(12).fill().map((_, i) => {
                if (i === 0 || i === 1) {
                    return { piece: i, orientation: 1 };
                }
                return { piece: i, orientation: 0 };
            })
        };

        const cube = new CubieCube(flippedState);

        const coord = EdgeOrientation.encode(cube);
        const decoded = EdgeOrientation.decode(coord);

        expect(decoded.equals(cube)).toBe(true);
    });
});