import type { CarAssetMeta, TrackAssetMeta } from "@/lib/ipfs";

/**
 * Catalog of cars & tracks.
 * Replace modelUri values with your real IPFS CIDs after pinning.
 *
 * Example after pinning:
 *   modelUri: "ipfs://bafybeiabc.../roadster.glb"
 *   or just:  "bafybeiabc.../roadster.glb"
 *
 * Until you pin, race scene falls back to procedural meshes.
 */

export const CARS: CarAssetMeta[] = [
  {
    id: "roadster",
    name: "Apex Roadster",
    modelUri: "", // e.g. "ipfs://bafy.../roadster.glb"
    scale: 1,
    colorId: 0,
  },
  {
    id: "buggy",
    name: "Fuji Buggy",
    modelUri: "",
    scale: 1,
    colorId: 1,
  },
];

export const TRACKS: TrackAssetMeta[] = [
  {
    id: "harbor",
    name: "Harbor Loop",
    modelUri: "", // e.g. "ipfs://bafy.../harbor.glb"
    scale: 1,
    startPosition: [0, 1, 10],
    startRotationY: 0,
  },
  {
    id: "mountain",
    name: "Mountain Pass",
    modelUri: "",
    scale: 1,
    startPosition: [0, 1, 10],
    startRotationY: 0,
  },
  {
    id: "neon",
    name: "Neon District",
    modelUri: "",
    scale: 1,
    startPosition: [0, 1, 10],
    startRotationY: 0,
  },
  {
    id: "desert",
    name: "Desert Oval",
    modelUri: "",
    scale: 1,
    startPosition: [0, 1, 10],
    startRotationY: 0,
  },
];

export function getCarAsset(id: string): CarAssetMeta | undefined {
  return CARS.find((c) => c.id === id);
}

export function getTrackAsset(id: string): TrackAssetMeta | undefined {
  return TRACKS.find((t) => t.id === id);
}
