export default function Lighting() {
  return (
    <>
      {/* 실내 전체 기본 조명 */}
      <ambientLight intensity={0.5} color="#ffeedd" />

      {/* 천장 조명 (실내등 느낌) */}
      <pointLight
        position={[0, 2.6, 0]}
        intensity={0.6}
        color="#fff5e6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* 창문에서 들어오는 햇빛 (뒷벽 창문) */}
      <directionalLight
        position={[0, 3, -4]}
        intensity={0.4}
        color="#ffe8cc"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={10}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-2}
      />

      {/* 왼쪽 창문에서 들어오는 빛 */}
      <directionalLight
        position={[-4, 2.5, 0]}
        intensity={0.25}
        color="#aaccff"
      />
    </>
  );
}
