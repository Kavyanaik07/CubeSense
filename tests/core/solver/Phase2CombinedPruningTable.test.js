import { describe, it, expect } from 'vitest';
import { Phase2CombinedPruningTable } from '../../../core/solver/pruning/Phase2CombinedPruningTable.js';

describe('Phase2CombinedPruningTable (Fallback Mode)', () => {

    it('Should be disabled in safe shipping mode', () => {
        const table = Phase2CombinedPruningTable.get();
        expect(table).toBeNull();
    });

});