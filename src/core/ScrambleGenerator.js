// src/core/ScrambleGenerator.js

export class ScrambleGenerator {
  constructor() {
    this.moves = ["R","L","U","D","F","B"];
    this.modifiers = ["", "'", "2"];
  }

  generate(length = 20) {
    const scramble = [];
    let previous = null;

    for (let i = 0; i < length; i++) {
      let move;

      do {
        const base = this.moves[Math.floor(Math.random() * this.moves.length)];
        const mod = this.modifiers[Math.floor(Math.random() * this.modifiers.length)];
        move = base + mod;
      } while (this.isInvalid(move, previous));

      scramble.push(move);
      previous = move;
    }

    return scramble.join(" ");
  }

  isInvalid(move, previous) {
    if (!previous) return false;

    // Prevent same face twice
    return move[0] === previous[0];
  }
}