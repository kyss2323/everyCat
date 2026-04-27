import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Vector3 } from 'three';
import { ROOM_W, ROOM_D, WALL_H } from './Room';

const TARGET = new Vector3(0, 0.3, -0.5);

const MARGIN = 0.3;
const BOUNDS = {
  minX: -ROOM_W / 2 + MARGIN,
  maxX: ROOM_W / 2 - MARGIN,
  minY: 1.0,
  maxY: WALL_H + 1,
  minZ: -ROOM_D / 2 + MARGIN,
  maxZ: ROOM_D / 2 + 2,
};

function CameraClamp() {
  const { camera } = useThree();

  useFrame(() => {
    const pos = camera.position;
    if (pos.x < BOUNDS.minX) pos.x = BOUNDS.minX;
    if (pos.x > BOUNDS.maxX) pos.x = BOUNDS.maxX;
    if (pos.y < BOUNDS.minY) pos.y = BOUNDS.minY;
    if (pos.y > BOUNDS.maxY) pos.y = BOUNDS.maxY;
    if (pos.z < BOUNDS.minZ) pos.z = BOUNDS.minZ;
    if (pos.z > BOUNDS.maxZ) pos.z = BOUNDS.maxZ;
  });

  return null;
}

export default function CameraController() {
  return (
    <>
      <CameraClamp />
      <OrbitControls
        makeDefault
        target={TARGET}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.3}
        minDistance={2}
        maxDistance={5}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}
