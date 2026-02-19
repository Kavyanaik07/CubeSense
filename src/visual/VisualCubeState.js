// src/visual/VisualCubeState.js

export const FACE_COLORS = {
  U: "#ffffff", // white
  R: "#ff0000", // red
  F: "#00ff00", // green
  D: "#ffff00", // yellow
  L: "#ff8c00", // orange
  B: "#0000ff", // blue
};

export class VisualCubeState {
  constructor() {
    this.reset();
  }

  reset() {
    // 54 facelets
    this.facelets = [
      ...Array(9).fill("U"),
      ...Array(9).fill("R"),
      ...Array(9).fill("F"),
      ...Array(9).fill("D"),
      ...Array(9).fill("L"),
      ...Array(9).fill("B"),
    ];
  }

  setFromFaceletString(faceletString) {
    this.facelets = faceletString.split("");
  }

  getFacelets() {
    return this.facelets;
  }
}