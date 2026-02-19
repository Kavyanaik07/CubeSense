// tests/core/solver/CornerOrientationMoveTable.test.js

import { describe, it, expect, beforeAll } from 'vitest';
import { CornerOrientationMoveTable } from '../../../core/solver/moveTables/CornerOrientationMoveTable.js';
import { BASIC_MOVES } from '../../../core/solver/moveTables/MoveList.js';

describe('CornerOrientation Move Table', () => {

    let table;

    beforeAll(() => {
        table = CornerOrientationMoveTable.generate();
    });

    it('Should generate correct table size', () => {
        expect(table.length).toBe(2187);
        expect(table[0].length).toBe(6);
    });

    it('Solved orientation (coord 0) should stay 0 for U and D moves', () => {
        const uIndex = BASIC_MOVES.indexOf('U');
        const dIndex = BASIC_MOVES.indexOf('D');

        expect(table[0][uIndex]).toBe(0);
        expect(table[0][dIndex]).toBe(0);
    });

    it('F move should change orientation from solved', () => {
        const fIndex = BASIC_MOVES.indexOf('F');

        const afterF = table[0][fIndex];

        expect(afterF).not.toBe(0);
    });

    it('F applied 4 times should return to solved', () => {
        const fIndex = BASIC_MOVES.indexOf('F');

        let coord = 0;

        for (let i = 0; i < 4; i++) {
            coord = table[coord][fIndex];
        }

        expect(coord).toBe(0);
    });

    it('All transitions must stay within valid range', () => {
        for (let coord = 0; coord < 2187; coord++) {
            for (let m = 0; m < 6; m++) {
                const newCoord = table[coord][m];
                expect(newCoord).toBeGreaterThanOrEqual(0);
                expect(newCoord).toBeLessThan(2187);
            }
        }
    });
});