// core/solver/coordinates/Phase2CombinedCoordinate.js
// Stable Phase 2 coordinate: CornerPermutation × UDSlicePermutation
// Total size: 40320 × 24 = 967,680

import { CornerPermutation } from './CornerPermutation.js';
import { UDSlicePermutation } from './UDSlicePermutation.js';

export class Phase2CombinedCoordinate {

    static CORNER_SIZE = 40320;
    static SLICE_SIZE = 24;
    static TOTAL_SIZE = 40320 * 24; // 967,680

    // --------------------------------------------------
    // ENCODE
    // --------------------------------------------------
    static encode(cube) {

        const cornerCoord = CornerPermutation.encode(cube);
        const sliceCoord = UDSlicePermutation.encode(cube);

        return cornerCoord * this.SLICE_SIZE + sliceCoord;
    }

    // --------------------------------------------------
    // DECODE
    // --------------------------------------------------
    static decode(coord) {

        const cornerCoord = Math.floor(coord / this.SLICE_SIZE);
        const sliceCoord = coord % this.SLICE_SIZE;

        // Decode corner permutation
        const cube = CornerPermutation.decode(cornerCoord);

        // Apply slice permutation safely
        return UDSlicePermutation.applyToCube(sliceCoord, cube);
    }
}