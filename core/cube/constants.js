// core/cube/constants.js
// Purpose: Single source of truth for cube geometry
// This file NEVER changes - it's the mathematical foundation

export const CORNER_COUNT = 8;
export const EDGE_COUNT = 12;

// Corner indices (standard cube mapping)
export const CORNERS = {
    URF: 0,  // Up-Right-Front
    UFL: 1,  // Up-Front-Left
    ULB: 2,  // Up-Left-Back
    UBR: 3,  // Up-Back-Right
    DFR: 4,  // Down-Front-Right
    DLF: 5,  // Down-Left-Front
    DBL: 6,  // Down-Back-Left
    DRB: 7   // Down-Right-Back
};

// Edge indices
export const EDGES = {
    UR: 0,   // Up-Right
    UF: 1,   // Up-Front
    UL: 2,   // Up-Left
    UB: 3,   // Up-Back
    DR: 4,   // Down-Right
    DF: 5,   // Down-Front
    DL: 6,   // Down-Left
    DB: 7,   // Down-Back
    FR: 8,   // Front-Right
    FL: 9,   // Front-Left
    BL: 10,  // Back-Left
    BR: 11   // Back-Right
};

// For validation: each corner has 3 faces
export const CORNER_FACES = [
    ['U', 'R', 'F'],  // URF
    ['U', 'F', 'L'],  // UFL
    ['U', 'L', 'B'],  // ULB
    ['U', 'B', 'R'],  // UBR
    ['D', 'F', 'R'],  // DFR
    ['D', 'L', 'F'],  // DLF
    ['D', 'B', 'L'],  // DBL
    ['D', 'R', 'B']   // DRB
];

// Each edge has 2 faces
export const EDGE_FACES = [
    ['U', 'R'],  // UR
    ['U', 'F'],  // UF
    ['U', 'L'],  // UL
    ['U', 'B'],  // UB
    ['D', 'R'],  // DR
    ['D', 'F'],  // DF
    ['D', 'L'],  // DL
    ['D', 'B'],  // DB
    ['F', 'R'],  // FR
    ['F', 'L'],  // FL
    ['B', 'L'],  // BL
    ['B', 'R']   // BR
];

// Orientation ranges
export const CORNER_ORIENTATION_MAX = 2;  // 0,1,2
export const EDGE_ORIENTATION_MAX = 1;    // 0,1