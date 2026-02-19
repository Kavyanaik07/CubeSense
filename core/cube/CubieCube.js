// core/cube/CubieCube.js
// Industrial immutable cube with optional validation bypass

import { CORNER_COUNT, EDGE_COUNT } from './constants.js';
import { CubeValidator } from './CubeValidator.js';
import { MoveApplier } from '../moves/MoveApplier.js';

export class CubieCube {

    /**
     * @param {Object|null} state
     * @param {boolean} validateState - whether to enforce full cube validation
     */
    constructor(state = null, validateState = true) {

        CubeValidator.validateStateObject(state);

        if (state) {

            this.corners = state.corners.map(c => ({
                piece: c.piece,
                orientation: c.orientation
            }));

            this.edges = state.edges.map(e => ({
                piece: e.piece,
                orientation: e.orientation
            }));

        } else {

            this.corners = Array.from(
                { length: CORNER_COUNT },
                (_, i) => ({
                    piece: i,
                    orientation: 0
                })
            );

            this.edges = Array.from(
                { length: EDGE_COUNT },
                (_, i) => ({
                    piece: i,
                    orientation: 0
                })
            );
        }

        // 🔥 Only validate when requested
        if (validateState) {
            CubeValidator.validate(this);
        }

        this.#deepFreeze();
    }

    applyMove(moveName) {
        return MoveApplier.apply(this, moveName);
    }

    applyMoves(moves) {
        return MoveApplier.applySequence(this, moves);
    }

    isSolved() {
        return CubeValidator.isSolved(this);
    }

    equals(other) {

        if (!(other instanceof CubieCube)) return false;

        for (let i = 0; i < CORNER_COUNT; i++) {
            if (
                this.corners[i].piece !== other.corners[i].piece ||
                this.corners[i].orientation !== other.corners[i].orientation
            ) return false;
        }

        for (let i = 0; i < EDGE_COUNT; i++) {
            if (
                this.edges[i].piece !== other.edges[i].piece ||
                this.edges[i].orientation !== other.edges[i].orientation
            ) return false;
        }

        return true;
    }

    clone() {
        return new CubieCube({
            corners: this.corners,
            edges: this.edges
        });
    }

    toString() {

        const cornerStr = this.corners
            .map(c => `${c.piece}:${c.orientation}`)
            .join(' ');

        const edgeStr = this.edges
            .map(e => `${e.piece}:${e.orientation}`)
            .join(' ');

        return `CubieCube {
  Corners: [${cornerStr}]
  Edges: [${edgeStr}]
}`;
    }

    static random() {
        return new CubieCube();
    }

    #deepFreeze() {
        this.corners.forEach(Object.freeze);
        this.edges.forEach(Object.freeze);
        Object.freeze(this.corners);
        Object.freeze(this.edges);
        Object.freeze(this);
    }
}