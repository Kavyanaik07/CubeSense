import { CornerOrientation } from '../coordinates/CornerOrientation.js';
import { MoveApplier } from '../../moves/MoveApplier.js';
import { BASIC_MOVES } from './MoveList.js';
import { CubieCube } from '../../cube/CubieCube.js';

export class CornerOrientationMoveTable {

    static SIZE = 2187;

    static generate() {

        const table = Array.from({ length: this.SIZE }, () =>
            new Uint16Array(BASIC_MOVES.length)
        );

        for (let coord = 0; coord < this.SIZE; coord++) {

            const baseCube = CornerOrientation.decode(coord);

            for (let m = 0; m < BASIC_MOVES.length; m++) {

                // clone cube to prevent mutation
                const cube = new CubieCube(baseCube);

                // MoveApplier.apply returns a new CubieCube; capture it
                const moved = MoveApplier.apply(cube, BASIC_MOVES[m]);

                table[coord][m] = CornerOrientation.encode(moved);
            }
        }

        return table;
    }
}