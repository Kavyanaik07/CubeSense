// core/facelet/constants.js
// Purpose: Define exact sticker positions for geometric mapping
// Standard Singmaster facelet order: U(0-8), R(9-17), F(18-26), D(27-35), L(36-44), B(45-53)

// Individual facelet indices for reference
export const FACELETS = {
    // Up face (0-8)
    U1: 0, U2: 1, U3: 2,
    U4: 3, U5: 4, U6: 5,
    U7: 6, U8: 7, U9: 8,

    // Right face (9-17)
    R1: 9, R2: 10, R3: 11,
    R4: 12, R5: 13, R6: 14,
    R7: 15, R8: 16, R9: 17,

    // Front face (18-26)
    F1: 18, F2: 19, F3: 20,
    F4: 21, F5: 22, F6: 23,
    F7: 24, F8: 25, F9: 26,

    // Down face (27-35)
    D1: 27, D2: 28, D3: 29,
    D4: 30, D5: 31, D6: 32,
    D7: 33, D8: 34, D9: 35,

    // Left face (36-44)
    L1: 36, L2: 37, L3: 38,
    L4: 39, L5: 40, L6: 41,
    L7: 42, L8: 43, L9: 44,

    // Back face (45-53)
    B1: 45, B2: 46, B3: 47,
    B4: 48, B5: 49, B6: 50,
    B7: 51, B8: 52, B9: 53
};

// Corner facelet mapping: for each corner position (0-7), the 3 facelets it touches
// Order matches CORNERS constants from cube/constants.js
export const CORNER_FACELETS = [
    [8,  9,  20],  // URF: Up9, R1, F5
    [6,  18, 38],  // UFL: Up7, F1, L5
    [0,  36, 47],  // ULB: Up1, L1, B5
    [2,  45, 11],  // UBR: Up3, B1, R5
    [29, 26, 15],  // DFR: D3, F9, R7
    [27, 44, 24],  // DLF: D1, L9, F7
    [33, 53, 42],  // DBL: D7, B9, L7
    [35, 17, 51]   // DRB: D9, R9, B7
];

// Edge facelet mapping: for each edge position (0-11), the 2 facelets it touches
// Order matches EDGES constants from cube/constants.js
export const EDGE_FACELETS = [
    [5, 10],   // UR: U6, R2
    [7, 19],   // UF: U8, F2
    [3, 37],   // UL: U4, L2
    [1, 46],   // UB: U2, B2
    [32, 16],  // DR: D6, R8
    [34, 25],  // DF: D8, F8
    [30, 43],  // DL: D4, L8
    [28, 52],  // DB: D2, B8
    [23, 12],  // FR: F6, R4
    [21, 41],  // FL: F4, L4
    [50, 39],  // BL: B6, L6
    [48, 14]   // BR: B4, R6
];

// Center colors in order: U, R, F, D, L, B
export const CENTER_COLORS = ['U', 'R', 'F', 'D', 'L', 'B'];