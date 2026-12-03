# Apex Circuit — Avalanche Fuji Racing

3D on-chain racing on Avalanche Fuji with Mario Kart–style items.

## Flow

```
/login → /mint → /stages → /vs → /race/play → /race/results
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing |
| `/login` | Wallet login (Fuji) |
| `/mint` | Mint MicroCarNFT |
| `/stages` | Select track |
| `/vs` | Head-to-head VS |
| `/garage` | Cars + race entry |
| `/shop` | Parts shop UI |
| `/tracks` | Tracks |
| `/customize/[id]` | Customize car |
| `/race/time-trial` | Solo setup |
| `/race/multiplayer` | Multiplayer menu |
| `/race/lobby` | Lobby |
| `/race/play` | 3D race + physics + **red shell** |
| `/race/results` | Results + on-chain submit |

## Race controls

| Key | Action |
|-----|--------|
| WASD / Arrows | Drive |
| Space | Brake |
| **E / Shift** | Fire red shell (homing) |

## Setup

```bash
npm install
cp .env.local.example .env.local
# Deploy contracts, set addresses in .env.local
npm run dev
```

## Contracts (Fuji)

- `MicroCarNFT` — ERC-721 cars
- `RaceRegistry` — race results + prizes

```bash
export PRIVATE_KEY=0x...
export RPC=https://api.avax-test.network/ext/bc/C/rpc

forge create contracts/MicroCarNFT.sol:MicroCarNFT \
  --rpc-url $RPC --private-key $PRIVATE_KEY --broadcast

forge create contracts/RaceRegistry.sol:RaceRegistry \
  --rpc-url $RPC --private-key $PRIVATE_KEY --broadcast
```

## Stack

- Next.js 15 + TypeScript + Tailwind
- Three.js + React Three Fiber + Rapier physics
- Wagmi / Viem (Avalanche Fuji)
- Homing red shell: `src/components/race/RedShell.tsx`
