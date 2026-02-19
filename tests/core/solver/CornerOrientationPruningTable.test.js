import { describe, it, expect, beforeAll } from 'vitest';
import { CornerOrientationPruningTable } from '../../../core/solver/pruning/CornerOrientationPruningTable.js';

describe('CornerOrientation Pruning Table', () => {

    let pruning;

    beforeAll(() => {
        pruning = CornerOrientationPruningTable.generate();
    });

    it('Should generate correct size', () => {
        expect(pruning.length).toBe(2187);
    });

    it('Solved state should have depth 0', () => {
        expect(pruning[0]).toBe(0);
    });

    it('All states should have non-negative depth', () => {
        for (let i = 0; i < 2187; i++) {
            expect(pruning[i]).toBeGreaterThanOrEqual(0);
        }
    });

    it('Maximum depth should be reasonable', () => {

        const maxDepth = Math.max(...pruning);

        // Known maximum for corner orientation is 7
        expect(maxDepth).toBeLessThanOrEqual(11);
    });

});