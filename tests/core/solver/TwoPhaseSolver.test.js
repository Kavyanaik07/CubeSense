import { describe, it, expect } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { TwoPhaseSolver } from '../../../core/solver/search/TwoPhaseSolver.js';

describe('TwoPhaseSolver', () => {

    it('Solved cube should return empty solution', () => {

        const cube = new CubieCube();
        const solver = new TwoPhaseSolver();

        const solution = solver.solve(cube);

        expect(solution).toEqual([]);
    });

    it('Should solve a simple scramble (R U)', () => {

        const cube = new CubieCube();
        const scrambled = cube
            .applyMove('R')
            .applyMove('U');

        const solver = new TwoPhaseSolver();
        const solution = solver.solve(scrambled);

        expect(solution).not.toBeNull();

        let solved = scrambled;
        for (const move of solution) {
            solved = solved.applyMove(move);
        }

        expect(solved.isSolved()).toBe(true);
    });

    it('Should solve a Phase2-valid scramble', () => {

        const cube = new CubieCube();

        // Only Phase 2 moves (keeps cube in G1)
        const scrambled = cube
            .applyMove('R2')
            .applyMove('U')
            .applyMove('L2')
            .applyMove('D')
            .applyMove('F2');

        const solver = new TwoPhaseSolver();
        const solution = solver.solve(scrambled);

        expect(solution).not.toBeNull();

        let solved = scrambled;
        for (const move of solution) {
            solved = solved.applyMove(move);
        }

        expect(solved.isSolved()).toBe(true);
    });

}, 30000);