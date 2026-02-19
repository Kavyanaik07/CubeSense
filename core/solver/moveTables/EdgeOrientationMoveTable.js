import { EdgeOrientation } from '../coordinates/EdgeOrientation.js';
import { MoveApplier } from '../../moves/MoveApplier.js';
import { BASIC_MOVES } from './MoveList.js';
import { CubieCube } from '../../cube/CubieCube.js';

export class EdgeOrientationMoveTable {

    static SIZE = 2048;

    static generate() {

        const table = Array.from({ length: this.SIZE }, () =>
            new Uint16Array(BASIC_MOVES.length)
        );

        for (let coord = 0; coord < this.SIZE; coord++) {

            const baseCube = EdgeOrientation.decode(coord);

            for (let m = 0; m < BASIC_MOVES.length; m++) {

                // clone cube to prevent mutation
                const cube = new CubieCube(baseCube);

                // MoveApplier.apply returns a new CubieCube; capture it
                const moved = MoveApplier.apply(cube, BASIC_MOVES[m]);

                table[coord][m] = EdgeOrientation.encode(moved);
            }
        }

        return table;
    }
}