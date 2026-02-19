// src/engine/MoveParser.js

export class MoveParser {
  constructor() {
    this.validFaces = ["R", "L", "U", "D", "F", "B"];
  }

  parse(sequence) {
    if (!sequence || typeof sequence !== "string") {
      return [];
    }

    const tokens = sequence.trim().split(/\s+/);
    const parsedMoves = [];

    for (const token of tokens) {
      const move = this.parseSingleMove(token);
      if (move) {
        parsedMoves.push(move);
      }
    }

    return parsedMoves;
  }

  parseSingleMove(token) {
    if (!token) return null;

    const face = token[0];
    if (!this.validFaces.includes(face)) {
      console.warn(`Invalid move ignored: ${token}`);
      return null;
    }

    let direction = 1; // clockwise default
    let turns = 1;

    if (token.includes("'")) {
      direction = -1;
    }

    if (token.includes("2")) {
      turns = 2;
    }

    return {
      face,
      direction,
      turns,
    };
  }
}