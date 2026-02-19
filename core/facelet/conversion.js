// core/facelet/conversion.js
// Purpose: Bidirectional conversion between CubieCube and FaceletCube
// This is the bridge between mathematical core and vision/UI

import { CubieCube } from '../cube/CubieCube.js';
import { FaceletCube } from './FaceletCube.js';
import { CORNER_FACELETS, EDGE_FACELETS, CENTER_COLORS } from './constants.js';
import { CORNERS, EDGES } from '../cube/constants.js';

/**
 * Helper function to get face color from facelet index
 * @param {number} index - Facelet index (0-53)
 * @returns {string} Color letter (U,R,F,D,L,B)
 */
function getFaceColor(index) {
    if (index < 9) return 'U';
    if (index < 18) return 'R';
    if (index < 27) return 'F';
    if (index < 36) return 'D';
    if (index < 45) return 'L';
    return 'B';
}

/**
 * Convert CubieCube to FaceletCube (for UI rendering)
 * @param {CubieCube} cube - Source cube state
 * @returns {FaceletCube} Facelet representation
 */
export function cubieToFacelet(cube) {
    if (!(cube instanceof CubieCube)) {
        throw new Error('cubieToFacelet: Expected CubieCube instance');
    }

    // Initialize facelets array
    const facelets = new Array(54);

    // Step 1: Set center colors (fixed reference points)
    for (let face = 0; face < 6; face++) {
        // Center of each face is at position face*9 + 4
        facelets[face * 9 + 4] = CENTER_COLORS[face];
    }

    // Step 2: Map corners to facelets
    for (let cornerPos = 0; cornerPos < 8; cornerPos++) {
        const { piece: cornerPiece, orientation } = cube.corners[cornerPos];
        
        // For each of the 3 stickers on this corner
        for (let sticker = 0; sticker < 3; sticker++) {
            // Which facelet index does this sticker occupy?
            const faceletIndex = CORNER_FACELETS[cornerPos][sticker];
            
            // Which sticker from the source corner piece should go here?
            // Orientation shifts the sticker indices
            const sourceSticker = (sticker + orientation) % 3;
            const sourceFaceletIndex = CORNER_FACELETS[cornerPiece][sourceSticker];
            
            // Get the color from the source position
            facelets[faceletIndex] = getFaceColor(sourceFaceletIndex);
        }
    }

    // Step 3: Map edges to facelets
    for (let edgePos = 0; edgePos < 12; edgePos++) {
        const { piece: edgePiece, orientation } = cube.edges[edgePos];
        
        // For each of the 2 stickers on this edge
        for (let sticker = 0; sticker < 2; sticker++) {
            // Which facelet index does this sticker occupy?
            const faceletIndex = EDGE_FACELETS[edgePos][sticker];
            
            // Which sticker from the source edge piece should go here?
            // Orientation flips the sticker indices if 1
            const sourceSticker = (sticker + orientation) % 2;
            const sourceFaceletIndex = EDGE_FACELETS[edgePiece][sourceSticker];
            
            // Get the color from the source position
            facelets[faceletIndex] = getFaceColor(sourceFaceletIndex);
        }
    }

    // Validate all facelets are filled
    for (let i = 0; i < 54; i++) {
        if (facelets[i] === undefined) {
            throw new Error(`cubieToFacelet: Facelet ${i} not filled`);
        }
    }

    return new FaceletCube(facelets);
}

/**
 * Helper to find which corner piece matches three facelet colors
 * Returns piece index and orientation
 */
function findCorner(facelets, faceletIndices) {
    // Get colors at the three facelet positions
    const colors = faceletIndices.map(idx => facelets[idx]);
    
    // Try each possible corner piece (0-7)
    for (let piece = 0; piece < 8; piece++) {
        // Get the expected colors for this piece in solved state
        const expectedColors = CORNER_FACELETS[piece].map(idx => getFaceColor(idx));
        
        // Try each possible orientation (0,1,2)
        for (let orient = 0; orient < 3; orient++) {
            // Rotate colors according to orientation
            const rotatedColors = [
                expectedColors[orient % 3],
                expectedColors[(orient + 1) % 3],
                expectedColors[(orient + 2) % 3]
            ];
            
            // Check if all colors match
            if (colors[0] === rotatedColors[0] &&
                colors[1] === rotatedColors[1] &&
                colors[2] === rotatedColors[2]) {
                return { piece, orientation: orient };
            }
        }
    }
    
    throw new Error(`findCorner: No matching corner for facelets at ${faceletIndices}`);
}

/**
 * Helper to find which edge piece matches two facelet colors
 */
function findEdge(facelets, faceletIndices) {
    // Get colors at the two facelet positions
    const colors = faceletIndices.map(idx => facelets[idx]);
    
    // Try each possible edge piece (0-11)
    for (let piece = 0; piece < 12; piece++) {
        // Get the expected colors for this piece in solved state
        const expectedColors = EDGE_FACELETS[piece].map(idx => getFaceColor(idx));
        
        // Try both orientations (0 and 1)
        for (let orient = 0; orient < 2; orient++) {
            const rotatedColors = orient === 0 ? expectedColors : [expectedColors[1], expectedColors[0]];
            
            // Check if both colors match
            if (colors[0] === rotatedColors[0] && colors[1] === rotatedColors[1]) {
                return { piece, orientation: orient };
            }
        }
    }
    
    throw new Error(`findEdge: No matching edge for facelets at ${faceletIndices}`);
}

/**
 * Convert FaceletCube to CubieCube (for vision input)
 * @param {FaceletCube} faceletCube - Facelet representation
 * @returns {CubieCube} Mathematical cube state
 */
export function faceletToCubie(faceletCube) {
    if (!(faceletCube instanceof FaceletCube)) {
        throw new Error('faceletToCubie: Expected FaceletCube instance');
    }

    const facelets = faceletCube.facelets;
    const corners = new Array(8);
    const edges = new Array(12);

    // Validate centers first (they must be correct)
    for (let face = 0; face < 6; face++) {
        const centerIdx = face * 9 + 4;
        if (facelets[centerIdx] !== CENTER_COLORS[face]) {
            throw new Error(`faceletToCubie: Invalid center color at face ${face}`);
        }
    }

    // Map each corner position
    for (let cornerPos = 0; cornerPos < 8; cornerPos++) {
        corners[cornerPos] = findCorner(facelets, CORNER_FACELETS[cornerPos]);
    }

    // Map each edge position
    for (let edgePos = 0; edgePos < 12; edgePos++) {
        edges[edgePos] = findEdge(facelets, EDGE_FACELETS[edgePos]);
    }

    // Create cube (validation happens in constructor)
    return new CubieCube({ corners, edges });
}