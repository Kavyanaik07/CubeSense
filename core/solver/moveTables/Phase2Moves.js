// core/solver/moveTables/Phase2Moves.js
// PHASE 9.1 — Optimized Move Ordering

// Half turns first (more effective in G1)
export const PHASE2_MOVES = [

    // Half turns first
    'U2', 'D2', 'R2', 'L2', 'F2', 'B2',

    // Then quarter turns
    'U', "U'",
    'D', "D'",
    'R', "R'",
    'L', "L'",
    'F', "F'",
    'B', "B'"
];