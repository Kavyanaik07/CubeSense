// tests/core/facelet/GeometricMapping.test.js
// Purpose: Verify the geometric mapping tables themselves

import { describe, it, expect } from 'vitest';
import { CORNER_FACELETS, EDGE_FACELETS } from '../../../core/facelet/constants.js';
import { CORNERS, EDGES } from '../../../core/cube/constants.js';

describe('Geometric Mapping Tables', () => {

    it('CORNER_FACELETS should have 8 entries of length 3', () => {
        expect(CORNER_FACELETS).toHaveLength(8);
        CORNER_FACELETS.forEach((facelets, i) => {
            expect(facelets).toHaveLength(3);
            facelets.forEach(idx => {
                expect(idx).toBeGreaterThanOrEqual(0);
                expect(idx).toBeLessThan(54);
            });
        });
    });

    it('EDGE_FACELETS should have 12 entries of length 2', () => {
        expect(EDGE_FACELETS).toHaveLength(12);
        EDGE_FACELETS.forEach((facelets, i) => {
            expect(facelets).toHaveLength(2);
            facelets.forEach(idx => {
                expect(idx).toBeGreaterThanOrEqual(0);
                expect(idx).toBeLessThan(54);
            });
        });
    });

    it('Each facelet index should appear exactly 3 times (corners) or 2 times (edges)', () => {
        const cornerCounts = new Array(54).fill(0);
        CORNER_FACELETS.forEach(facelets => {
            facelets.forEach(idx => cornerCounts[idx]++);
        });
        
        const edgeCounts = new Array(54).fill(0);
        EDGE_FACELETS.forEach(facelets => {
            facelets.forEach(idx => edgeCounts[idx]++);
        });

        // Check each facelet appears correct number of times
        for (let i = 0; i < 54; i++) {
            // Center facelets (positions 4,13,22,31,40,49) appear 0 times
            if (i % 9 === 4) {
                expect(cornerCounts[i] + edgeCounts[i]).toBe(0);
            } else {
                expect(cornerCounts[i] + edgeCounts[i]).toBe(1);
            }
        }
    });
});