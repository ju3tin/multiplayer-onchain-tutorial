# Apex Circuit — Full Terminal Flow (Avalanche Fuji)

Run everything from one terminal session: build, deploy, mint, race, track, tournament, badges.

**Chain:** Fuji (C-Chain) · **Chain ID:** `43113`  
**RPC:** `https://api.avax-test.network/ext/bc/C/rpc`  
**Faucet:** https://faucet.avax.network/

---

## Order overview

```text
1. Session setup (RPC, key, address)
2. Build + generate ABIs
3. Deploy all five contracts
4. Mint a car
5. End a casual race (submitRace)
6. Publish a track
7. Tournament: create → enter → race → settle
8. Badges
9. (Optional) Next.js app
```

---

## 0. Session setup

```bash
export RPC=https://api.avax-test.network/ext/bc/C/rpc
export PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE
export MY_ADDRESS=$(cast wallet address --private-key $PRIVATE_KEY)
export RIVAL=0x0000000000000000000000000000000000000001

echo "Address: $MY_ADDRESS"
cast balance $MY_ADDRESS --rpc-url $RPC
```

Fund the address on the Fuji faucet if the balance is zero.

---

## 1. Project + OpenZeppelin (once)

```bash
cd apex-circuit

# Install OpenZeppelin (MicroCarNFT, Track, Tournament, Badge)
forge install OpenZeppelin/openzeppelin-contracts --no-commit
```

Ensure `foundry.toml` includes:

```toml
[profile.default]
src = "contracts"
out = "out"
libs = ["lib"]
```

---

## 2. Build + generate ABIs

```bash
forge build

mkdir -p src/abi
for c in MicroCarNFT RaceRegistry TrackRegistry TournamentRegistry BadgeRegistry; do
  forge inspect $c abi > src/abi/$c.json
  echo "ABI → src/abi/$c.json"
done
```

| Contract | ABI path |
|----------|----------|
| MicroCarNFT | `src/abi/MicroCarNFT.json` |
| RaceRegistry | `src/abi/RaceRegistry.json` |
| TrackRegistry | `src/abi/TrackRegistry.json` |
| TournamentRegistry | `src/abi/TournamentRegistry.json` |
| BadgeRegistry | `src/abi/BadgeRegistry.json` |

---

## 3. Deploy all five contracts

```bash
forge create contracts/MicroCarNFT.sol:MicroCarNFT \
  --rpc-url $RPC --private-key $PRIVATE_KEY --broadcast

forge create contracts/RaceRegistry.sol:RaceRegistry \
  --rpc-url $RPC --private-key $PRIVATE_KEY --broadcast

forge create contracts/TrackRegistry.sol:TrackRegistry \
  --rpc-url $RPC --private-key $PRIVATE_KEY --broadcast

forge create contracts/TournamentRegistry.sol:TournamentRegistry \
  --rpc-url $RPC --private-key $PRIVATE_KEY --broadcast

forge create contracts/BadgeRegistry.sol:BadgeRegistry \
  --rpc-url $RPC --private-key $PRIVATE_KEY --broadcast
```

Copy each **Deployed to:** line into:

```bash
export NFT=0x...          # MicroCarNFT
export RACE=0x...         # RaceRegistry
export TRACK=0x...        # TrackRegistry
export TOURNAMENT=0x...   # TournamentRegistry
export BADGE=0x...        # BadgeRegistry

echo "NFT=$NFT"
echo "RACE=$RACE"
echo "TRACK=$TRACK"
echo "TOURNAMENT=$TOURNAMENT"
echo "BADGE=$BADGE"
```

---

## 4. Mint a car (MicroCarNFT)

```bash
# colorId: 0=red 1=blue 2=green 3=yellow
cast send $NFT "mint(address,uint8)" $MY_ADDRESS 0 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $NFT "totalSupply()(uint256)" --rpc-url $RPC
cast call $NFT "getStats(uint256)((uint8,uint8,uint8))" 0 --rpc-url $RPC
cast call $NFT "ownerOf(uint256)(address)" 0 --rpc-url $RPC
```

---

## 5. End a casual race (RaceRegistry · `submitRace`)

**Flow:** validate → update counts → store race → award win → pay prize → emit event

