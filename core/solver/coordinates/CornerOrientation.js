// core/solver/coordinates/CornerOrientation.js
import { CubieCube } from '../../cube/CubieCube.js';

export class CornerOrientation {

    static encode(cube) {
        let coord = 0;

        for (let i = 0; i < 7; i++) {
            coord = coord * 3 + cube.corners[i].orientation;
        }

        return coord;
    }

    static decode(coord) {
        const corners = new Array(8);
        const edges = new Array(12).fill().map((_, i) => ({
            piece: i,
            orientation: 0
        }));

        let sum = 0;

        for (let i = 6; i >= 0; i--) {
            const ori = coord % 3;
            corners[i] = { piece: i, orientation: ori };
            sum += ori;
            coord = Math.floor(coord / 3);
        }

        corners[7] = {
            piece: 7,
            orientation: (3 - (sum % 3)) % 3
        };

        return new CubieCube({ corners, edges });
    }
}