// core/cube/CubeValidator.js
// Purpose: All validation logic in one place with industrial-strength checks

import { CORNER_COUNT, EDGE_COUNT, CORNER_ORIENTATION_MAX, EDGE_ORIENTATION_MAX } from './constants.js';

export class CubeValidator {
    /**
     * Main validation entry point
     * Throws descriptive error if invalid
     */
    static validate(cube) {
        this.validateStructure(cube);
        this.validatePieceUniqueness(cube);
        this.validateCornerOrientations(cube);
        this.validateEdgeOrientations(cube);
        this.validatePermutationParity(cube);
        return true; // If we get here, cube is valid
    }

    /**
     * Check that cube has correct structure
     */
    static validateStructure(cube) {
        if (!cube.corners || !cube.edges) {
            throw new Error('Cube missing corners or edges array');
        }

        if (cube.corners.length !== CORNER_COUNT) {
            throw new Error(`Corners must have exactly ${CORNER_COUNT} pieces, got ${cube.corners.length}`);
        }

        if (cube.edges.length !== EDGE_COUNT) {
            throw new Error(`Edges must have exactly ${EDGE_COUNT} pieces, got ${cube.edges.length}`);
        }

        // Each corner must have piece and orientation with valid ranges
        cube.corners.forEach((corner, i) => {
            if (corner.piece === undefined || corner.orientation === undefined) {
                throw new Error(`Corner ${i} missing piece or orientation`);
            }
            if (!Number.isInteger(corner.piece) || corner.piece < 0 || corner.piece >= CORNER_COUNT) {
                throw new Error(`Corner ${i} piece must be 0-${CORNER_COUNT-1}`);
            }
            if (!Number.isInteger(corner.orientation) || corner.orientation < 0 || corner.orientation > CORNER_ORIENTATION_MAX) {
                throw new Error(`Corner ${i} orientation must be 0-${CORNER_ORIENTATION_MAX}`);
            }
        });

        // Each edge must have piece and orientation with valid ranges
        cube.edges.forEach((edge, i) => {
            if (edge.piece === undefined || edge.orientation === undefined) {
                throw new Error(`Edge ${i} missing piece or orientation`);
            }
            if (!Number.isInteger(edge.piece) || edge.piece < 0 || edge.piece >= EDGE_COUNT) {
                throw new Error(`Edge ${i} piece must be 0-${EDGE_COUNT-1}`);
            }
            if (!Number.isInteger(edge.orientation) || edge.orientation < 0 || edge.orientation > EDGE_ORIENTATION_MAX) {
                throw new Error(`Edge ${i} orientation must be 0-${EDGE_ORIENTATION_MAX}`);
            }
        });
    }

    /**
     * Ensure each piece appears exactly once
     * Optimized with boolean arrays instead of Set for performance
     */
    static validatePieceUniqueness(cube) {
        // Use boolean arrays for O(1) lookup and better performance
        const cornerSeen = new Array(CORNER_COUNT).fill(false);
        const edgeSeen = new Array(EDGE_COUNT).fill(false);

        // Check corners
        for (const corner of cube.corners) {
            const piece = corner.piece;
            
            if (cornerSeen[piece]) {
                throw new Error(`Duplicate corner piece ${piece}`);
            }
            cornerSeen[piece] = true;
        }

        // Check edges
        for (const edge of cube.edges) {
            const piece = edge.piece;
            
            if (edgeSeen[piece]) {
                throw new Error(`Duplicate edge piece ${piece}`);
            }
            edgeSeen[piece] = true;
        }

        // Verify all pieces present using boolean arrays
        for (let i = 0; i < CORNER_COUNT; i++) {
            if (!cornerSeen[i]) {
                throw new Error(`Missing corner piece ${i}`);
            }
        }

        for (let i = 0; i < EDGE_COUNT; i++) {
            if (!edgeSeen[i]) {
                throw new Error(`Missing edge piece ${i}`);
            }
        }
    }

    /**
     * Sum of corner orientations must be multiple of 3
     */
    static validateCornerOrientations(cube) {
        const sum = cube.corners.reduce((total, corner) => total + corner.orientation, 0);
        if (sum % 3 !== 0) {
            throw new Error(`Corner orientation sum ${sum} must be multiple of 3`);
        }
    }

    /**
     * Sum of edge orientations must be multiple of 2
     */
    static validateEdgeOrientations(cube) {
        const sum = cube.edges.reduce((total, edge) => total + edge.orientation, 0);
        if (sum % 2 !== 0) {
            throw new Error(`Edge orientation sum ${sum} must be multiple of 2`);
        }
    }

    /**
     * Corner and edge permutation parity must match
     */
    static validatePermutationParity(cube) {
        const cornerParity = this.calculatePermutationParity(
            cube.corners.map(c => c.piece)
        );
        
        const edgeParity = this.calculatePermutationParity(
            cube.edges.map(e => e.piece)
        );

        if (cornerParity !== edgeParity) {
            throw new Error(`Permutation parity mismatch: corners ${cornerParity}, edges ${edgeParity}`);
        }
    }

    /**
     * Calculate parity of a permutation using cycle decomposition
     * Returns 0 for even, 1 for odd
     * Optimized with in-place marking
     */
    static calculatePermutationParity(permutation) {
        const visited = new Array(permutation.length).fill(false);
        let parity = 0;

        for (let i = 0; i < permutation.length; i++) {
            if (!visited[i]) {
                // Follow the cycle
                let j = i;
                let cycleLength = 0;
                
                while (!visited[j]) {
                    visited[j] = true;
                    j = permutation[j];
                    cycleLength++;
                }
                
                // Each cycle of length L contributes (L-1) to parity
                parity += cycleLength - 1;
            }
        }
        
        return parity % 2;
    }

    /**
     * Quick check if cube is solved
     */
    static isSolved(cube) {
        // Check corners - all in place with correct orientation
        for (let i = 0; i < CORNER_COUNT; i++) {
            if (cube.corners[i].piece !== i || cube.corners[i].orientation !== 0) {
                return false;
            }
        }
        
        // Check edges - all in place with correct orientation
        for (let i = 0; i < EDGE_COUNT; i++) {
            if (cube.edges[i].piece !== i || cube.edges[i].orientation !== 0) {
                return false;
            }
        }
        
        return true;
    }

    /**
     * Validate state object before construction
     */
    static validateStateObject(state) {
        if (!state) return true; // null is fine (creates solved)
        
        if (typeof state !== 'object') {
            throw new Error('State must be an object');
        }
        
        if (!state.corners || !state.edges) {
            throw new Error('State object must have corners and edges properties');
        }
        
        if (!Array.isArray(state.corners) || !Array.isArray(state.edges)) {
            throw new Error('Corners and edges must be arrays');
        }
        
        return true;
    }
}