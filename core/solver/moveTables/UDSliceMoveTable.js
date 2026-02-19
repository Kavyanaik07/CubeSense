// core/solver/moveTables/UDSliceMoveTable.js
// PURE Coordinate-Based UDSlice Move Table (495 × 18)
// Correct permutation composition

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { UDSlice } from '../coordinates/UDSlice.js';
import { PHASE1_MOVES } from '../tables/Phase1Moves.js';
import { MOVE_EDGE_PERMUTATIONS } from '../../moves/MovePermutations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class UDSliceMoveTable {

    static SIZE = 495;
    static MOVE_COUNT = PHASE1_MOVES.length;
    static table = null;

    static saveToFile() {

        console.log("Generating UDSlice Move Table (CORRECTED)...");

        const table = Array.from(
            { length: this.SIZE },
            () => new Uint16Array(this.MOVE_COUNT)
        );

        for (let coord = 0; coord < this.SIZE; coord++) {

            const edges = UDSlice.decode(coord);

            for (let m = 0; m < this.MOVE_COUNT; m++) {

                const move = PHASE1_MOVES[m];
                const perm = MOVE_EDGE_PERMUTATIONS[move];

                const newEdges = new Array(12);

                // ✅ CORRECT permutation application
                for (let i = 0; i < 12; i++) {
                    newEdges[perm[i]] = edges[i];
                }

                const newCoord = UDSlice.encode({ edges: newEdges });
                table[coord][m] = newCoord;
            }
        }

        const flat = new Uint16Array(this.SIZE * this.MOVE_COUNT);
        let idx = 0;

        for (let i = 0; i < this.SIZE; i++) {
            for (let m = 0; m < this.MOVE_COUNT; m++) {
                flat[idx++] = table[i][m];
            }
        }

        const filePath = path.join(__dirname, 'udSliceMoveTable.bin');
        fs.writeFileSync(filePath, Buffer.from(flat.buffer));

        console.log("UDSlice Move Table saved.");
    }

    static get() {

        if (!this.table) {

            const filePath = path.join(__dirname, 'udSliceMoveTable.bin');

            if (!fs.existsSync(filePath)) {
                throw new Error("Missing udSliceMoveTable.bin. Run generatePhase1Tables.js");
            }

            const buffer = fs.readFileSync(filePath);
            const data = new Uint16Array(buffer.buffer, buffer.byteOffset, buffer.byteLength / 2);

            this.table = Array.from(
                { length: this.SIZE },
                () => new Uint16Array(this.MOVE_COUNT)
            );

            let idx = 0;
            for (let i = 0; i < this.SIZE; i++) {
                for (let m = 0; m < this.MOVE_COUNT; m++) {
                    this.table[i][m] = data[idx++];
                }
            }
        }

        return this.table;
    }
}