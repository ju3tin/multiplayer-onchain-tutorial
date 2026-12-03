# Apex Circuit — How to Deploy (Avalanche Fuji)

Deploy all smart contracts from the **terminal** with Foundry, then wire addresses into the Next.js app.

**Network:** Avalanche Fuji (C-Chain)  
**Chain ID:** `43113`  
**RPC:** `https://api.avax-test.network/ext/bc/C/rpc`  
**Explorer:** https://testnet.snowtrace.io/  
**Faucet:** https://faucet.avax.network/

---

## What you deploy

| # | Contract | File | Purpose |
|---|----------|------|---------|
| 1 | MicroCarNFT | `contracts/MicroCarNFT.sol` | ERC-721 cars |
| 2 | RaceRegistry | `contracts/RaceRegistry.sol` | Casual race results + prizes |
| 3 | TrackRegistry | `contracts/TrackRegistry.sol` | User tracks + mint fee |
| 4 | TournamentRegistry | `contracts/TournamentRegistry.sol` | Paid cups + leaderboard |
| 5 | BadgeRegistry | `contracts/BadgeRegistry.sol` | Achievements |

---

## Prerequisites

```bash
# Foundry (forge, cast)
curl -L https://foundry.paradigm.xyz | bash
foundryup

forge --version
cast --version
```

- A wallet private key  
- Fuji AVAX for gas (faucet link above)

---

## 1. Enter the project

```bash
cd apex-circuit
```

Contracts live in `contracts/`.

---

## 2. Install OpenZeppelin

Required by MicroCarNFT, TrackRegistry, TournamentRegistry, BadgeRegistry:

```bash
forge install OpenZeppelin/openzeppelin-contracts --no-commit
```

`foundry.toml` should look like:

```toml
[profile.default]
src = "contracts"
out = "out"
libs = ["lib"]
solc_version = "0.8.20"
```

---

## 3. Set wallet + RPC

```bash
export RPC=https://api.avax-test.network/ext/bc/C/rpc
export PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE
export MY_ADDRESS=$(cast wallet address --private-key $PRIVATE_KEY)

echo "Deployer: $MY_ADDRESS"
cast balance $MY_ADDRESS --rpc-url $RPC
```

If balance is `0`, fund on the [Fuji faucet](https://faucet.avax.network/).

---

## 4. Build

```bash
forge build
```

Fix any import or compile errors before deploying.

Optional — write ABIs into the app:

```bash
mkdir -p src/abi
for c in MicroCarNFT RaceRegistry TrackRegistry TournamentRegistry BadgeRegistry; do
  forge inspect $c abi > src/abi/$c.json
  echo "wrote src/abi/$c.json"
done
```

---

## 5. Deploy each contract

Run one at a time. After each success, copy the **`Deployed to: 0x...`** address.

### 5.1 MicroCarNFT

```bash
forge create contracts/MicroCarNFT.sol:MicroCarNFT \
  --rpc-url $RPC \
  --private-key $PRIVATE_KEY \
  --broadcast
```

```bash
export NFT=0xPASTE_ADDRESS
```

### 5.2 RaceRegistry

```bash
forge create contracts/RaceRegistry.sol:RaceRegistry \
  --rpc-url $RPC \
  --private-key $PRIVATE_KEY \
  --broadcast
```

```bash
export RACE=0xPASTE_ADDRESS
```

### 5.3 TrackRegistry

```bash
forge create contracts/TrackRegistry.sol:TrackRegistry \
  --rpc-url $RPC \
  --private-key $PRIVATE_KEY \
  --broadcast
```

```bash
export TRACK=0xPASTE_ADDRESS
```

### 5.4 TournamentRegistry

```bash
forge create contracts/TournamentRegistry.sol:TournamentRegistry \
  --rpc-url $RPC \
  --private-key $PRIVATE_KEY \
  --broadcast
```

```bash
export TOURNAMENT=0xPASTE_ADDRESS
```

### 5.5 BadgeRegistry

```bash
forge create contracts/BadgeRegistry.sol:BadgeRegistry \
  --rpc-url $RPC \
  --private-key $PRIVATE_KEY \
  --broadcast
```

```bash
export BADGE=0xPASTE_ADDRESS
```

### Confirm exports

```bash
echo "NFT=$NFT"
echo "RACE=$RACE"
echo "TRACK=$TRACK"
echo "TOURNAMENT=$TOURNAMENT"
echo "BADGE=$BADGE"
```

Open each address on SnowTrace testnet:

```text
https://testnet.snowtrace.io/address/<ADDRESS>
```

---

## 6. Smoke-test deploy

```bash
# NFT
cast call $NFT "totalSupply()(uint256)" --rpc-url $RPC

# Race
cast call $RACE "totalRaces()(uint256)" --rpc-url $RPC

# Track
cast call $TRACK "mintFee()(uint256)" --rpc-url $RPC
cast call $TRACK "totalTracks()(uint256)" --rpc-url $RPC

# Tournament
cast call $TOURNAMENT "totalTournaments()(uint256)" --rpc-url $RPC

# Badge
cast call $BADGE "badgeCount(address)(uint256)" $MY_ADDRESS --rpc-url $RPC
```

Empty/new deploys should return `0` (or the default mint fee for TrackRegistry).

---

## 7. Wire the Next.js app

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_MICRO_CAR_NFT_ADDRESS=0x...
NEXT_PUBLIC_RACE_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_TRACK_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_TOURNAMENT_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_BADGE_REGISTRY_ADDRESS=0x...
```

```bash
npm install
npm run dev
```

Open http://localhost:3000 — connect a Fuji wallet and use Mint / Race / Tournaments.

---

## 8. One-shot deploy script (optional)

Save as `deploy_all.sh`, then `chmod +x deploy_all.sh && ./deploy_all.sh`:

```bash
#!/usr/bin/env bash
set -euo pipefail

RPC="${RPC:-https://api.avax-test.network/ext/bc/C/rpc}"
: "${PRIVATE_KEY:?Set PRIVATE_KEY}"

deploy () {
  local contract="$1"
  echo ">>> Deploying $contract"
  forge create "contracts/${contract}.sol:${contract}" \
    --rpc-url "$RPC" \
    --private-key "$PRIVATE_KEY" \
    --broadcast
}

deploy MicroCarNFT
deploy RaceRegistry
deploy TrackRegistry
deploy TournamentRegistry
deploy BadgeRegistry

echo "Done. Copy each Deployed to: address into exports / .env.local"
```

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `Error: insufficient funds` | Fuji faucet → wait for balance |
| `Could not find artifact` | Run `forge build`; check `src = "contracts"` in foundry.toml |
| Import `@openzeppelin/...` fails | `forge install OpenZeppelin/openzeppelin-contracts --no-commit` |
| Wrong chain | Confirm RPC is Fuji, not mainnet |
| `odd number of digits` on cast | `export NFT=0x...` was not set or missing `0x` |
| App can’t read contract | Addresses in `.env.local` must match deploy; restart `npm run dev` |

---

## After deploy — next steps

| Doc | Use |
|-----|-----|
| [TERMINAL_FULL_FLOW.md](./TERMINAL_FULL_FLOW.md) | Mint, race, track, tournament, badges |
| [TWO_PLAYER_DEMO.md](./TWO_PLAYER_DEMO.md) | Alice vs Bob winner demo |
| [CHEATSHEET.md](./CHEATSHEET.md) | All `cast` commands |
| [SMART_CONTRACTS_LINE_BY_LINE.md](./SMART_CONTRACTS_LINE_BY_LINE.md) | Solidity explained |

---

*Apex Circuit · Deploy on Avalanche Fuji*
