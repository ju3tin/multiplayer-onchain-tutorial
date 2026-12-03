"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Physics, RigidBody, RapierRigidBody } from "@react-three/rapier";
import { PerspectiveCamera, KeyboardControls, useKeyboardControls } from "@react-three/drei";
import { useRef, useState, useCallback, useMemo, Suspense } from "react";
import * as THREE from "three";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RedShell, type ShellTarget } from "@/components/race/RedShell";

const controls = [
  { name: "forward", keys: ["ArrowUp", "KeyW"] },
  { name: "back", keys: ["ArrowDown", "KeyS"] },
  { name: "left", keys: ["ArrowLeft", "KeyA"] },
  { name: "right", keys: ["ArrowRight", "KeyD"] },
  { name: "brake", keys: ["Space"] },
  { name: "fire", keys: ["KeyE", "ShiftLeft", "ShiftRight"] },
];

type ShellInstance = {
  id: string;
  position: [number, number, number];
  direction: [number, number, number];
};

function RivalCar({
  bodyRef,
  stunned,
}: {
  bodyRef: React.RefObject<RapierRigidBody | null>;
  stunned: boolean;
}) {
  const t = useRef(0);

  useFrame((_, dt) => {
    if (!bodyRef.current) return;
    t.current += dt;
    // Simple AI: drive in a slow figure along -Z
    if (stunned) {
      const lin = bodyRef.current.linvel();
      bodyRef.current.setLinvel({ x: lin.x * 0.85, y: lin.y, z: lin.z * 0.85 }, true);
      return;
    }
    const speed = 6;
    const x = Math.sin(t.current * 0.4) * 8;
    const z = -t.current * 3;
    const pos = bodyRef.current.translation();
    const target = new THREE.Vector3(x, 1, Math.max(z, -35));
    const dir = target.sub(new THREE.Vector3(pos.x, pos.y, pos.z));
    if (dir.length() > 0.5) {
      dir.normalize();
      bodyRef.current.applyImpulse(
        { x: dir.x * speed * dt * 8, y: 0, z: dir.z * speed * dt * 8 },
        true
      );
    }
    const rot = bodyRef.current.rotation();
    bodyRef.current.setRotation({ x: 0, y: rot.y, z: 0, w: rot.w }, true);
  });

  return (
    <RigidBody
      ref={bodyRef}
      colliders="cuboid"
      mass={1.2}
      position={[4, 1, 0]}
      restitution={0.1}
      friction={1.2}
      linearDamping={0.5}
      angularDamping={0.9}
    >
      <mesh castShadow position={[0, 0.25, 0]}>
        <boxGeometry args={[1.4, 0.4, 2.8]} />
        <meshStandardMaterial
          color={stunned ? "#74b9ff" : "#0984e3"}
          metalness={0.4}
          roughness={0.4}
        />
      </mesh>
      <mesh castShadow position={[0, 0.55, -0.2]}>
        <boxGeometry args={[1.1, 0.35, 1.4]} />
        <meshStandardMaterial color="#2d3436" />
      </mesh>
    </RigidBody>
  );
}

function PlayerCar({
  bodyRef,
  onFire,
  canFire,
}: {
  bodyRef: React.RefObject<RapierRigidBody | null>;
  onFire: () => void;
  canFire: boolean;
}) {
  const [, getKeys] = useKeyboardControls();
  const fireLock = useRef(false);

  useFrame(() => {
    if (!bodyRef.current) return;
    const { forward, back, left, right, brake, fire } = getKeys();
    const impulse = new THREE.Vector3();
    const torque = new THREE.Vector3();
    const force = 8;
    const turn = 2.5;
    if (forward) impulse.z -= force;
    if (back) impulse.z += force * 0.6;
    if (left) torque.y += turn;
    if (right) torque.y -= turn;
    const q = bodyRef.current.rotation();
    const quat = new THREE.Quaternion(q.x, q.y, q.z, q.w);
    impulse.applyQuaternion(quat);
    bodyRef.current.applyImpulse({ x: impulse.x, y: 0, z: impulse.z }, true);
    bodyRef.current.applyTorqueImpulse({ x: 0, y: torque.y, z: 0 }, true);
    if (brake) {
      const lin = bodyRef.current.linvel();
      bodyRef.current.setLinvel({ x: lin.x * 0.92, y: lin.y, z: lin.z * 0.92 }, true);
    }
    const rot = bodyRef.current.rotation();
    bodyRef.current.setRotation({ x: 0, y: rot.y, z: 0, w: rot.w }, true);

    if (fire && canFire && !fireLock.current) {
      fireLock.current = true;
      onFire();
    }
    if (!fire) fireLock.current = false;
  });

  return (
    <RigidBody
      ref={bodyRef}
      colliders="cuboid"
      mass={1.2}
      position={[0, 1, 10]}
      restitution={0.1}
      friction={1.2}
      linearDamping={0.4}
      angularDamping={0.8}
    >
      <mesh castShadow position={[0, 0.25, 0]}>
        <boxGeometry args={[1.4, 0.4, 2.8]} />
        <meshStandardMaterial color="#e17055" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[0, 0.55, -0.2]}>
        <boxGeometry args={[1.1, 0.35, 1.4]} />
        <meshStandardMaterial color="#2d3436" />
      </mesh>
    </RigidBody>
  );
}

