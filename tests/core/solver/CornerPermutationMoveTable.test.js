// tests/core/solver/CornerPermutationMoveTable.test.js

import { describe, it, expect, beforeAll } from 'vitest';
import { CornerPermutationMoveTable } from '../../../core/solver/moveTables/CornerPermutationMoveTable.js';
import { BASIC_MOVES } from '../../../core/solver/moveTables/MoveList.js';

describe('CornerPermutation Move Table', () => {

    let table;

    beforeAll(() => {
        table = CornerPermutationMoveTable.generate();
    });

    it('Should generate correct table size', () => {
        expect(table.length).toBe(40320);
        expect(table[0].length).toBe(6);
    });

    it('Solved permutation (coord 0) should stay 0 after U⁴', () => {

        const uIndex = BASIC_MOVES.indexOf('U');

        let coord = 0;

        for (let i = 0; i < 4; i++) {
            coord = table[coord][uIndex];
        }

        expect(coord).toBe(0);
    });

    it('R move should change permutation from solved state', () => {

        const rIndex = BASIC_MOVES.indexOf('R');

        const afterR = table[0][rIndex];

        expect(afterR).not.toBe(0);
    });

    it('Transitions should stay within valid coordinate range (sampled)', () => {

        // Industrial-safe validation (sample instead of brute force)

        for (let i = 0; i < 1000; i++) {

            const coord = Math.floor(Math.random() * 40320);

            for (let m = 0; m < 6; m++) {

                const next = table[coord][m];

                expect(next).toBeGreaterThanOrEqual(0);
                expect(next).toBeLessThan(40320);
            }
        }
    });

});