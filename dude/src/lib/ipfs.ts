/**
 * IPFS helpers for Apex Circuit assets (cars, tracks, NFT metadata).
 * Prefer CID-only storage; resolve via public gateways at runtime.
 */

const GATEWAYS = [
  "https://ipfs.io/ipfs",
  "https://cloudflare-ipfs.com/ipfs",
  "https://gateway.pinata.cloud/ipfs",
  "https://w3s.link/ipfs",
] as const;

/** Normalize ipfs://CID/path or raw CID → https gateway URL */
export function ipfsToHttp(
  uri: string,
  gatewayIndex = 0
): string {
  if (!uri) return "";
  if (uri.startsWith("http://") || uri.startsWith("https://")) return uri;

  let path = uri;
  if (path.startsWith("ipfs://")) path = path.slice(7);
  if (path.startsWith("ipfs/")) path = path.slice(5);
  path = path.replace(/^\/+/, "");

  const base = GATEWAYS[gatewayIndex % GATEWAYS.length];
  return `${base}/${path}`;
}

/** Try next gateway if one fails (use in loaders / onError) */
export function nextGatewayUrl(currentHttpUrl: string): string | null {
  const match = currentHttpUrl.match(/\/ipfs\/(.+)$/);
  if (!match) return null;
  const path = match[1];
  const idx = GATEWAYS.findIndex((g) => currentHttpUrl.startsWith(g));
  const next = idx < 0 ? 1 : idx + 1;
  if (next >= GATEWAYS.length) return null;
  return `${GATEWAYS[next]}/${path}`;
}

export type CarAssetMeta = {
  id: string;
  name: string;
  /** IPFS CID or ipfs:// URI to .glb */
  modelUri: string;
  /** Optional preview image on IPFS */
  imageUri?: string;
  scale?: number;
  /** Maps to on-chain colorId if needed */
  colorId?: number;
};

export type TrackAssetMeta = {
  id: string;
  name: string;
  modelUri: string;
  imageUri?: string;
  scale?: number;
  /** Player spawn [x,y,z] in model space */
  startPosition?: [number, number, number];
  startRotationY?: number;
};

/** Build ERC-721 style metadata JSON (pin this to IPFS for tokenURI) */
export function buildCarTokenMetadata(opts: {
  name: string;
  description?: string;
  modelUri: string;
  imageUri?: string;
  topSpeed: number;
  handling: number;
  colorId: number;
}) {
  return {
    name: opts.name,
    description: opts.description ?? "Apex Circuit car on Avalanche",
    image: opts.imageUri ? ipfsToHttp(opts.imageUri) : undefined,
    animation_url: ipfsToHttp(opts.modelUri),
    external_url: "https://apex-circuit.example",
    attributes: [
      { trait_type: "Top Speed", value: opts.topSpeed },
      { trait_type: "Handling", value: opts.handling },
      { trait_type: "Color Id", value: opts.colorId },
    ],
  };
}
