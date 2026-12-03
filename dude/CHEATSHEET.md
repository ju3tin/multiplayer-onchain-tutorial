# Apex Circuit — Cheat Sheet

Avalanche **Fuji** · chain id `43113`  
RPC: `https://api.avax-test.network/ext/bc/C/rpc`

## Env

```bash
export RPC=https://api.avax-test.network/ext/bc/C/rpc
export PRIVATE_KEY=0x...
export MY_ADDRESS=$(cast wallet address --private-key $PRIVATE_KEY)

export NFT=0x...          # MicroCarNFT
export RACE=0x...         # RaceRegistry
export TRACK=0x...        # TrackRegistry
export TOURNAMENT=0x...   # TournamentRegistry
export BADGE=0x...        # BadgeRegistry
export RIVAL=0x0000000000000000000000000000000000000001
```

`.env.local`:

```
NEXT_PUBLIC_MICRO_CAR_NFT_ADDRESS=0x...
NEXT_PUBLIC_RACE_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_TRACK_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_TOURNAMENT_REGISTRY_ADDRESS=0x...
NEXT_PUBLIC_BADGE_REGISTRY_ADDRESS=0x...
```

## ABI files

| Contract | Path |
|----------|------|
| MicroCarNFT | `src/abi/MicroCarNFT.json` |
| RaceRegistry | `src/abi/RaceRegistry.json` |
| TrackRegistry | `src/abi/TrackRegistry.json` |
| TournamentRegistry | `src/abi/TournamentRegistry.json` |
| BadgeRegistry | `src/abi/BadgeRegistry.json` |

### Generate ABIs with Foundry

```bash
forge build
for c in MicroCarNFT RaceRegistry TrackRegistry TournamentRegistry BadgeRegistry; do
  forge inspect $c abi > src/abi/$c.json
done
```

### Import in TS

```ts
import microCarAbi from "@/abi/MicroCarNFT.json";
import raceAbi from "@/abi/RaceRegistry.json";
import trackAbi from "@/abi/TrackRegistry.json";
import tournamentAbi from "@/abi/TournamentRegistry.json";
import badgeAbi from "@/abi/BadgeRegistry.json";
```

## Deploy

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

## MicroCarNFT

```bash
cast send $NFT "mint(address,uint8)" $MY_ADDRESS 0 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $NFT "totalSupply()(uint256)" --rpc-url $RPC
cast call $NFT "getStats(uint256)((uint8,uint8,uint8))" 0 --rpc-url $RPC
```

## RaceRegistry — end a race

```bash
# no prize
cast send $RACE "submitRace(address[],address)" \
  "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

# with prize
cast send $RACE "submitRace(address[],address)" \
  "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --value 0.01ether --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $RACE "getWins(address)(uint256)" $MY_ADDRESS --rpc-url $RPC
cast call $RACE "totalRaces()(uint256)" --rpc-url $RPC
```

## TrackRegistry

```bash
cast send $TRACK "createTrack(string,string,string)" \
  "Harbor Remix" "ipfs://bafy.../track.glb" "ipfs://bafy.../preview.png" \
  --value 0.01ether --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $TRACK "totalTracks()(uint256)" --rpc-url $RPC
```

## TournamentRegistry — start → enter → race → settle

```bash
# start cup (0.01 AVAX entry, 60s for demo)
cast send $TOURNAMENT "createTournament(string,uint256,uint256,uint256)" \
  "Live Demo Cup" 0 10000000000000000 60 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

export TID=0   # first tournament id

cast send $TOURNAMENT "enter(uint256)" $TID \
  --value 0.01ether --rpc-url $RPC --private-key $PRIVATE_KEY

# end race inside cup
cast send $TOURNAMENT "submitTournamentRace(uint256,address[],address)" \
  $TID "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

sleep 65

cast send $TOURNAMENT "settle(uint256,address)" $TID $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $TOURNAMENT "getStats(address)((uint256,uint256,uint256,uint256))" $MY_ADDRESS \
  --rpc-url $RPC
```

## BadgeRegistry

```bash
cast send $BADGE "onRaceWin(address,uint256)" $MY_ADDRESS 1 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast send $BADGE "onShellHit(address)" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $BADGE "badgeCount(address)(uint256)" $MY_ADDRESS --rpc-url $RPC
# 0 FirstWin · 1 WinStreak3 · 2 WinStreak5 · 3 TournamentChamp
# 4 TrackCreator · 5 ShellMaster · 6 SpeedDemon · 7 Veteran
```

## App

```bash
npm install
cp .env.local.example .env.local
# paste contract addresses
npm run dev
```

| Path | Use |
|------|-----|
| `/mint` | Mint car |
| `/tracks/create` | Publish track |
| `/tournaments` | Cups |
| `/leaderboard` | Rankings |
| `/badges` | Badges |
| `/vs` | VS + badges |
| `/race/play` | 3D race |
