// src/visual/AnimationEngine.js

import * as THREE from "three";

export class AnimationEngine {
  constructor() {
    this.activeMove = null;
    this.rotationGroup = null;
    this.speed = Math.PI * 2; // radians/sec
    this.moveQueue = [];
  }

  // Add move to queue
  enqueue(move) {
    this.moveQueue.push(move);
  }

  // Called every frame from CubeScene
  update(delta, cubeGroup) {
    // Start next move if idle
    if (!this.activeMove && this.moveQueue.length > 0) {
      const nextMove = this.moveQueue.shift();
      this.start(nextMove, cubeGroup);
    }

    if (!this.activeMove) return;

    const step =
      this.speed * delta * this.activeMove.direction;

    this.rotationGroup.rotation[this.activeMove.axis] += step;
    this.activeMove.rotated += Math.abs(step);

    if (this.activeMove.rotated >= this.activeMove.targetAngle) {
      this.snapToExactAngle();
      this.finish(cubeGroup);
    }
  }

  // Start a move
  start(move, cubeGroup) {
    if (this.activeMove) return;

    const baseMove = move[0];
    const isPrime = move.includes("'");
    const isDouble = move.includes("2");

    const axisMap = {
      R: { axis: "x", layer: 1, dir: -1 },
      L: { axis: "x", layer: -1, dir: 1 },
      U: { axis: "y", layer: 1, dir: -1 },
      D: { axis: "y", layer: -1, dir: 1 },
      F: { axis: "z", layer: 1, dir: -1 },
      B: { axis: "z", layer: -1, dir: 1 },
    };

    const config = axisMap[baseMove];
    if (!config) return;

    let direction = config.dir;
    if (isPrime) direction *= -1;

    const targetAngle = isDouble ? Math.PI : Math.PI / 2;

    this.activeMove = {
      axis: config.axis,
      layer: config.layer,
      direction,
      rotated: 0,
      targetAngle,
    };

    this.rotationGroup = new THREE.Group();

    const children = [...cubeGroup.children];

    children.forEach((cubie) => {
      if (
        Math.round(cubie.position[config.axis]) ===
        config.layer
      ) {
        this.rotationGroup.add(cubie);
      }
    });

    cubeGroup.add(this.rotationGroup);
  }

  // Snap exactly to target angle
  snapToExactAngle() {
    const axis = this.activeMove.axis;
    const exact =
      this.activeMove.targetAngle *
      this.activeMove.direction;

    this.rotationGroup.rotation[axis] = exact;
    this.rotationGroup.updateMatrix();
  }

  // Finish move and reattach cubies cleanly
  finish(cubeGroup) {
    const children = [...this.rotationGroup.children];

    children.forEach((cubie) => {
      cubie.applyMatrix4(this.rotationGroup.matrix);

      // Reset floating drift
      cubie.position.set(
        Math.round(cubie.position.x),
        Math.round(cubie.position.y),
        Math.round(cubie.position.z)
      );

      cubie.rotation.setFromRotationMatrix(
        cubie.matrix
      );

      cubeGroup.add(cubie);
    });

    cubeGroup.remove(this.rotationGroup);

    this.rotationGroup = null;
    this.activeMove = null;
  }

  // Are we currently animating?
  isAnimating() {
    return this.activeMove !== null;
  }
}