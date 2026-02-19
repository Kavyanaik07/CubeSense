// core/moves/MoveApplier.js

import { CubieCube } from '../cube/CubieCube.js';
import { BaseMoves } from './MoveTables.js';

export class MoveApplier {

    static applyBase(cube, move) {

        const moveDef = BaseMoves[move];

        if (!moveDef) {
            throw new Error(`Base move '${move}' is not defined`);
        }

        const newCorners = new Array(8);
        for (let i = 0; i < 8; i++) {

            const sourceIdx = moveDef.cornerPerm[i];
            const source = cube.corners[sourceIdx];

            // 🔥 FIX: orientation delta must come from SOURCE position
            const delta = moveDef.cornerOrientDelta[sourceIdx] || 0;

            newCorners[i] = {
                piece: source.piece,
                orientation: (source.orientation + delta) % 3
            };
        }

        const newEdges = new Array(12);
        for (let i = 0; i < 12; i++) {

            const sourceIdx = moveDef.edgePerm[i];
            const source = cube.edges[sourceIdx];

            // 🔥 FIX: delta from SOURCE
            const delta = moveDef.edgeOrientDelta[sourceIdx] || 0;

            newEdges[i] = {
                piece: source.piece,
                orientation: (source.orientation + delta) % 2
            };
        }

        return new CubieCube({
            corners: newCorners,
            edges: newEdges
        });
    }

    static apply(cube, moveName) {

        if (!moveName || typeof moveName !== 'string') {
            throw new Error('Move must be a string');
        }

        if (moveName.endsWith("'")) {
            const base = moveName.slice(0, -1);
            let result = cube;
            for (let i = 0; i < 3; i++) {
                result = this.applyBase(result, base);
            }
            return result;
        }

        if (moveName.endsWith('2')) {
            const base = moveName.slice(0, -1);
            return this.applyBase(
                this.applyBase(cube, base),
                base
            );
        }

        return this.applyBase(cube, moveName);
    }

    static applySequence(cube, moves) {
        let result = cube;
        for (const m of moves) {
            result = this.apply(result, m);
        }
        return result;
    }
}