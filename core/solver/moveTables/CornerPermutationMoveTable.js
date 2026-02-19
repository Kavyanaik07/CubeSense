// core/solver/moveTables/CornerPermutationMoveTable.js
// 40320 × 6 transition table for corner permutations

import { CubieCube } from '../../cube/CubieCube.js';
import { CornerPermutation } from '../coordinates/CornerPermutation.js';
import { BASIC_MOVES } from './MoveList.js';

export class CornerPermutationMoveTable {

    static generate() {

        const table = new Array(40320);

        for (let coord = 0; coord < 40320; coord++) {

            table[coord] = new Array(6);

            // Decode permutation coordinate → cube
            const cube = CornerPermutation.decode(coord);

            for (let m = 0; m < BASIC_MOVES.length; m++) {

                const move = BASIC_MOVES[m];

                const moved = cube.applyMove(move);

                const newCoord = CornerPermutation.encode(moved);

                table[coord][m] = newCoord;
            }
        }

        return table;
    }

    static table = null;

    static get() {
        if (!this.table) {
            console.log('Generating Corner Permutation Move Table...');
            this.table = this.generate();
            console.log('Corner Permutation Move Table ready.');
        }
        return this.table;
    }
}