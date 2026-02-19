import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { EdgePermutation } from '../../../core/solver/coordinates/EdgePermutation.js';

describe('EdgePermutation Coordinate', () => {

    it('Solved cube should encode to 0', () => {
        const cube = new CubieCube();
        expect(EdgePermutation.encode(cube)).toBe(0);
    });

    it('Encode → Decode should preserve permutation', () => {

        // Swap 2 edges (odd parity)
        const edgeState = Array(12).fill().map((_, i) => ({
            piece: i,
            orientation: 0
        }));
        edgeState[0] = { piece: 1, orientation: 0 };
        edgeState[1] = { piece: 0, orientation: 0 };

        // Swap 2 corners to maintain parity
        const cornerState = Array(8).fill().map((_, i) => ({
            piece: i,
            orientation: 0
        }));
        cornerState[0] = { piece: 1, orientation: 0 };
        cornerState[1] = { piece: 0, orientation: 0 };

        const cube = new CubieCube({
            corners: cornerState,
            edges: edgeState
        });

        const coord = EdgePermutation.encode(cube);

        // ✅ decode now returns NEW cube
        const decoded = EdgePermutation.decode(coord);

        expect(decoded.edges.map(e => e.piece))
            .toEqual(cube.edges.map(e => e.piece));
    });
});