import { Phase2CombinedPruningTable } from '../core/solver/pruning/Phase2CombinedPruningTable.js';

const pruning = Phase2CombinedPruningTable.generate();
Phase2CombinedPruningTable.saveToFile(pruning);

console.log("Phase 2 pruning table saved.");