import { Phase2CombinedMoveTable } from '../core/solver/moveTables/Phase2CombinedMoveTable.js';

console.log('Starting Phase 2 move table generation...');
console.log('This will take 1–2 minutes...');

Phase2CombinedMoveTable.saveToFile();

console.log('✅ Phase 2 move table generated successfully.');