```bash
# End race (you win), no prize
cast send $RACE "submitRace(address[],address)" \
  "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

# End race with 0.01 AVAX prize
cast send $RACE "submitRace(address[],address)" \
  "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --value 0.01ether --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $RACE "totalRaces()(uint256)" --rpc-url $RPC
cast call $RACE "getWins(address)(uint256)" $MY_ADDRESS --rpc-url $RPC
cast call $RACE "getRacesPlayed(address)(uint256)" $MY_ADDRESS --rpc-url $RPC
```

---

## 6. Publish a track (TrackRegistry)

```bash
cast call $TRACK "mintFee()(uint256)" --rpc-url $RPC

cast send $TRACK "createTrack(string,string,string)" \
  "Harbor Remix" \
  "ipfs://bafybeiDemoTrack/track.glb" \
  "ipfs://bafybeiDemoTrack/preview.png" \
  --value 0.01ether --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $TRACK "totalTracks()(uint256)" --rpc-url $RPC
```

---

## 7. Tournament flow

**Flow:** create → enter → submitTournamentRace → (wait endTime) → settle

> `createTournament` requires **duration ≥ 3600** seconds (1 hour) in the current contract.  
> For a short live demo, temporarily lower that require, rebuild, and redeploy TournamentRegistry.

### 7.1 Start cup

```bash
# name, trackId, entryFee (wei), durationSeconds
# 0.01 AVAX = 10000000000000000
cast send $TOURNAMENT "createTournament(string,uint256,uint256,uint256)" \
  "Fuji Live Cup" 0 10000000000000000 3600 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

export TID=0
# Or last id:
# TID=$(( $(cast call $TOURNAMENT "totalTournaments()(uint256)" --rpc-url $RPC) - 1 ))
```

### 7.2 Enter (pay fee → prize pool)

```bash
cast send $TOURNAMENT "enter(uint256)" $TID \
  --value 0.01ether --rpc-url $RPC --private-key $PRIVATE_KEY
```

### 7.3 End race inside cup (points)

```bash
cast send $TOURNAMENT "submitTournamentRace(uint256,address[],address)" \
  $TID "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $TOURNAMENT "getStats(address)((uint256,uint256,uint256,uint256))" $MY_ADDRESS \
  --rpc-url $RPC
# → (points, wins, races, bestPlace)
```

### 7.4 Settle (after endTime)

```bash
cast send $TOURNAMENT "settle(uint256,address)" $TID $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY
```

---

## 8. Badges (BadgeRegistry)

```bash
cast send $BADGE "onRaceWin(address,uint256)" $MY_ADDRESS 1 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast send $BADGE "onShellHit(address)" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast send $BADGE "onTrackCreated(address)" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $BADGE "badgeCount(address)(uint256)" $MY_ADDRESS --rpc-url $RPC
cast call $BADGE "hasBadge(address,uint8)(bool)" $MY_ADDRESS 0 --rpc-url $RPC
```

| Id | Badge |
|----|--------|
| 0 | First Blood |
| 1 | On Fire (3-streak) |
| 2 | Unstoppable (5-streak) |
| 3 | Champion |
| 4 | Architect |
| 5 | Shell Master |
| 6 | Speed Demon |
| 7 | Veteran |

---

## 9. Optional — Next.js app

```bash
cp .env.local.example .env.local
```

Set:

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
# http://localhost:3000
```

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `odd number of digits` / invalid `[TO]` | Address env var empty — `echo $NFT $RACE` and re-export |
| `Insufficient mint fee` | Send `--value 0.01ether` on `createTrack` |
| `Min 1 hour` | Tournament duration must be ≥ 3600 (or change contract for demo) |
| `Need at least 2 players` | Pass two addresses in the `players` array |
| `Winner must be one of the players` | Winner address must appear in `players[]` |

---

## Related docs

- [CHEATSHEET.md](./CHEATSHEET.md) — short command reference  
- [RACE_TERMINAL.md](./RACE_TERMINAL.md) — race start/end only  
- [SMART_CONTRACTS_LINE_BY_LINE.md](./SMART_CONTRACTS_LINE_BY_LINE.md) — line-by-line Solidity  

---

*Apex Circuit · Avalanche Fuji · Terminal tutorial*
