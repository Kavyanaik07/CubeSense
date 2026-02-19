import { describe, it, expect, beforeAll } from 'vitest';
import { EdgeOrientationPruningTable } from '../../../core/solver/pruning/EdgeOrientationPruningTable.js';

describe('EdgeOrientation Pruning Table', () => {

    let pruning;

    beforeAll(() => {
        pruning = EdgeOrientationPruningTable.generate();
    });

    it('Should generate correct size', () => {
        expect(pruning.length).toBe(2048);
    });

    it('Solved state should have depth 0', () => {
        expect(pruning[0]).toBe(0);
    });

    it('All states should have non-negative depth', () => {
        for (let i = 0; i < 2048; i++) {
            expect(pruning[i]).toBeGreaterThanOrEqual(0);
        }
    });

    it('Maximum depth should be reasonable', () => {
        const maxDepth = Math.max(...pruning);

        // Known theoretical maximum is 7 for edge orientation
        expect(maxDepth).toBeLessThanOrEqual(11);
    });

});