import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';

export default function PlaceholderCat() {
  const ref = useRef<Group>(null);

  // 숨쉬기 애니메이션
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(Date.now() * 0.002) * 0.03;
  });

  return (
    <group ref={ref} position={[0, 0.35, 0]}>
      {/* 몸통 */}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#f4a460" roughness={0.7} />
      </mesh>

      {/* 머리 */}
      <mesh position={[0, 0.35, 0.2]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#f4a460" roughness={0.7} />
      </mesh>

      {/* 왼쪽 귀 */}
      <mesh position={[-0.15, 0.55, 0.15]} rotation={[0, 0, -0.3]}>
        <coneGeometry args={[0.08, 0.15, 4]} />
        <meshStandardMaterial color="#f4a460" roughness={0.7} />
      </mesh>

      {/* 오른쪽 귀 */}
      <mesh position={[0.15, 0.55, 0.15]} rotation={[0, 0, 0.3]}>
        <coneGeometry args={[0.08, 0.15, 4]} />
        <meshStandardMaterial color="#f4a460" roughness={0.7} />
      </mesh>

      {/* 왼쪽 눈 */}
      <mesh position={[-0.08, 0.38, 0.42]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      {/* 오른쪽 눈 */}
      <mesh position={[0.08, 0.38, 0.42]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      {/* 코 */}
      <mesh position={[0, 0.32, 0.44]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#ff9999" />
      </mesh>

      {/* 꼬리 */}
      <mesh position={[0, 0.1, -0.35]} rotation={[0.5, 0, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.02, 0.5, 8]} />
        <meshStandardMaterial color="#f4a460" roughness={0.7} />
      </mesh>
    </group>
  );
}
