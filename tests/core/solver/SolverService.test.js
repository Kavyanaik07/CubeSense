import { describe, it, expect, beforeAll } from 'vitest';
import { SolverService } from '../../../core/solver/SolverService.js';

describe('SolverService', () => {

    let service;

    beforeAll(() => {
        service = new SolverService();
        service.initialize();
    });

    it('should solve solved cube', () => {

        const solved =
            'UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB';

        const result = service.solve(solved);

        expect(result.success).toBe(true);
        expect(result.moveCount).toBe(0);
    });

});