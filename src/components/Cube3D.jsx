import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

/* ----------------------------
   Single small cube (cubie)
----------------------------- */
function Cubie({ position }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.9, 0.9, 0.9]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

/* ----------------------------
   Main 3D Cube Component
----------------------------- */
export default function Cube3D() {
  return (
    <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
      
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      {/* 3x3x3 Cubes */}
      {[-1, 0, 1].map(x =>
        [-1, 0, 1].map(y =>
          [-1, 0, 1].map(z => (
            <Cubie
              key={`${x}${y}${z}`}
              position={[x, y, z]}
            />
          ))
        )
      )}

      <OrbitControls />
    </Canvas>
  );
}