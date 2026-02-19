// tests/core/moves/MoveTables.test.js

import { describe, it, expect, beforeEach } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { MoveApplier } from '../../../core/moves/MoveApplier.js';
import { CubeValidator } from '../../../core/cube/CubeValidator.js';


// ================================================================
// U MOVE TESTS
// ================================================================

describe('U Move', () => {

    let solved;

    beforeEach(() => {
        solved = new CubieCube();
    });

    it('should change the cube state', () => {
        const moved = MoveApplier.apply(solved, 'U');
        expect(moved.equals(solved)).toBe(false);
    });

    it('should satisfy U⁴ = identity', () => {
        let cube = solved;
        for (let i = 0; i < 4; i++) {
            cube = MoveApplier.apply(cube, 'U');
        }
        expect(cube.equals(solved)).toBe(true);
    });

    it('should preserve orientation invariants', () => {
        const moved = MoveApplier.apply(solved, 'U');
        const cornerSum = moved.corners.reduce((s,c)=>s+c.orientation,0);
        const edgeSum = moved.edges.reduce((s,e)=>s+e.orientation,0);
        expect(cornerSum % 3).toBe(0);
        expect(edgeSum % 2).toBe(0);
    });

});


// ================================================================
// D MOVE TESTS
// ================================================================

describe('D Move', () => {

    let solved;

    beforeEach(() => {
        solved = new CubieCube();
    });

    it('should change cube state', () => {
        const moved = MoveApplier.apply(solved, 'D');
        expect(moved.equals(solved)).toBe(false);
    });

    it('should satisfy D⁴ = identity', () => {
        let cube = solved;
        for (let i = 0; i < 4; i++) {
            cube = MoveApplier.apply(cube, 'D');
        }
        expect(cube.equals(solved)).toBe(true);
    });

    it('should preserve orientation invariants', () => {
        const moved = MoveApplier.apply(solved, 'D');
        const cornerSum = moved.corners.reduce((s,c)=>s+c.orientation,0);
        const edgeSum = moved.edges.reduce((s,e)=>s+e.orientation,0);
        expect(cornerSum % 3).toBe(0);
        expect(edgeSum % 2).toBe(0);
    });

});


// ================================================================
// R MOVE TESTS
// ================================================================

describe('R Move', () => {

    let solved;

    beforeEach(() => {
        solved = new CubieCube();
    });

    it('should change cube state', () => {
        const moved = MoveApplier.apply(solved, 'R');
        expect(moved.equals(solved)).toBe(false);
    });

    it('should satisfy R⁴ = identity', () => {
        let cube = solved;
        for (let i = 0; i < 4; i++) {
            cube = MoveApplier.apply(cube, 'R');
        }
        expect(cube.equals(solved)).toBe(true);
    });

    it('should satisfy R + R⁻¹ = identity', () => {
        const moved = MoveApplier.apply(solved, 'R');
        const back = MoveApplier.apply(moved, "R'");
        expect(back.equals(solved)).toBe(true);
    });

    it('should preserve orientation invariants', () => {
        const moved = MoveApplier.apply(solved, 'R');
        const cornerSum = moved.corners.reduce((s,c)=>s+c.orientation,0);
        const edgeSum = moved.edges.reduce((s,e)=>s+e.orientation,0);
        expect(cornerSum % 3).toBe(0);
        expect(edgeSum % 2).toBe(0);
    });

});


// ================================================================
// F MOVE TESTS
// ================================================================

describe('F Move', () => {

    let solved;

    beforeEach(() => {
        solved = new CubieCube();
    });

    it('should change cube state', () => {
        const moved = MoveApplier.apply(solved, 'F');
        expect(moved.equals(solved)).toBe(false);
    });

    it('should satisfy F⁴ = identity', () => {
        let cube = solved;
        for (let i = 0; i < 4; i++) {
            cube = MoveApplier.apply(cube, 'F');
        }
        expect(cube.equals(solved)).toBe(true);
    });

    it('should flip exactly 4 edges', () => {
        const moved = MoveApplier.apply(solved, 'F');
        const flipped = moved.edges.filter(e => e.orientation !== 0).length;
        expect(flipped).toBe(4);
    });

});


// ================================================================
// B MOVE TESTS
// ================================================================

describe('B Move', () => {

    let solved;

    beforeEach(() => {
        solved = new CubieCube();
    });

    it('should change cube state', () => {
        const moved = MoveApplier.apply(solved, 'B');
        expect(moved.equals(solved)).toBe(false);
    });

    it('should satisfy B⁴ = identity', () => {
        let cube = solved;
        for (let i = 0; i < 4; i++) {
            cube = MoveApplier.apply(cube, 'B');
        }
        expect(cube.equals(solved)).toBe(true);
    });

    it('should satisfy B + B⁻¹ = identity', () => {
        const moved = MoveApplier.apply(solved, 'B');
        const back = MoveApplier.apply(moved, "B'");
        expect(back.equals(solved)).toBe(true);
    });

    it('should flip exactly 4 edges', () => {
        const moved = MoveApplier.apply(solved, 'B');
        const flipped = moved.edges.filter(e => e.orientation !== 0).length;
        expect(flipped).toBe(4);
    });

});


// ================================================================
// L MOVE TESTS
// ================================================================

describe('L Move', () => {

    let solved;

    beforeEach(() => {
        solved = new CubieCube();
    });

    it('should change cube state', () => {
        const moved = MoveApplier.apply(solved, 'L');
        expect(moved.equals(solved)).toBe(false);
    });

    it('should satisfy L⁴ = identity', () => {
        let cube = solved;
        for (let i = 0; i < 4; i++) {
            cube = MoveApplier.apply(cube, 'L');
        }
        expect(cube.equals(solved)).toBe(true);
    });

    it('should preserve orientation invariants', () => {
        const moved = MoveApplier.apply(solved, 'L');
        const cornerSum = moved.corners.reduce((s,c)=>s+c.orientation,0);
        const edgeSum = moved.edges.reduce((s,e)=>s+e.orientation,0);
        expect(cornerSum % 3).toBe(0);
        expect(edgeSum % 2).toBe(0);
    });

    it('should move exactly 4 corners and 4 edges', () => {
        const moved = MoveApplier.apply(solved, 'L');
        const movedCorners = moved.corners.filter((c,i)=>c.piece!==i).length;
        const movedEdges = moved.edges.filter((e,i)=>e.piece!==i).length;
        expect(movedCorners).toBe(4);
        expect(movedEdges).toBe(4);
    });

});