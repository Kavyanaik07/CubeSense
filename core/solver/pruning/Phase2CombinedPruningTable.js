// core/solver/pruning/Phase2CombinedPruningTable.js
// 🚫 Disabled for safe shipping mode

export class Phase2CombinedPruningTable {

    static get() {
        console.warn(
            "Phase2CombinedPruningTable disabled — using DFS fallback mode."
        );
        return null;
    }

    static generate() {
        throw new Error(
            "Phase2CombinedPruningTable disabled."
        );
    }
}