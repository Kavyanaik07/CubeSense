// scripts/generatePhase1Tables.js
// Industrial Phase 1 table generator (run ONCE)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { CornerOrientationMoveTable } from '../core/solver/moveTables/CornerOrientationMoveTable.js';
import { EdgeOrientationMoveTable } from '../core/solver/moveTables/EdgeOrientationMoveTable.js';
import { UDSliceMoveTable } from '../core/solver/moveTables/UDSliceMoveTable.js';

import { CornerOrientationPruningTable } from '../core/solver/pruning/CornerOrientationPruningTable.js';
import { EdgeOrientationPruningTable } from '../core/solver/pruning/EdgeOrientationPruningTable.js';
import { UDSlicePruningTable } from '../core/solver/pruning/UDSlicePruningTable.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("🚀 Generating Phase 1 Tables (Industrial Mode)");
console.log("This runs ONCE. After this, tests will be instant.\n");

// Generate move tables
CornerOrientationMoveTable.saveToFile();
EdgeOrientationMoveTable.saveToFile();
UDSliceMoveTable.saveToFile();

// Generate pruning tables
CornerOrientationPruningTable.saveToFile();
EdgeOrientationPruningTable.saveToFile();
UDSlicePruningTable.saveToFile();

console.log("\n✅ Phase 1 tables generated successfully.");
console.log("You never need to regenerate unless logic changes.");