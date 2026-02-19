// src/workers/solver.worker.js

import { SolverService } from "../../core/solver/SolverService.js";

const solverService = new SolverService({
  maxPhase2Depth: 18,
  maxTimeMs: 10000,
});

solverService.initialize();

self.onmessage = (event) => {
  const { facelets } = event.data;

  try {
    const result = solverService.solve(facelets);

    self.postMessage({
      success: result.success,
      solution: result.solution || [],
      error: result.error || null,
    });

  } catch (err) {
    self.postMessage({
      success: false,
      solution: [],
      error: err.message,
    });
  }
};