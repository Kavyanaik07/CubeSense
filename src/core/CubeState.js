// src/core/CubeState.js

export class CubeState {
  constructor() {
    this.reset();
  }

  reset() {
    // 8 corners
    this.corners = [
      0,1,2,3,4,5,6,7
    ];

    // 12 edges
    this.edges = [
      0,1,2,3,4,5,6,7,8,9,10,11
    ];
  }

  clone() {
    const newState = new CubeState();
    newState.corners = [...this.corners];
    newState.edges = [...this.edges];
    return newState;
  }

  applyMove(move) {
    const base = move[0];
    const isPrime = move.includes("'");
    const isDouble = move.includes("2");

    const times = isDouble ? 2 : 1;
    const direction = isPrime ? -1 : 1;

    for (let i = 0; i < times; i++) {
      this.rotateFace(base, direction);
    }
  }

  rotateFace(face, dir) {
    const cornerCycles = {
      R: [0,3,7,4],
      L: [1,2,6,5],
      U: [0,1,2,3],
      D: [4,7,6,5],
      F: [0,4,5,1],
      B: [2,3,7,6]
    };

    const edgeCycles = {
      R: [0,11,4,8],
      L: [2,9,6,10],
      U: [0,1,2,3],
      D: [4,7,6,5],
      F: [1,8,5,9],
      B: [3,10,7,11]
    };

    this.cycle(this.corners, cornerCycles[face], dir);
    this.cycle(this.edges, edgeCycles[face], dir);
  }

  cycle(arr, indices, dir) {
    if (!indices) return;

    if (dir === 1) {
      const temp = arr[indices[3]];
      for (let i = 3; i > 0; i--) {
        arr[indices[i]] = arr[indices[i - 1]];
      }
      arr[indices[0]] = temp;
    } else {
      const temp = arr[indices[0]];
      for (let i = 0; i < 3; i++) {
        arr[indices[i]] = arr[indices[i + 1]];
      }
      arr[indices[3]] = temp;
    }
  }

  isSolved() {
    for (let i = 0; i < 8; i++) {
      if (this.corners[i] !== i) return false;
    }
    for (let i = 0; i < 12; i++) {
      if (this.edges[i] !== i) return false;
    }
    return true;
  }
}