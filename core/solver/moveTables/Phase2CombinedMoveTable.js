// core/solver/moveTables/Phase2CombinedMoveTable.js
// 🚫 Disabled for now - Phase2 runs without precomputed move table
// Industrial decision: ship working solver first, optimize later

export class Phase2CombinedMoveTable {

    static get() {
        console.warn(
            "Phase2CombinedMoveTable disabled — using DFS fallback mode."
        );
        return null;
    }

    static generate() {
        throw new Error(
            "Phase2CombinedMoveTable generation disabled in safe shipping mode."
        );
    }

    static saveToFile() {
        throw new Error(
            "Phase2CombinedMoveTable disabled."
        );
    }

    static loadFromFile() {
        return null;
    }
}