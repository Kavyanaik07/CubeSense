// core/solver/coordinates/EdgeOrientation.js
import { CubieCube } from '../../cube/CubieCube.js';

export class EdgeOrientation {

    static encode(cube) {
        let coord = 0;

        for (let i = 0; i < 11; i++) {
            coord = coord * 2 + cube.edges[i].orientation;
        }

        return coord;
    }

    static decode(coord) {
        const corners = new Array(8).fill().map((_, i) => ({
            piece: i,
            orientation: 0
        }));

        const edges = new Array(12);

        let sum = 0;

        for (let i = 10; i >= 0; i--) {
            const ori = coord % 2;
            edges[i] = { piece: i, orientation: ori };
            sum += ori;
            coord = Math.floor(coord / 2);
        }

        edges[11] = {
            piece: 11,
            orientation: (2 - (sum % 2)) % 2
        };

        return new CubieCube({ corners, edges });
    }
}