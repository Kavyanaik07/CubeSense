// core/utils/MoveOptimizer.js

export class MoveOptimizer {

    static optimize(moves) {

        if (!moves || moves.length === 0) return [];

        const result = [];

        for (const move of moves) {

            if (result.length === 0) {
                result.push(move);
                continue;
            }

            const last = result[result.length - 1];

            if (last[0] === move[0]) {

                const combined = this.combine(last, move);

                result.pop();

                if (combined) {
                    result.push(combined);
                }

            } else {
                result.push(move);
            }
        }

        return result;
    }

    static combine(a, b) {

        const base = a[0];

        const map = {
            "": 1,
            "2": 2,
            "'": 3
        };

        const getPower = (m) => {
            if (m.endsWith("2")) return 2;
            if (m.endsWith("'")) return 3;
            return 1;
        };

        const total = (getPower(a) + getPower(b)) % 4;

        if (total === 0) return null;
        if (total === 1) return base;
        if (total === 2) return base + "2";
        if (total === 3) return base + "'";

        return null;
    }
}