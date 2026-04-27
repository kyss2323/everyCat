import * as THREE from 'three';

export const ROOM_W = 4;       // 가로
export const ROOM_D = 4;       // 세로 (깊이)
export const WALL_H = 2.8;     // 벽 높이
const WALL_T = 0.12;    // 벽 두께

const WIN_W = 1.4;      // 창문 너비
const WIN_H = 1.1;      // 창문 높이
const WIN_Y = 1.5;      // 창문 중심 Y (바닥 기준)
const FRAME_T = 0.04;   // 창틀 두께

const WALL_COLOR = '#f5efe6';
const FLOOR_COLOR = '#dfc9a8';
const CEILING_COLOR = '#f0ebe4';
const FRAME_COLOR = '#a0845c';
const GLASS_COLOR = '#a8d8ea';
const BASEBOARD_COLOR = '#c4a882';

function Floor() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[ROOM_W, ROOM_D]} />
      <meshStandardMaterial color={FLOOR_COLOR} roughness={0.75} />
    </mesh>
  );
}

function Ceiling() {
  return (
    <mesh position={[0, WALL_H, 0]} rotation-x={Math.PI / 2}>
      <planeGeometry args={[ROOM_W, ROOM_D]} />
      <meshStandardMaterial color={CEILING_COLOR} roughness={0.9} side={THREE.FrontSide} />
    </mesh>
  );
}

/** 걸레받이 (바닥과 벽 경계) */
function Baseboard({ width, position, rotation }: { width: number; position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={[width, 0.08, WALL_T + 0.02]} />
      <meshStandardMaterial color={BASEBOARD_COLOR} roughness={0.7} />
    </mesh>
  );
}

