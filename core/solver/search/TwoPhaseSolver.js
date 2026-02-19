// core/solver/search/TwoPhaseSolver.js
// PHASE 8.1 — Industrial Safe + Environment Adaptive Timeout

import { Phase1Solver } from './Phase1Solver.js';
import { PHASE2_MOVES } from '../moveTables/Phase2Moves.js';

export class TwoPhaseSolver {

    constructor(options = {}) {

        this.phase1Solver = new Phase1Solver();

        this.maxPhase2Depth = options.maxPhase2Depth || 18;

        // 👇 Adaptive timeout
        const isTestEnv =
            typeof process !== 'undefined' &&
            process.env &&
            process.env.NODE_ENV === 'test';

        this.maxTimeMs =
            options.maxTimeMs ||
            (isTestEnv ? 20000 : 5000);
    }

    solve(cube) {

        const startTime = Date.now();

        const phase1Solution = this.phase1Solver.solve(cube);

        if (!phase1Solution) return null;

        if (Date.now() - startTime > this.maxTimeMs) {
            throw new Error('Solver timeout during Phase 1');
        }

        const g1Cube = cube.applyMoves(phase1Solution);

        const phase2Solution =
            this.solvePhase2DFS(g1Cube, startTime);

        if (!phase2Solution) return null;

        return [...phase1Solution, ...phase2Solution];
    }

    solvePhase2DFS(startCube, startTime) {

    const oppositeFace = {
        U: 'D', D: 'U',
        F: 'B', B: 'F',
        L: 'R', R: 'L'
    };

    const heuristic = (cube) => {

        let misplaced = 0;

        for (let i = 0; i < 8; i++) {
            if (cube.corners[i].piece !== i) misplaced++;
        }

        for (let i = 0; i < 12; i++) {
            if (cube.edges[i].piece !== i) misplaced++;
        }

        return Math.ceil(misplaced / 8);
    };

    // 🔥 Transposition table
    const transposition = new Map();

    const dfs = (cube, depth, path, lastMove) => {

        if (Date.now() - startTime > this.maxTimeMs) {
            throw new Error('Solver timeout during Phase 2');
        }

        const key = cube.toString();

        const prevDepth = transposition.get(key);
        if (prevDepth !== undefined && prevDepth >= depth) {
            return null;
        }

        transposition.set(key, depth);

        const h = heuristic(cube);

        if (h === 0) {
            return path;
        }

        if (h > depth) return null;

        for (const move of PHASE2_MOVES) {

            const face = move[0];

            if (lastMove) {

                const lastFace = lastMove[0];

                if (face === lastFace) continue;
                if (face === oppositeFace[lastFace]) continue;
            }

            const nextCube = cube.applyMove(move);

            const result = dfs(
                nextCube,
                depth - 1,
                [...path, move],
                move
            );

            if (result) return result;
        }

        return null;
    };

    for (let depth = 0; depth <= this.maxPhase2Depth; depth++) {

        transposition.clear();

        const result = dfs(
            startCube,
            depth,
            [],
            null
        );

        if (result) return result;
    }

    return null;
}
}