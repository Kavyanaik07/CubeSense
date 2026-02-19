// core/solver/SolverService.js
// PHASE 8 — Industrial Production Solver Service

import { performance } from 'node:perf_hooks';
import { CubieCube } from '../cube/CubieCube.js';
import { FaceletCube } from '../facelet/FaceletCube.js';
import { faceletToCubie } from '../facelet/conversion.js';
import { TwoPhaseSolver } from './search/TwoPhaseSolver.js';

export class SolverService {

    constructor(options = {}) {

        this.solver = new TwoPhaseSolver({
            maxPhase2Depth: options.maxPhase2Depth || 18,
            maxTimeMs: options.maxTimeMs || 5000
        });

        this.initialized = false;

        this.stats = {
            totalSolves: 0,
            avgTimeMs: 0,
            minTimeMs: Infinity,
            maxTimeMs: 0
        };
    }

    // ============================================================
    // Initialize (preload tables + warmup)
    // ============================================================
    initialize() {

        if (this.initialized) return;

        const start = performance.now();

        // Warm up using solved cube (forces table loading)
        const cube = new CubieCube();
        this.solver.solve(cube);

        const end = performance.now();

        this.initialized = true;

        return {
            ready: true,
            warmupTimeMs: (end - start)
        };
    }

    // ============================================================
    // Public Solve Entry
    // ============================================================
    solve(faceletString) {

        if (!this.initialized) {
            throw new Error('SolverService not initialized. Call initialize() first.');
        }

        const start = performance.now();

        try {

            const facelets = this.validate(faceletString);
            const cube = this.toCube(facelets);

            const solution = this.solver.solve(cube);

            const end = performance.now();
            const timeMs = end - start;

            if (!solution) {
                return {
                    success: false,
                    error: 'No solution found',
                    timeMs
                };
            }

            this.updateStats(timeMs);

            return {
                success: true,
                solution,
                moveCount: solution.length,
                timeMs,
                timeFormatted: `${timeMs.toFixed(2)}ms`
            };

        } catch (err) {

            return {
                success: false,
                error: err.message
            };
        }
    }

    // ============================================================
    // Validation
    // ============================================================
    validate(input) {

        if (typeof input !== 'string')
            throw new Error('Input must be a string');

        const clean = input.replace(/\s/g, '');

        if (clean.length !== 54)
            throw new Error('Invalid facelet count (must be 54)');

        const allowed = ['U', 'R', 'F', 'D', 'L', 'B'];

        for (const c of clean) {
            if (!allowed.includes(c))
                throw new Error(`Invalid color: ${c}`);
        }

        return clean.split('');
    }

    // ============================================================
    // Convert Facelet → Cubie
    // ============================================================
    toCube(facelets) {
        const faceletCube = new FaceletCube(facelets);
        return faceletToCubie(faceletCube);
    }

    // ============================================================
    // Stats
    // ============================================================
    updateStats(timeMs) {

        const s = this.stats;

        s.totalSolves++;

        s.avgTimeMs =
            ((s.avgTimeMs * (s.totalSolves - 1)) + timeMs) / s.totalSolves;

        s.minTimeMs = Math.min(s.minTimeMs, timeMs);
        s.maxTimeMs = Math.max(s.maxTimeMs, timeMs);
    }

    getStats() {
        return { ...this.stats };
    }

}