import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { UDSliceMoveTable } from '../moveTables/UDSliceMoveTable.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class UDSlicePruningTable {

    static SIZE = 495;
    static table = null;

    static saveToFile() {

        console.log("Generating UDSlice Pruning Table (FAST BFS)...");

        const moveTable = UDSliceMoveTable.get();

        const table = new Uint8Array(this.SIZE).fill(255);
        const queue = new Uint16Array(this.SIZE);

        let head = 0;
        let tail = 0;

        // Start from solved
        table[0] = 0;
        queue[tail++] = 0;

        while (head < tail) {

            const current = queue[head++];
            const depth = table[current];

            const moves = moveTable[current];

            for (let m = 0; m < moves.length; m++) {

                const next = moves[m];

                if (table[next] === 255) {
                    table[next] = depth + 1;
                    queue[tail++] = next;
                }
            }
        }

        const filePath = path.join(__dirname, 'udSlicePruning.bin');
        fs.writeFileSync(filePath, Buffer.from(table));

        console.log("UDSlice Pruning saved.");
    }

    static get() {

        if (!this.table) {

            const filePath = path.join(__dirname, 'udSlicePruning.bin');

            if (!fs.existsSync(filePath)) {
                throw new Error("Missing udSlicePruning.bin. Run generatePhase1Tables.js");
            }

            this.table = new Uint8Array(fs.readFileSync(filePath));
        }

        return this.table;
    }
}