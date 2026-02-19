// core/facelet/FaceletCube.js
// Purpose: Represent cube as 54 facelets (UI / vision format)

export class FaceletCube {
    constructor(facelets = null) {
        if (facelets) {
            if (!Array.isArray(facelets) || facelets.length !== 54) {
                throw new Error("FaceletCube must contain exactly 54 elements");
            }
            this.facelets = [...facelets];
        } else {
            this.facelets = [
                ...Array(9).fill('U'),
                ...Array(9).fill('R'),
                ...Array(9).fill('F'),
                ...Array(9).fill('D'),
                ...Array(9).fill('L'),
                ...Array(9).fill('B')
            ];
        }

        Object.freeze(this.facelets);
        Object.freeze(this);
    }

    equals(other) {
        if (!(other instanceof FaceletCube)) return false;
        return this.facelets.every((f, i) => f === other.facelets[i]);
    }
}