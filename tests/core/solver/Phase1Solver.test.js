import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { Phase1Solver } from '../../../core/solver/search/Phase1Solver.js';
import { MoveApplier } from '../../../core/moves/MoveApplier.js';
import { CornerOrientation } from '../../../core/solver/coordinates/CornerOrientation.js';
import { EdgeOrientation } from '../../../core/solver/coordinates/EdgeOrientation.js';

describe('Phase1 Solver', () => {

    it('Solved cube should return empty solution', () => {
        const cube = new CubieCube();
        const solver = new Phase1Solver();

        const solution = solver.solve(cube);

        expect(solution.length).toBe(0);
    });


    it('Should solve orientation-changing scramble', () => {

        const cube = new CubieCube();
        const solver = new Phase1Solver();

        // Guaranteed to affect orientation
        const scrambled = MoveApplier.applySequence(
            cube,
            ['F', 'R', 'B', 'L']
        );

        const cornerBefore = CornerOrientation.encode(scrambled);
        const edgeBefore = EdgeOrientation.encode(scrambled);

        // Ensure scramble actually changed orientation
        expect(cornerBefore !== 0 || edgeBefore !== 0).toBe(true);

        const solution = solver.solve(scrambled);

        expect(solution).not.toBeNull();

        const fixed = MoveApplier.applySequence(scrambled, solution);

        // After Phase 1, orientations must be solved
        expect(CornerOrientation.encode(fixed)).toBe(0);
        expect(EdgeOrientation.encode(fixed)).toBe(0);
    });

});