// core/solver/coordinates/UDSlicePermutation.js
// Phase 2 slice permutation (parity-safe, validation disabled)

import { EDGES } from '../../cube/constants.js';
import { FACT } from './factorial.js';
import { CubieCube } from '../../cube/CubieCube.js';

function computeParity(perm) {
    let parity = 0;
    const visited = new Array(perm.length).fill(false);

    for (let i = 0; i < perm.length; i++) {
        if (!visited[i]) {
            let cycleLength = 0;
            let j = i;

            while (!visited[j]) {
                visited[j] = true;
                j = perm[j];
                cycleLength++;
            }

            if (cycleLength > 0) parity += cycleLength - 1;
        }
    }

    return parity % 2;
}

export class UDSlicePermutation {

    static SLICE_EDGES = [
        EDGES.FR,
        EDGES.FL,
        EDGES.BL,
        EDGES.BR
    ];

    static SLICE_POSITIONS = [8, 9, 10, 11];

    static encode(cube) {

        const perm = [];

        for (let i = 0; i < cube.edges.length; i++) {
            const piece = cube.edges[i].piece;
            if (this.SLICE_EDGES.includes(piece)) {
                perm.push(this.SLICE_EDGES.indexOf(piece));
            }
        }

        if (perm.length !== 4) {
            throw new Error("Phase2 encode called on non-G1 cube");
        }

        let coord = 0;

        for (let i = 0; i < 3; i++) {
            let smaller = 0;
            for (let j = i + 1; j < 4; j++) {
                if (perm[j] < perm[i]) smaller++;
            }
            coord += smaller * FACT[3 - i];
        }

        return coord;
    }

    static decode(coord) {

        const perm = this.indexToPermutation(coord);

        const corners = Array.from({ length: 8 }, (_, i) => ({
            piece: i,
            orientation: 0
        }));

        const edges = Array.from({ length: 12 }, (_, i) => ({
            piece: i,
            orientation: 0
        }));

        for (let i = 0; i < 4; i++) {
            edges[this.SLICE_POSITIONS[i]] = {
                piece: this.SLICE_EDGES[perm[i]],
                orientation: 0
            };
        }

        const sliceParity = computeParity(perm);

        if (sliceParity === 1) {
            const temp = corners[0];
            corners[0] = corners[1];
            corners[1] = temp;
        }

        // 🔥 disable validation here
        return new CubieCube(
            { corners, edges },
            false
        );
    }

    static indexToPermutation(coord) {

        const perm = new Array(4);
        const available = [0, 1, 2, 3];

        let idx = coord;

        for (let i = 0; i < 4; i++) {
            const fact = FACT[3 - i];
            const digit = Math.floor(idx / fact);
            idx %= fact;

            perm[i] = available[digit];
            available.splice(digit, 1);
        }

        return perm;
    }
}