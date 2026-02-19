// core/moves/MovePermutations.js
// Precomputed edge permutation maps for each basic move
// Used for coordinate-only move tables (NO cube reconstruction in solver)

import { CubieCube } from '../cube/CubieCube.js';

// All 18 basic moves
const BASIC_MOVES = [
    'U', 'U2', "U'",
    'D', 'D2', "D'",
    'R', 'R2', "R'",
    'L', 'L2', "L'",
    'F', 'F2', "F'",
    'B', 'B2', "B'"
];

// Generate edge permutation array for a move
function generateEdgePermutation(move) {

    const solved = new CubieCube();
    const moved = solved.applyMove(move);

    const perm = new Array(12);

    for (let i = 0; i < 12; i++) {
        perm[i] = moved.edges[i].piece;
    }

    return perm;
}

// Generate corner permutation array for a move (Phase 2 also needs this)
function generateCornerPermutation(move) {

    const solved = new CubieCube();
    const moved = solved.applyMove(move);

    const perm = new Array(8);

    for (let i = 0; i < 8; i++) {
        perm[i] = moved.corners[i].piece;
    }

    return perm;
}

// Export lookup tables
export const MOVE_EDGE_PERMUTATIONS = {};
export const MOVE_CORNER_PERMUTATIONS = {};

for (const move of BASIC_MOVES) {
    MOVE_EDGE_PERMUTATIONS[move] = generateEdgePermutation(move);
    MOVE_CORNER_PERMUTATIONS[move] = generateCornerPermutation(move);
}