// src/controllers/CubeController.js

import { AnimationEngine } from "../visual/AnimationEngine";
import { CubeState } from "../core/CubeState";
import { ScrambleGenerator } from "../core/ScrambleGenerator";

export class CubeController {
  constructor(cubeGroup) {
    this.cubeGroup = cubeGroup;
    this.animationEngine = new AnimationEngine();
    this.state = new CubeState();
    this.scrambler = new ScrambleGenerator();

    this.worker = new Worker(
      new URL("../workers/solver.worker.js", import.meta.url),
      { type: "module" }
    );

    this.worker.onmessage = (e) => {
      const { success, solution, error } = e.data;

      if (!success) {
        console.error("Solver error:", error);
        return;
      }

      console.log("Solver solution:", solution);

      solution.forEach(move => {
        this.animationEngine.enqueue(move);
      });
    };
  }

  // =============================
  // SCRAMBLE
  // =============================

  scramble(length = 20) {
    const scramble = this.scrambler.generate(length);
    const moves = scramble.split(" ");

    moves.forEach(move => {
      this.applyMove(move);
    });

    return scramble;
  }

  applyMove(move) {
    this.state.applyMove(move);
    this.animationEngine.enqueue(move);
  }

  applyMoves(sequence) {
    const moves = sequence.split(" ");
    moves.forEach(move => this.applyMove(move));
  }

  // =============================
  // REAL SOLVER
  // =============================

  solveWithEngine() {
    const facelets = this.state.getFaceletString();

    console.log("Sending to solver:", facelets);

    this.worker.postMessage({ facelets });
  }

  update(delta) {
    this.animationEngine.update(delta, this.cubeGroup);
  }

  isSolved() {
    return this.state.isSolved();
  }
}