import { useRef, useEffect, useMemo, useState, useCallback } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Group, Mesh, SkinnedMesh as TSkinnedMesh } from 'three';
import { ROOM_W, ROOM_D } from '../scene/Room';

const MODEL_PATH = '/models/cat/cat_clean.gltf';
const TARGET_SIZE = 0.5;

const ANIM_CLIPS = {
  idle:  { start: 0,    end: 4.0 },
  walk:  { start: 4.0,  end: 8.5 },
  run:   { start: 8.5,  end: 13.2 },
} as const;

const WALK_MAX_SPEED = 0.5;
const ACCEL = 3;
const DECEL_DIST = 0.5;
const TURN_SPEED = 3.5;
const IDLE_MIN = 2;
const IDLE_MAX = 5;
const WALL_MARGIN = 0.5;
const ARRIVE_DIST = 0.15;
const CAT_Z_MAX = 0.8;

type CatState = 'idle' | 'walking';

function randomTarget(): THREE.Vector3 {
  const x = (Math.random() - 0.5) * (ROOM_W - WALL_MARGIN * 2);
  const zMin = -ROOM_D / 2 + WALL_MARGIN;
  const zMax = CAT_Z_MAX;
  const z = zMin + Math.random() * (zMax - zMin);
  return new THREE.Vector3(x, 0, z);
}

