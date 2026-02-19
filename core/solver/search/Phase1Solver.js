import { PHASE1_MOVES } from '../tables/Phase1Moves.js';
import { CornerOrientation } from '../coordinates/CornerOrientation.js';
import { EdgeOrientation } from '../coordinates/EdgeOrientation.js';

export class Phase1Solver {

    constructor() {
        this.maxDepth = 7; // Safe shallow search
    }

    solve(cube) {

        if (
            CornerOrientation.encode(cube) === 0 &&
            EdgeOrientation.encode(cube) === 0
        ) {
            return [];
        }

        for (let depth = 0; depth <= this.maxDepth; depth++) {
            const result = this.dfs(cube, [], depth, -1);
            if (result) return result;
        }

        return null;
    }

    dfs(cube, path, depthLeft, lastMoveIndex) {

        if (
            CornerOrientation.encode(cube) === 0 &&
            EdgeOrientation.encode(cube) === 0
        ) {
            return path;
        }

        if (depthLeft === 0) return null;

        for (let i = 0; i < PHASE1_MOVES.length; i++) {

            if (
                lastMoveIndex !== -1 &&
                PHASE1_MOVES[i][0] === PHASE1_MOVES[lastMoveIndex][0]
            ) continue;

            const nextCube = cube.applyMove(PHASE1_MOVES[i]);

            const result = this.dfs(
                nextCube,
                [...path, PHASE1_MOVES[i]],
                depthLeft - 1,
                i
            );

            if (result) return result;
        }

        return null;
    }
}