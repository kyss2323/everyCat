import { Canvas } from '@react-three/fiber';
import Lighting from './Lighting';
import Room from './Room';
import CameraController from './CameraController';
import CatModel from '../entities/CatModel';

export default function GameCanvas() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 3, 3.5], fov: 55, near: 0.1, far: 50 }}
      gl={{ antialias: true, powerPreference: 'default' }}
      dpr={[1, 1.5]}
      style={{ touchAction: 'none' }}
    >
      <color attach="background" args={['#1a1a2e']} />

      <Lighting />
      <CameraController />
      <Room />
      <CatModel />
    </Canvas>
  );
}