function angleDiff(from: number, to: number): number {
  let d = to - from;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/** SkinnedMesh를 올바르게 클론 (skeleton 재바인딩 포함) */
function cloneGltfScene(source: THREE.Group): THREE.Group {
  const clone = source.clone(true);

  // 클론된 씬 내에서 bone 이름 → bone 객체 맵 구축
  const boneMap = new Map<string, THREE.Bone>();
  clone.traverse((node) => {
    if ((node as THREE.Bone).isBone) {
      boneMap.set(node.name, node as THREE.Bone);
    }
  });

  // SkinnedMesh의 skeleton.bones를 클론된 bone으로 교체
  clone.traverse((node) => {
    if ((node as TSkinnedMesh).isSkinnedMesh) {
      const skinned = node as TSkinnedMesh;
      const newBones = skinned.skeleton.bones.map(
        (bone) => boneMap.get(bone.name) || bone,
      );
      skinned.skeleton = new THREE.Skeleton(newBones, skinned.skeleton.boneInverses);
      skinned.bind(skinned.skeleton, skinned.bindMatrix);
    }
  });

  return clone;
}

function createSubClip(clip: THREE.AnimationClip, name: string, startSec: number, endSec: number): THREE.AnimationClip {
  const tracks: THREE.KeyframeTrack[] = [];
  for (const track of clip.tracks) {
    const times: number[] = [];
    const values: number[] = [];
    const valueSize = track.getValueSize();
    for (let i = 0; i < track.times.length; i++) {
      const t = track.times[i];
      if (t >= startSec && t <= endSec) {
        times.push(t - startSec);
        for (let j = 0; j < valueSize; j++) {
          values.push(track.values[i * valueSize + j]);
        }
      }
    }
    if (times.length > 0) {
      const newTrack = new (track.constructor as new (name: string, times: number[], values: number[]) => THREE.KeyframeTrack)(
        track.name, times, values,
      );
      tracks.push(newTrack);
    }
  }
  return new THREE.AnimationClip(name, endSec - startSec, tracks);
}

export default function CatModel() {
  const groupRef = useRef<Group>(null);
  const modelRef = useRef<Group>(null);
  const { scene, animations } = useGLTF(MODEL_PATH);

  // SkinnedMesh를 올바르게 클론 (skeleton 재바인딩)
  const clonedScene = useMemo(() => {
    const clone = cloneGltfScene(scene);
    clone.traverse((child) => {
      if ((child as Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);

  const subClips = useMemo(() => {
    if (!animations.length) return [];
    const source = animations[0];
    return Object.entries(ANIM_CLIPS).map(([name, { start, end }]) =>
      createSubClip(source, name, start, end),
    );
  }, [animations]);

  const { actions } = useAnimations(subClips, modelRef);
  const [modelScale, setModelScale] = useState(0.15);
  const [ready, setReady] = useState(false);

  const stateRef = useRef<CatState>('idle');
  const targetPos = useRef(new THREE.Vector3());
  const idleTimer = useRef(0);
  const currentAngle = useRef(0);
  const currentSpeed = useRef(0);
  const prevAnim = useRef<string>('');

  useEffect(() => {
    clonedScene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = TARGET_SIZE / maxDim;

    const center = new THREE.Vector3();
    box.getCenter(center);
    clonedScene.position.set(-center.x, -box.min.y, -center.z);

    setModelScale(scale);
    idleTimer.current = 1 + Math.random() * 2;
    setReady(true);
  }, [clonedScene]);

  const playAnim = useCallback((name: string) => {
    if (prevAnim.current === name) return;
    const next = actions[name];
    const prev = actions[prevAnim.current];
    if (next) {
      next.reset().fadeIn(0.3).play();
      if (prev) prev.fadeOut(0.3);
    }
    prevAnim.current = name;
  }, [actions]);

  useEffect(() => {
    if (ready && actions['idle']) {
      actions['idle']?.reset().play();
      prevAnim.current = 'idle';
    }
  }, [ready, actions]);

  useFrame((_, delta) => {
    if (!groupRef.current || !ready) return;
    const dt = Math.min(delta, 0.05);
    const group = groupRef.current;
    const state = stateRef.current;

    if (state === 'idle') {
      playAnim('idle');
      currentSpeed.current *= 0.9;
      idleTimer.current -= dt;
      if (idleTimer.current <= 0) {
        targetPos.current = randomTarget();
        stateRef.current = 'walking';
      }
    } else if (state === 'walking') {
      playAnim('walk');
      const dx = targetPos.current.x - group.position.x;
      const dz = targetPos.current.z - group.position.z;
      const dist = Math.sqrt(dx * dx + dz * dz);

      const targetAngle = Math.atan2(dx, dz);
      const diff = angleDiff(currentAngle.current, targetAngle);
      currentAngle.current += Math.sign(diff) * Math.min(TURN_SPEED * dt, Math.abs(diff));
      group.rotation.y = currentAngle.current;

      const stopRamp = dist < DECEL_DIST ? dist / DECEL_DIST : 1;
      const turnPenalty = 1 - Math.abs(diff) / Math.PI * 0.4;
      const targetSpeed = WALK_MAX_SPEED * stopRamp * turnPenalty;
      currentSpeed.current += (targetSpeed - currentSpeed.current) * Math.min(ACCEL * dt, 1);

      const dir = new THREE.Vector3(Math.sin(currentAngle.current), 0, Math.cos(currentAngle.current));
      group.position.addScaledVector(dir, currentSpeed.current * dt);

      if (dist < ARRIVE_DIST) {
        stateRef.current = 'idle';
        idleTimer.current = IDLE_MIN + Math.random() * (IDLE_MAX - IDLE_MIN);
        currentSpeed.current = 0;
      }

      const halfW = ROOM_W / 2 - WALL_MARGIN * 0.5;
      const zMinBound = -ROOM_D / 2 + WALL_MARGIN * 0.5;
      if (Math.abs(group.position.x) > halfW || group.position.z < zMinBound || group.position.z > CAT_Z_MAX) {
        group.position.x = THREE.MathUtils.clamp(group.position.x, -halfW, halfW);
        group.position.z = THREE.MathUtils.clamp(group.position.z, zMinBound, CAT_Z_MAX);
        stateRef.current = 'idle';
        idleTimer.current = 0.5 + Math.random();
        currentSpeed.current = 0;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={modelRef} scale={modelScale}>
        <primitive object={clonedScene} />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