/** 솔리드 벽 */
function SolidWall({ width, position, rotation }: { width: number; position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group>
      <mesh position={position} rotation={rotation} receiveShadow>
        <boxGeometry args={[width, WALL_H, WALL_T]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      <Baseboard width={width} position={[position[0], 0.04, position[2]]} rotation={rotation} />
    </group>
  );
}

/** 창문이 있는 벽 */
function WallWithWindow({ width, position, rotation }: { width: number; position: [number, number, number]; rotation?: [number, number, number] }) {
  const halfW = width / 2;
  const halfH = WALL_H / 2;
  const winHalfW = WIN_W / 2;
  const winBottom = WIN_Y - WIN_H / 2;
  const winTop = WIN_Y + WIN_H / 2;

  return (
    <group position={position} rotation={rotation}>
      {/* 창문 아래 벽 */}
      <mesh position={[0, winBottom / 2, 0]} receiveShadow>
        <boxGeometry args={[width, winBottom, WALL_T]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* 창문 위 벽 */}
      <mesh position={[0, (winTop + WALL_H) / 2, 0]} receiveShadow>
        <boxGeometry args={[width, WALL_H - winTop, WALL_T]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* 창문 좌측 벽 */}
      <mesh position={[-(winHalfW + (halfW - winHalfW) / 2), WIN_Y, 0]} receiveShadow>
        <boxGeometry args={[halfW - winHalfW, WIN_H, WALL_T]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* 창문 우측 벽 */}
      <mesh position={[(winHalfW + (halfW - winHalfW) / 2), WIN_Y, 0]} receiveShadow>
        <boxGeometry args={[halfW - winHalfW, WIN_H, WALL_T]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>

      {/* 유리 */}
      <mesh position={[0, WIN_Y, 0]}>
        <planeGeometry args={[WIN_W, WIN_H]} />
        <meshPhysicalMaterial
          color={GLASS_COLOR}
          transparent
          opacity={0.25}
          roughness={0.05}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 창틀 */}
      <WindowFrame />

      {/* 걸레받이 */}
      <Baseboard width={width} position={[0, 0.04, 0]} />
    </group>
  );
}

function WindowFrame() {
  return (
    <group position={[0, WIN_Y, WALL_T / 2 + 0.005]}>
      {/* 외곽 프레임 */}
      {/* 상 */}
      <mesh position={[0, WIN_H / 2, 0]}>
        <boxGeometry args={[WIN_W + FRAME_T * 2, FRAME_T, FRAME_T]} />
        <meshStandardMaterial color={FRAME_COLOR} roughness={0.5} />
      </mesh>
      {/* 하 */}
      <mesh position={[0, -WIN_H / 2, 0]}>
        <boxGeometry args={[WIN_W + FRAME_T * 2, FRAME_T * 1.5, FRAME_T * 1.5]} />
        <meshStandardMaterial color={FRAME_COLOR} roughness={0.5} />
      </mesh>
      {/* 좌 */}
      <mesh position={[-WIN_W / 2, 0, 0]}>
        <boxGeometry args={[FRAME_T, WIN_H, FRAME_T]} />
        <meshStandardMaterial color={FRAME_COLOR} roughness={0.5} />
      </mesh>
      {/* 우 */}
      <mesh position={[WIN_W / 2, 0, 0]}>
        <boxGeometry args={[FRAME_T, WIN_H, FRAME_T]} />
        <meshStandardMaterial color={FRAME_COLOR} roughness={0.5} />
      </mesh>
      {/* 십자 가로 */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[WIN_W, FRAME_T * 0.6, FRAME_T * 0.6]} />
        <meshStandardMaterial color={FRAME_COLOR} roughness={0.5} />
      </mesh>
      {/* 십자 세로 */}
      <mesh>
        <boxGeometry args={[FRAME_T * 0.6, WIN_H, FRAME_T * 0.6]} />
        <meshStandardMaterial color={FRAME_COLOR} roughness={0.5} />
      </mesh>
    </group>
  );
}

/** 창문 밖 풍경 */
function OutsideScenery({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* 하늘 */}
      <mesh position={[0, WIN_Y, -1.5]}>
        <planeGeometry args={[3, 2.5]} />
        <meshBasicMaterial color="#87CEEB" />
      </mesh>
      {/* 구름 */}
      <mesh position={[-0.4, WIN_Y + 0.5, -1.3]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, WIN_Y + 0.55, -1.3]}>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.35, WIN_Y + 0.45, -1.3]}>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* 나무 */}
      <mesh position={[0.6, WIN_Y - 0.3, -1.2]}>
        <cylinderGeometry args={[0.04, 0.06, 0.5, 6]} />
        <meshBasicMaterial color="#8B6914" />
      </mesh>
      <mesh position={[0.6, WIN_Y + 0.05, -1.2]}>
        <coneGeometry args={[0.25, 0.5, 8]} />
        <meshBasicMaterial color="#4CAF50" />
      </mesh>
      {/* 풀밭 */}
      <mesh position={[0, WIN_Y - 0.6, -1.4]}>
        <planeGeometry args={[3, 0.8]} />
        <meshBasicMaterial color="#7CB342" />
      </mesh>
    </group>
  );
}

export default function Room() {
  const halfW = ROOM_W / 2;
  const halfD = ROOM_D / 2;
  const halfH = WALL_H / 2;

  return (
    <group>
      <Floor />
      <Ceiling />

      {/* 뒷벽 - 창문 */}
      <WallWithWindow width={ROOM_W} position={[0, 0, -halfD]} />
      {/* 앞벽 제거 — 카메라가 이쪽에서 방 내부를 바라봄 */}
      {/* 왼쪽 벽 - 창문 */}
      <WallWithWindow width={ROOM_D} position={[-halfW, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      {/* 오른쪽 벽 - 솔리드 */}
      <SolidWall width={ROOM_D} position={[halfW, halfH, 0]} rotation={[0, Math.PI / 2, 0]} />

      {/* 창문 밖 풍경 */}
      <OutsideScenery position={[0, 0, -halfD - 0.15]} />
      <OutsideScenery position={[-halfW - 0.15, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
    </group>
  );
}
