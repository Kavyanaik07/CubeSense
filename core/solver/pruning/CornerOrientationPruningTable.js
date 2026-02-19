// core/solver/pruning/CornerOrientationPruningTable.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { CornerOrientationMoveTable } from '../moveTables/CornerOrientationMoveTable.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class CornerOrientationPruningTable {

    static SIZE = 2187;
    static table = null;

    static saveToFile() {
        console.log("Generating Corner Orientation Pruning Table...");
        const moveTable = CornerOrientationMoveTable.get();

        const table = new Uint8Array(this.SIZE).fill(255);
        table[0] = 0;

        let depth = 0;
        let done = 1;

        while (done < this.SIZE) {
            for (let i = 0; i < this.SIZE; i++) {
                if (table[i] === depth) {
                    for (let m = 0; m < moveTable[i].length; m++) {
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

        const filePath = path.join(__dirname, 'cornerOrientationPruning.bin');
        fs.writeFileSync(filePath, Buffer.from(table));
        console.log("Corner Orientation Pruning saved.");
    }

    static get() {
        if (!this.table) {
            const filePath = path.join(__dirname, 'cornerOrientationPruning.bin');
            if (!fs.existsSync(filePath)) {
                throw new Error("Missing cornerOrientationPruning.bin. Run generatePhase1Tables.js");
            }

            const buffer = fs.readFileSync(filePath);
            this.table = new Uint8Array(
                buffer.buffer,
                buffer.byteOffset,
                buffer.byteLength
            );
        }
        return this.table;
    }

    // ✅ Needed for tests
    static generate() {
        return this.get();
    }
}