import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CubeController } from "../controllers/CubeController";

export function CubeScene() {
  const cubeGroup = useRef();
  const controller = useRef(null);

useEffect(() => {
  const handleKey = (e) => {
    if (e.key === "s") {
      controller.current.solveCurrentCube();
    }
  };

  window.addEventListener("keydown", handleKey);

  return () => {
    window.removeEventListener("keydown", handleKey);
  };
}, []);

  useFrame((_, delta) => {
    if (controller.current) {
      controller.current.update(delta);
    }
  });

  const cubies = [];

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        cubies.push(
          <mesh key={`${x}-${y}-${z}`} position={[x, y, z]}>
            <boxGeometry args={[0.95, 0.95, 0.95]} />

            {/* RIGHT */}
            <meshStandardMaterial
              attach="material-0"
              color={x === 1 ? "red" : "black"}
            />

            {/* LEFT */}
            <meshStandardMaterial
              attach="material-1"
              color={x === -1 ? "orange" : "black"}
            />

            {/* TOP */}
            <meshStandardMaterial
              attach="material-2"
              color={y === 1 ? "white" : "black"}
            />

            {/* BOTTOM */}
            <meshStandardMaterial
              attach="material-3"
              color={y === -1 ? "yellow" : "black"}
            />

            {/* FRONT */}
            <meshStandardMaterial
              attach="material-4"
              color={z === 1 ? "green" : "black"}
            />

            {/* BACK */}
            <meshStandardMaterial
              attach="material-5"
              color={z === -1 ? "blue" : "black"}
            />
          </mesh>
        );
      }
    }
  }

  return <group ref={cubeGroup}>{cubies}</group>;
}