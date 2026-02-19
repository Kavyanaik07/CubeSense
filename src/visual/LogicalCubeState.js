// src/visual/LogicalCubeState.js

export class LogicalCubeState {
  constructor() {
    this.reset();
  }

  reset() {
    this.state = {
      U: Array(9).fill("U"),
      R: Array(9).fill("R"),
      F: Array(9).fill("F"),
      D: Array(9).fill("D"),
      L: Array(9).fill("L"),
      B: Array(9).fill("B"),
    };
  }

  getFaceletString() {
    return (
      this.state.U.join("") +
      this.state.R.join("") +
      this.state.F.join("") +
      this.state.D.join("") +
      this.state.L.join("") +
      this.state.B.join("")
    );
  }
}