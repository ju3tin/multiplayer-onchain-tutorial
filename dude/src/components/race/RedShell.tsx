"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody, RapierRigidBody, BallCollider } from "@react-three/rapier";
import * as THREE from "three";

export type ShellTarget = {
  /** World position of the car to home toward */
  getPosition: () => THREE.Vector3;
  /** Called once when shell hits */
  onHit?: () => void;
};

type RedShellProps = {
  id: string;
  /** Spawn world position */
  position: [number, number, number];
  /** Initial forward direction (normalized) */
  direction: [number, number, number];
  /** Who to chase */
  target: ShellTarget;
  /** Remove this shell from parent state */
  onExpire: (id: string) => void;
  /** Max lifetime seconds */
  maxLife?: number;
  /** Cruise speed */
  speed?: number;
  /** How hard it turns toward target (higher = tighter home) */
  turnRate?: number;
  /** Hit radius */
  hitRadius?: number;
};

/**
 * Mario Kart–style homing red shell.
 * - Flies forward with a cruise speed
 * - Steers toward target each frame (horizontal plane)
 * - Explodes on proximity or timeout
 */
export function RedShell({
  id,
  position,
  direction,
  target,
  onExpire,
  maxLife = 8,
  speed = 22,
  turnRate = 4.5,
  hitRadius = 1.4,
}: RedShellProps) {
  const body = useRef<RapierRigidBody>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const life = useRef(0);
  const hit = useRef(false);
  const vel = useRef(new THREE.Vector3(...direction).normalize().multiplyScalar(speed));
  const tmp = useMemo(
    () => ({
      pos: new THREE.Vector3(),
      toTarget: new THREE.Vector3(),
      desired: new THREE.Vector3(),
      steer: new THREE.Vector3(),
    }),
    []
  );

  useFrame((_, dt) => {
    if (!body.current || hit.current) return;

    life.current += dt;
    if (life.current >= maxLife) {
      hit.current = true;
      onExpire(id);
      return;
    }

    const t = body.current.translation();
    tmp.pos.set(t.x, t.y, t.z);

    // Home toward target on XZ plane
    const targetPos = target.getPosition();
    tmp.toTarget.set(targetPos.x - tmp.pos.x, 0, targetPos.z - tmp.pos.z);
    const dist = tmp.toTarget.length();

    if (dist < hitRadius) {
      hit.current = true;
      target.onHit?.();
      onExpire(id);
      return;
    }

    if (dist > 0.001) {
      tmp.desired.copy(tmp.toTarget).normalize().multiplyScalar(speed);
      // Steer: blend current velocity toward desired
      tmp.steer.copy(tmp.desired).sub(vel.current);
      const maxSteer = turnRate * speed * dt;
      if (tmp.steer.length() > maxSteer) {
        tmp.steer.normalize().multiplyScalar(maxSteer);
      }
      vel.current.add(tmp.steer);
      // Keep mostly horizontal + constant speed
      vel.current.y = 0;
      if (vel.current.length() > 0.001) {
        vel.current.normalize().multiplyScalar(speed);
      }
    }

    // Slight bob so it reads as a shell
    const bob = Math.sin(life.current * 12) * 0.05;
    body.current.setLinvel({ x: vel.current.x, y: bob * 10, z: vel.current.z }, true);
    body.current.setTranslation({ x: tmp.pos.x, y: 0.6 + bob, z: tmp.pos.z }, true);

    // Face flight direction
    if (mesh.current && vel.current.lengthSq() > 0.01) {
      const yaw = Math.atan2(vel.current.x, vel.current.z);
      mesh.current.rotation.y = yaw;
      mesh.current.rotation.x = 0.3;
    }
  });

  return (
    <RigidBody
      ref={body}
      position={position}
      colliders={false}
      gravityScale={0}
      lockRotations
      sensor
    >
      <BallCollider args={[0.35]} sensor />
      <mesh ref={mesh} castShadow>
        <sphereGeometry args={[0.35, 16, 12]} />
        <meshStandardMaterial color="#e74c3c" emissive="#c0392b" emissiveIntensity={0.4} metalness={0.3} roughness={0.4} />
      </mesh>
      {/* spike cue */}
      <mesh position={[0, 0.15, 0.2]}>
        <coneGeometry args={[0.12, 0.25, 6]} />
        <meshStandardMaterial color="#2d3436" />
      </mesh>
    </RigidBody>
  );
}
