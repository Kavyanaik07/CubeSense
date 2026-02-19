// core/moves/constants.js
// Purpose: Define all move-related constants

// Base moves (the 6 fundamental rotations)
export const BASE_MOVES = ['U', 'D', 'F', 'B', 'L', 'R'];

// All possible moves (will be generated)
export const ALL_MOVES = [
    'U', "U'", 'U2',
    'D', "D'", 'D2',
    'F', "F'", 'F2',
    'B', "B'", 'B2',
    'L', "L'", 'L2',
    'R', "R'", 'R2'
];

// Move properties
export const MOVE_ORDER = {
    'U': 4, "U'": 4, 'U2': 2,
    'D': 4, "D'": 4, 'D2': 2,
    'F': 4, "F'": 4, 'F2': 2,
    'B': 4, "B'": 4, 'B2': 2,
    'L': 4, "L'": 4, 'L2': 2,
    'R': 4, "R'": 4, 'R2': 2
};

// Face definitions for orientation rules
export const FACE_AXIS = {
    'U': 0, 'D': 0,  // Top/Bottom (y-axis)
    'F': 1, 'B': 1,  // Front/Back (z-axis)
    'L': 2, 'R': 2   // Left/Right (x-axis)
};