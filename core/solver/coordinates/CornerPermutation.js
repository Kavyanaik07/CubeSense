// core/solver/coordinates/CornerPermutation.js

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

export class CornerPermutation {

    static encode(cube) {

        const perm = cube.corners.map(c => c.piece);
        let coord = 0;

        for (let i = 0; i < 7; i++) {
            let smaller = 0;

            for (let j = i + 1; j < 8; j++) {
                if (perm[j] < perm[i]) smaller++;
            }

            coord += smaller * FACT[7 - i];
        }

        return coord;
    }

    static decode(coord) {

        // Build permutation from factorial number
        const perm = new Array(8);
        const available = [...Array(8).keys()];

        for (let i = 0; i < 8; i++) {
            const fact = FACT[7 - i];
            const index = Math.floor(coord / fact);
            coord %= fact;

            perm[i] = available[index];
            available.splice(index, 1);
        }

        const cornerParity = computeParity(perm);

        // Create solved edge permutation
        const edges = Array.from({ length: 12 }, (_, i) => ({
            piece: i,
            orientation: 0
        }));

        // Match parity by swapping two edges if needed
        if (cornerParity === 1) {
            const temp = edges[0];
            edges[0] = edges[1];
            edges[1] = temp;
        }

        // Create corner objects
        const corners = perm.map(p => ({
            piece: p,
            orientation: 0
        }));

        // IMPORTANT: use constructor properly
        return new CubieCube({
            corners,
            edges
        });
    }
}