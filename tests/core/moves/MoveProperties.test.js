// tests/core/moves/MoveProperties.test.js
import { describe, it, expect, beforeEach } from 'vitest';
import { CubieCube } from '../../../core/cube/CubieCube.js';
import { MoveApplier } from '../../../core/moves/MoveApplier.js';
import { BASE_MOVES } from '../../../core/moves/constants.js';

describe('Move Properties - All Moves', () => {
    let solved;
    
    beforeEach(() => {
        solved = new CubieCube();
    });
    
    // Test all base moves
    BASE_MOVES.forEach(move => {
        describe(`${move} Move Comprehensive Tests`, () => {
            
            it(`${move}⁴ = identity`, () => {
                let cube = solved;
                for (let i = 0; i < 4; i++) {
                    cube = MoveApplier.apply(cube, move);
                }
                expect(cube.equals(solved)).toBe(true);
            });
            
            it(`${move} + ${move}' = identity`, () => {
                const forward = MoveApplier.apply(solved, move);
                const back = MoveApplier.apply(forward, `${move}'`);
                expect(back.equals(solved)).toBe(true);
            });
            
            it(`${move}² = ${move}2`, () => {
                const double = MoveApplier.applySequence(solved, [move, move]);
                const halfTurn = MoveApplier.apply(solved, `${move}2`);
                expect(double.equals(halfTurn)).toBe(true);
            });
            
            it(`${move}2 is its own inverse`, () => {
                const halfTurn = MoveApplier.apply(solved, `${move}2`);
                const back = MoveApplier.apply(halfTurn, `${move}2`);
                expect(back.equals(solved)).toBe(true);
            });
            
            it(`${move} preserves corner orientation sum`, () => {
                const moved = MoveApplier.apply(solved, move);
                const sum = moved.corners.reduce((s, c) => s + c.orientation, 0);
                expect(sum % 3).toBe(0);
            });
            
            it(`${move} preserves edge orientation sum`, () => {
                const moved = MoveApplier.apply(solved, move);
                const sum = moved.edges.reduce((s, e) => s + e.orientation, 0);
                expect(sum % 2).toBe(0);
            });
            
            it(`${move} moves exactly 4 corners`, () => {
                const moved = MoveApplier.apply(solved, move);
                const changed = moved.corners.filter((c, i) => c.piece !== i).length;
                expect(changed).toBe(4);
            });
            
            it(`${move} moves exactly 4 edges`, () => {
                const moved = MoveApplier.apply(solved, move);
                const changed = moved.edges.filter((e, i) => e.piece !== i).length;
                expect(changed).toBe(4);
            });
        });
    });
    
    // Test move sequences
    describe('Move Sequences', () => {
        it('U R U\' R\' should not be identity', () => {
            const sequence = ['U', 'R', "U'", "R'"];
            const result = MoveApplier.applySequence(solved, sequence);
            expect(result.equals(solved)).toBe(false);
        });
        
        it('F R U R\' U\' F\' should not be identity', () => {
            const sequence = ['F', 'R', 'U', "R'", "U'", "F'"];
            const result = MoveApplier.applySequence(solved, sequence);
            expect(result.equals(solved)).toBe(false);
        });
    });
});