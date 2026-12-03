"use client";

import { useMemo, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { ipfsToHttp, nextGatewayUrl } from "@/lib/ipfs";
import * as THREE from "three";

type IpfsModelProps = {
  /** ipfs:// CID, raw CID, or https URL */
  uri: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
};

/**
 * Loads a GLB/GLTF from IPFS (via gateway) or HTTPS.
 * Falls back across gateways on error.
 */
export function IpfsModel({
  uri,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: IpfsModelProps) {
  const initial = useMemo(() => ipfsToHttp(uri), [uri]);
  const [url, setUrl] = useState(initial);

  // useGLTF will throw on hard fail — parent should wrap Suspense + error boundary in production
  const { scene } = useGLTF(url);

  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return c;
  }, [scene]);

  if (!uri) return null;

  return (
    <primitive
      object={cloned}
      scale={scale}
      position={position}
      rotation={rotation}
      onError={() => {
        const next = nextGatewayUrl(url);
        if (next) setUrl(next);
      }}
    />
  );
}

/** Preload helper — call with resolved http URL */
export function preloadIpfsModel(uri: string) {
  if (!uri) return;
  useGLTF.preload(ipfsToHttp(uri));
}
