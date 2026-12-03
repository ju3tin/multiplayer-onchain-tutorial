# IPFS assets — cars & tracks

Apex Circuit loads vehicle and track **GLB** files from IPFS, and can pin NFT metadata the same way.

## 1. Pin your files

Any one of:

```bash
# NFT.storage / web3.storage / Pinata CLI examples
# Pinata
pinata upload roadster.glb

# ipfs CLI (local daemon)
ipfs add roadster.glb
# → Qm... or bafy...
```

Copy the **CID** (and path if in a folder).

## 2. Register in the app

Edit `src/config/assets.ts`:

```ts
{
  id: "roadster",
  name: "Apex Roadster",
  modelUri: "ipfs://bafybeiYOUR_CID/roadster.glb",
  scale: 1,
  colorId: 0,
}
```

Same for tracks:

```ts
{
  id: "harbor",
  name: "Harbor Loop",
  modelUri: "ipfs://bafybeiYOUR_CID/harbor.glb",
  startPosition: [0, 1, 10],
}
```

Empty `modelUri` → procedural mesh fallback (current boxes).

## 3. NFT metadata (optional)

```ts
import { buildCarTokenMetadata, ipfsToHttp } from "@/lib/ipfs";

const meta = buildCarTokenMetadata({
  name: "Apex Roadster #1",
  modelUri: "ipfs://bafy.../roadster.glb",
  imageUri: "ipfs://bafy.../preview.png",
  topSpeed: 8,
  handling: 7,
  colorId: 0,
});

// JSON.stringify(meta) → pin to IPFS → use CID as tokenURI
```

`MicroCarNFT` can store `tokenURI` pointing at `ipfs://bafy.../metadata.json`.

## 4. Gateways

Runtime resolution (`src/lib/ipfs.ts`):

1. ipfs.io  
2. cloudflare-ipfs.com  
3. gateway.pinata.cloud  
4. w3s.link  

If one fails, `nextGatewayUrl` tries the next.

## 5. Local dev without IPFS

Put files in `public/models/cars/foo.glb` and set:

```ts
modelUri: "/models/cars/foo.glb"  // https path also works
```

`ipfsToHttp` leaves `http(s)` and root-relative paths alone when you pass a full URL; for root-relative, set `modelUri` to the full origin path or load via `/models/...` in the component.
EOF
