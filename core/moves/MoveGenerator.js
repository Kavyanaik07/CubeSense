// core/moves/MoveGenerator.js
// Purpose: Generate derived moves and verify correctness

import { MoveApplier } from './MoveApplier.js';
import { BASE_MOVES } from './constants.js';
import { CubieCube } from '../cube/CubieCube.js';

export class MoveGenerator {

    /**
     * Generate all 18 moves from 6 base moves
     */
    static getAllMoves() {
        const allMoves = [];

        for (const base of BASE_MOVES) {
            allMoves.push(base);        // U
            allMoves.push(`${base}'`);  // U'
            allMoves.push(`${base}2`);  // U2
        }

        return allMoves;
    }

    /**
     * Verify all moves against a solved cube
     */
    static verifyAllMoves() {
        const solved = new CubieCube();
        const results = {};

        for (const move of this.getAllMoves()) {

            const result = {
                move,
                valid: true,
                issues: []
            };

            const expectedOrder = move.endsWith('2') ? 2 : 4;

            // Test order
            let cube = solved;
            for (let i = 0; i < expectedOrder; i++) {
                cube = MoveApplier.apply(cube, move);
            }

            if (!cube.equals(solved)) {
                result.valid = false;
                result.issues.push(`Order ${expectedOrder} failed`);
            }

            // Test inverse (only for non-half turns)
            if (!move.endsWith('2')) {
                const forward = MoveApplier.apply(solved, move);
                const back = MoveApplier.apply(forward, MoveApplier.inverse(move));

                if (!back.equals(solved)) {
                    result.valid = false;
                    result.issues.push('Inverse failed');
                }
            }

            results[move] = result;
        }

        return results;
    }
}