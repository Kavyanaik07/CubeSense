import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { CubeScene } from "./CubeScene";

export default function VisualCube() {
  return (
    <Canvas camera={{ position: [5, 5, 5] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} />
      <CubeScene />
      <OrbitControls />
    </Canvas>
  );
}