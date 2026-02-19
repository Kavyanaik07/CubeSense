import { EdgeOrientationMoveTable } from '../moveTables/EdgeOrientationMoveTable.js';

export class EdgeOrientationPruningTable {

    static SIZE = 2048;

    static generate() {

        const moveTable = EdgeOrientationMoveTable.generate();

        const table = new Uint8Array(this.SIZE).fill(255);
        table[0] = 0;

        let depth = 0;
        let done = 1;

        while (done < this.SIZE) {

            for (let i = 0; i < this.SIZE; i++) {

                if (table[i] === depth) {

                    for (let m = 0; m < 6; m++) {

                        const next = moveTable[i][m];

                        if (table[next] === 255) {
                            table[next] = depth + 1;
                            done++;
                        }
                    }
                }
            }

            depth++;
        }

        return table;
    }
}