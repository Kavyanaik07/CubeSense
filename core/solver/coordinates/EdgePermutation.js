// core/solver/coordinates/EdgePermutation.js
// Phase 2 Edge Permutation Coordinate (parity-safe decode)

import { FACT } from './factorial.js';
import { CubieCube } from '../../cube/CubieCube.js';

function computeParity(perm) {
    let parity = 0;
    const visited = new Array(perm.length).fill(false);

    for (let i = 0; i < perm.length; i++) {
        if (!visited[i]) {
            let cycle = 0;
            let j = i;

            while (!visited[j]) {
                visited[j] = true;
                j = perm[j];
                cycle++;
            }

            if (cycle > 0) parity += cycle - 1;
        }
    }

    return parity % 2;
}

export class EdgePermutation {

    static encode(cube) {

        const perm = cube.edges.map(e => e.piece);
        let coord = 0;

        for (let i = 0; i < 11; i++) {
            let smaller = 0;

            for (let j = i + 1; j < 12; j++) {
                if (perm[j] < perm[i]) smaller++;
            }

            coord += smaller * FACT[11 - i];
        }

        return coord;
    }

    static decode(coord) {

        const perm = new Array(12);
        const available = [...Array(12).keys()];

        for (let i = 0; i < 12; i++) {
            const fact = FACT[11 - i];
            const index = Math.floor(coord / fact);
            coord %= fact;

            perm[i] = available[index];
            available.splice(index, 1);
        }

        const edgeParity = computeParity(perm);

        // create solved corners
        const corners = Array.from({ length: 8 }, (_, i) => ({
            piece: i,
            orientation: 0
        }));

        // if edge parity odd, swap two corners to match parity
        if (edgeParity === 1) {
            const temp = corners[0];
            corners[0] = corners[1];
            corners[1] = temp;
        }

        const edges = perm.map(p => ({
            piece: p,
            orientation: 0
        }));

        // 🔥 IMPORTANT: disable validation
        return new CubieCube(
            { corners, edges },
            false
        );
    }
}