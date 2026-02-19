// core/solver/coordinates/UDSlice.js
// Tracks whether slice edges are in slice positions
// Range: 0–494
// Coordinate 0 = slice edges exactly in positions 8–11

export class UDSlice {

    static SLICE_EDGES = [8, 9, 10, 11];

    static encode(cube) {

        let coord = 0;
        let r = 4;

        for (let i = 11; i >= 0; i--) {

            const isSliceEdge = this.SLICE_EDGES.includes(cube.edges[i].piece);

            if (isSliceEdge) {
                r--;
            } else if (r > 0) {
                coord += this.nCr(i, r - 1);
            }
        }

        return coord;
    }

    static decode(coord) {

        const edges = new Array(12);
        const sliceSet = new Set(this.SLICE_EDGES);

        let r = 4;
        let k = coord;

        for (let i = 11; i >= 0; i--) {

            if (r === 0) {
                edges[i] = -1;
                continue;
            }

            const comb = this.nCr(i, r - 1);

            if (k >= comb) {
                k -= comb;
                edges[i] = -1;
            } else {
                edges[i] = 1;
                r--;
            }
        }

        let sliceIdx = 0;
        let otherIdx = 0;

        const otherEdges = [];
        for (let i = 0; i < 12; i++) {
            if (!sliceSet.has(i)) otherEdges.push(i);
        }

        for (let i = 0; i < 12; i++) {
            if (edges[i] === 1) {
                edges[i] = this.SLICE_EDGES[sliceIdx++];
            } else {
                edges[i] = otherEdges[otherIdx++];
            }
        }

        return edges;
    }

    static nCr(n, r) {
        if (r < 0 || r > n) return 0;

        let res = 1;
        for (let i = 1; i <= r; i++) {
            res = res * (n - i + 1) / i;
        }

        return Math.floor(res);
    }
}