function Track() {
  return (
    <>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[120, 120]} />
          <meshStandardMaterial color="#2d3436" />
        </mesh>
      </RigidBody>
      {(
        [
          [0, 1, -40],
          [0, 1, 40],
          [-40, 1, 0],
          [40, 1, 0],
        ] as const
      ).map((pos, i) => (
        <RigidBody key={i} type="fixed" colliders="cuboid" position={pos as [number, number, number]}>
          <mesh>
            <boxGeometry args={i < 2 ? [80, 2, 1] : [1, 2, 80]} />
            <meshStandardMaterial color="#636e72" />
          </mesh>
        </RigidBody>
      ))}
    </>
  );
}

function RaceScene({
  shells,
  setShells,
  rivalStunned,
  setRivalStunned,
  hasShell,
  setHasShell,
}: {
  shells: ShellInstance[];
  setShells: React.Dispatch<React.SetStateAction<ShellInstance[]>>;
  rivalStunned: boolean;
  setRivalStunned: (v: boolean) => void;
  hasShell: boolean;
  setHasShell: (v: boolean) => void;
}) {
  const playerRef = useRef<RapierRigidBody>(null);
  const rivalRef = useRef<RapierRigidBody>(null);

  const rivalTarget: ShellTarget = useMemo(
    () => ({
      getPosition: () => {
        if (!rivalRef.current) return new THREE.Vector3(4, 1, 0);
        const t = rivalRef.current.translation();
        return new THREE.Vector3(t.x, t.y, t.z);
      },
      onHit: () => {
        setRivalStunned(true);
        window.setTimeout(() => setRivalStunned(false), 2000);
      },
    }),
    [setRivalStunned]
  );

  const fireShell = useCallback(() => {
    if (!hasShell || !playerRef.current) return;
    const t = playerRef.current.translation();
    const r = playerRef.current.rotation();
    const quat = new THREE.Quaternion(r.x, r.y, r.z, r.w);
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(quat).normalize();
    // Spawn slightly in front of car
    const spawn: [number, number, number] = [
      t.x + forward.x * 2.2,
      0.6,
      t.z + forward.z * 2.2,
    ];
    const id = `shell-${Date.now()}`;
    setShells((s) => [
      ...s,
      {
        id,
        position: spawn,
        direction: [forward.x, 0, forward.z],
      },
    ]);
    setHasShell(false);
  }, [hasShell, setHasShell, setShells]);

  const expireShell = useCallback(
    (id: string) => {
      setShells((s) => s.filter((x) => x.id !== id));
    },
    [setShells]
  );

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 10, 22]} fov={55} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[20, 30, 10]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <Physics gravity={[0, -9.81, 0]}>
        <Track />
        <PlayerCar bodyRef={playerRef} onFire={fireShell} canFire={hasShell} />
        <RivalCar bodyRef={rivalRef} stunned={rivalStunned} />
        {shells.map((s) => (
          <RedShell
            key={s.id}
            id={s.id}
            position={s.position}
            direction={s.direction}
            target={rivalTarget}
            onExpire={expireShell}
          />
        ))}
      </Physics>
    </>
  );
}

export default function RacePlayPage() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "multiplayer";
  const stage = searchParams.get("stage") || "harbor";

  const [shells, setShells] = useState<ShellInstance[]>([]);
  const [hasShell, setHasShell] = useState(true); // start with one red shell for testing
  const [rivalStunned, setRivalStunned] = useState(false);

  return (
    <div className="w-full h-screen relative bg-black">
      <KeyboardControls map={controls}>
        <Canvas shadows>
          <color attach="background" args={["#0f0f14"]} />
          <Suspense fallback={null}>
            <RaceScene
              shells={shells}
              setShells={setShells}
              rivalStunned={rivalStunned}
              setRivalStunned={setRivalStunned}
              hasShell={hasShell}
              setHasShell={setHasShell}
            />
          </Suspense>
        </Canvas>
      </KeyboardControls>

      {/* HUD */}
      <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none z-10">
        <div className="bg-black/60 backdrop-blur px-4 py-2 rounded-lg border border-zinc-700 text-white text-sm">
          {stage} · {mode}
        </div>
        <div className="bg-black/60 backdrop-blur px-4 py-2 rounded-lg border border-zinc-700 text-white text-sm">
          WASD drive · <span className="text-orange-400">E / Shift</span> fire shell
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10">
        <Link
          href={`/race/results?mode=${mode}&time=60`}
          className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm rounded-lg pointer-events-auto"
        >
          Finish Race
        </Link>

        <div className="flex flex-col items-end gap-2">
          {rivalStunned && (
            <div className="px-3 py-1 rounded-lg bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs">
              Rival hit!
            </div>
          )}
          <div
            className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center text-3xl ${
              hasShell
                ? "bg-red-500/20 border-red-400 shadow-[0_0_20px_rgba(231,76,60,0.4)]"
                : "bg-zinc-900/80 border-zinc-700 opacity-50"
            }`}
          >
            🐢
          </div>
          <button
            type="button"
            onClick={() => setHasShell(true)}
            className="text-xs text-zinc-500 hover:text-zinc-300 pointer-events-auto"
          >
            + give shell (debug)
          </button>
        </div>
      </div>
    </div>
  );
}
