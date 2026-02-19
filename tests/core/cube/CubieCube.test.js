// tests/core/cube/CubieCube.test.js

import { describe, it, expect } from 'vitest';

import { CubieCube } from '../../../core/cube/CubieCube.js';
import { CubeValidator } from '../../../core/cube/CubeValidator.js';
import {
    CORNER_COUNT,
    EDGE_COUNT,
    CORNER_ORIENTATION_MAX,
    EDGE_ORIENTATION_MAX
} from '../../../core/cube/constants.js';


describe('CubieCube', () => {

    describe('Construction', () => {

        it('should create a solved cube by default', () => {
            const cube = new CubieCube();

            cube.corners.forEach((corner, index) => {
                expect(corner.piece).toBe(index);
                expect(corner.orientation).toBe(0);
            });

            cube.edges.forEach((edge, index) => {
                expect(edge.piece).toBe(index);
                expect(edge.orientation).toBe(0);
            });

            expect(cube.isSolved()).toBe(true);
        });

        it('should deep copy state when provided', () => {
            const original = new CubieCube();

            const modifiedState = {
                corners: original.corners.map((c, i) => {
                    if (i === 0) return { piece: 1, orientation: 0 };
                    if (i === 1) return { piece: 0, orientation: 0 };
                    return { ...c };
                }),
                edges: original.edges.map((e, i) => {
                    if (i === 0) return { piece: 1, orientation: 0 };
                    if (i === 1) return { piece: 0, orientation: 0 };
                    return { ...e };
                })
            };

            const modified = new CubieCube(modifiedState);
            const copy = new CubieCube(modified);

            expect(copy.equals(modified)).toBe(true);
            expect(copy).not.toBe(modified);
        });

        it('should reject invalid state object', () => {
            expect(() => new CubieCube({})).toThrow(/corners and edges/i);
            expect(() => new CubieCube({ corners: [] })).toThrow(/corners and edges/i);
        });

    });

    describe('Validation', () => {

        it('should reject duplicate corner pieces', () => {
            const corners = [];
            for (let i = 0; i < 7; i++) {
                corners.push({ piece: i, orientation: 0 });
            }
            corners.push({ piece: 0, orientation: 0 });

            const invalid = {
                corners,
                edges: Array.from({ length: EDGE_COUNT }, (_, i) => ({
                    piece: i,
                    orientation: 0
                }))
            };

            expect(() => new CubieCube(invalid))
                .toThrow(/duplicate corner piece 0/i);
        });

        it('should reject duplicate edge pieces', () => {
            const edges = [];
            for (let i = 0; i < 11; i++) {
                edges.push({ piece: i, orientation: 0 });
            }
            edges.push({ piece: 0, orientation: 0 });

            const invalid = {
                corners: Array.from({ length: CORNER_COUNT }, (_, i) => ({
                    piece: i,
                    orientation: 0
                })),
                edges
            };

            expect(() => new CubieCube(invalid))
                .toThrow(/duplicate edge piece 0/i);
        });

        it('should reject missing corner pieces', () => {
            const corners = [];
            for (let i = 0; i < 7; i++) {
                corners.push({ piece: i, orientation: 0 });
            }
            corners.push({ piece: 0, orientation: 0 });

            const invalid = {
                corners,
                edges: Array.from({ length: EDGE_COUNT }, (_, i) => ({
                    piece: i,
                    orientation: 0
                }))
            };

            expect(() => new CubieCube(invalid)).toThrow();
        });

        it('should reject missing edge pieces', () => {
            const edges = [];
            for (let i = 0; i < 11; i++) {
                edges.push({ piece: i, orientation: 0 });
            }
            edges.push({ piece: 0, orientation: 0 });

            const invalid = {
                corners: Array.from({ length: CORNER_COUNT }, (_, i) => ({
                    piece: i,
                    orientation: 0
                })),
                edges
            };

            expect(() => new CubieCube(invalid)).toThrow();
        });

        it('should reject invalid corner orientation sum', () => {
            const corners = Array.from({ length: CORNER_COUNT }, (_, i) => ({
                piece: i,
                orientation: 0
            }));

            corners[0].orientation = 1;

            const invalid = {
                corners,
                edges: Array.from({ length: EDGE_COUNT }, (_, i) => ({
                    piece: i,
                    orientation: 0
                }))
            };

            expect(() => new CubieCube(invalid))
                .toThrow(/multiple of 3/i);
        });

        it('should reject invalid edge orientation sum', () => {
            const edges = Array.from({ length: EDGE_COUNT }, (_, i) => ({
                piece: i,
                orientation: 0
            }));

            edges[0].orientation = 1;

            const invalid = {
                corners: Array.from({ length: CORNER_COUNT }, (_, i) => ({
                    piece: i,
                    orientation: 0
                })),
                edges
            };

            expect(() => new CubieCube(invalid))
                .toThrow(/multiple of 2/i);
        });

    });

    describe('Equality', () => {

        it('should consider equal cubes equal', () => {
            const cube1 = new CubieCube();
            const cube2 = new CubieCube();

            expect(cube1.equals(cube2)).toBe(true);
        });

        it('should consider different cubes different', () => {
            const cube1 = new CubieCube();

            const modified = {
                corners: cube1.corners.map((c, i) => {
                    if (i === 0) return { piece: 1, orientation: 0 };
                    if (i === 1) return { piece: 0, orientation: 0 };
                    return { ...c };
                }),
                edges: cube1.edges.map((e, i) => {
                    if (i === 0) return { piece: 1, orientation: 0 };
                    if (i === 1) return { piece: 0, orientation: 0 };
                    return { ...e };
                })
            };

            const cube2 = new CubieCube(modified);

            expect(cube1.equals(cube2)).toBe(false);
        });

        it('should return false for non-CubieCube objects', () => {
            const cube = new CubieCube();
            expect(cube.equals({})).toBe(false);
            expect(cube.equals(null)).toBe(false);
        });

    });

});


describe('CubeValidator - Isolated', () => {

    describe('isSolved', () => {

        it('should identify solved cube', () => {
            const cube = new CubieCube();
            expect(CubeValidator.isSolved(cube)).toBe(true);
        });

        it('should identify unsolved cube by position swap', () => {
            const state = {
                corners: Array.from({ length: CORNER_COUNT }, (_, i) => {
                    if (i === 0) return { piece: 1, orientation: 0 };
                    if (i === 1) return { piece: 0, orientation: 0 };
                    return { piece: i, orientation: 0 };
                }),
                edges: Array.from({ length: EDGE_COUNT }, (_, i) => {
                    if (i === 0) return { piece: 1, orientation: 0 };
                    if (i === 1) return { piece: 0, orientation: 0 };
                    return { piece: i, orientation: 0 };
                })
            };

            const cube = new CubieCube(state);
            expect(CubeValidator.isSolved(cube)).toBe(false);
        });

    });

});