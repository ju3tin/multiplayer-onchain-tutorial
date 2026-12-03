# Apex Circuit — Two-Player Terminal Demo (Alice Wins)

Avalanche **Fuji** · two wallets · end-to-end flow that prints a clear **winner** in the terminal.

**RPC:** `https://api.avax-test.network/ext/bc/C/rpc`  
**Faucet:** https://faucet.avax.network/

---

## Players

| Role | Variable | Notes |
|------|----------|--------|
| **Alice** | `KEY_A` / `ALICE` | Deploys contracts, wins races |
| **Bob** | `KEY_B` / `BOB` | Second racer |

You need **two private keys**. Create a second wallet with:

```bash
cast wallet new
```

Fund **both** addresses on the Fuji faucet.

---

## 0. Session setup

```bash
export RPC=https://api.avax-test.network/ext/bc/C/rpc

# --- Player A (Alice) — deploys + wins ---
export KEY_A=0xALICE_PRIVATE_KEY
export ALICE=$(cast wallet address --private-key $KEY_A)

# --- Player B (Bob) ---
export KEY_B=0xBOB_PRIVATE_KEY
export BOB=$(cast wallet address --private-key $KEY_B)

echo "Alice: $ALICE"
echo "Bob:   $BOB"
cast balance $ALICE --rpc-url $RPC
cast balance $BOB --rpc-url $RPC
```

---

## 1. Deploy (Alice pays gas)

```bash
forge create contracts/MicroCarNFT.sol:MicroCarNFT \
  --rpc-url $RPC --private-key $KEY_A --broadcast
# Deployed to: → export NFT=0x...

forge create contracts/RaceRegistry.sol:RaceRegistry \
  --rpc-url $RPC --private-key $KEY_A --broadcast
# → export RACE=0x...

forge create contracts/TournamentRegistry.sol:TournamentRegistry \
  --rpc-url $RPC --private-key $KEY_A --broadcast
# → export TOURNAMENT=0x...

forge create contracts/BadgeRegistry.sol:BadgeRegistry \
  --rpc-url $RPC --private-key $KEY_A --broadcast
# → export BADGE=0x...

export NFT=0x...
export RACE=0x...
export TOURNAMENT=0x...
export BADGE=0x...

echo "NFT=$NFT"
echo "RACE=$RACE"
echo "TOURNAMENT=$TOURNAMENT"
echo "BADGE=$BADGE"
```

---

## 2. Both mint cars

```bash
# Alice — red (colorId 0)
cast send $NFT "mint(address,uint8)" $ALICE 0 \
  --rpc-url $RPC --private-key $KEY_A

# Bob — blue (colorId 1)
cast send $NFT "mint(address,uint8)" $BOB 1 \
  --rpc-url $RPC --private-key $KEY_B

echo "Supply:"
cast call $NFT "totalSupply()(uint256)" --rpc-url $RPC
echo "Alice car owner:"
cast call $NFT "ownerOf(uint256)(address)" 0 --rpc-url $RPC
echo "Bob car owner:"
cast call $NFT "ownerOf(uint256)(address)" 1 --rpc-url $RPC
```

---

## 3. Casual race — Alice wins

`submitRace` flow: validate → counts → store → award win → pay prize → emit

```bash
# players = [Alice, Bob], winner = Alice, 0.01 AVAX prize
cast send $RACE "submitRace(address[],address)" \
  "[$ALICE,$BOB]" $ALICE \
  --value 0.01ether \
  --rpc-url $RPC --private-key $KEY_A

echo "=== CASUAL RACE RESULT ==="
echo -n "Total races: "
cast call $RACE "totalRaces()(uint256)" --rpc-url $RPC
echo -n "Alice wins:  "
cast call $RACE "getWins(address)(uint256)" $ALICE --rpc-url $RPC
echo -n "Bob wins:    "
cast call $RACE "getWins(address)(uint256)" $BOB --rpc-url $RPC
echo -n "Alice played:"
cast call $RACE "getRacesPlayed(address)(uint256)" $ALICE --rpc-url $RPC
echo -n "Bob played:  "
cast call $RACE "getRacesPlayed(address)(uint256)" $BOB --rpc-url $RPC
```

**Expected**

```text
Alice wins:  1
Bob wins:    0
```

---

## 4. Badge — Alice First Blood

```bash
cast send $BADGE "onRaceWin(address,uint256)" $ALICE 1 \
  --rpc-url $RPC --private-key $KEY_A

cast send $BADGE "onRaceLoss(address)" $BOB \
  --rpc-url $RPC --private-key $KEY_A

echo -n "Alice badges: "
cast call $BADGE "badgeCount(address)(uint256)" $ALICE --rpc-url $RPC
echo -n "First Blood?: "
cast call $BADGE "hasBadge(address,uint8)(bool)" $ALICE 0 --rpc-url $RPC
```

---

## 5. Tournament — both enter, Alice wins

> Duration must be **≥ 3600** seconds in the current contract (1 hour).  
> For a short live demo, lower that require, rebuild, and redeploy TournamentRegistry.

### 5.1 Create cup

```bash
cast send $TOURNAMENT "createTournament(string,uint256,uint256,uint256)" \
  "Alice vs Bob Cup" 0 10000000000000000 3600 \
  --rpc-url $RPC --private-key $KEY_A

export TID=0
```

### 5.2 Both enter (0.01 AVAX each)

```bash
cast send $TOURNAMENT "enter(uint256)" $TID \
  --value 0.01ether --rpc-url $RPC --private-key $KEY_A

cast send $TOURNAMENT "enter(uint256)" $TID \
  --value 0.01ether --rpc-url $RPC --private-key $KEY_B
```

### 5.3 Race inside cup — Alice wins (+10 pts vs +3)

```bash
cast send $TOURNAMENT "submitTournamentRace(uint256,address[],address)" \
  $TID "[$ALICE,$BOB]" $ALICE \
  --rpc-url $RPC --private-key $KEY_A

echo "=== TOURNAMENT RACE (points) ==="
echo "Alice (points, wins, races, bestPlace):"
cast call $TOURNAMENT "getStats(address)((uint256,uint256,uint256,uint256))" $ALICE --rpc-url $RPC
echo "Bob (points, wins, races, bestPlace):"
cast call $TOURNAMENT "getStats(address)((uint256,uint256,uint256,uint256))" $BOB --rpc-url $RPC
```

### 5.4 Settle (after endTime only)

```bash
# Only works when block.timestamp >= endTime
cast send $TOURNAMENT "settle(uint256,address)" $TID $ALICE \
  --rpc-url $RPC --private-key $KEY_A

cast send $BADGE "onTournamentWin(address)" $ALICE \
  --rpc-url $RPC --private-key $KEY_A
```

---

## 6. Final scoreboard

```bash
echo ""
echo "========================================"
echo "           FINAL SCOREBOARD"
echo "========================================"
echo "Alice: $ALICE"
echo -n "  Casual wins: "
cast call $RACE "getWins(address)(uint256)" $ALICE --rpc-url $RPC
echo -n "  Cup stats:   "
cast call $TOURNAMENT "getStats(address)((uint256,uint256,uint256,uint256))" $ALICE --rpc-url $RPC
echo -n "  Badges:      "
cast call $BADGE "badgeCount(address)(uint256)" $ALICE --rpc-url $RPC
echo ""
echo "Bob:   $BOB"
echo -n "  Casual wins: "
cast call $RACE "getWins(address)(uint256)" $BOB --rpc-url $RPC
echo -n "  Cup stats:   "
cast call $TOURNAMENT "getStats(address)((uint256,uint256,uint256,uint256))" $BOB --rpc-url $RPC
echo -n "  Badges:      "
cast call $BADGE "badgeCount(address)(uint256)" $BOB --rpc-url $RPC
echo "========================================"
echo "  WINNER: ALICE"
echo "========================================"
```

---

## What the audience should see

| Step | Terminal shows |
|------|----------------|
| Mint | Alice owns token `0`, Bob owns token `1` |
| Casual race | Alice wins `1`, Bob wins `0` |
| Badge | Alice has First Blood |
| Tournament race | Alice points **>** Bob points |
| Scoreboard | **WINNER: ALICE** |

---

## One-key note

Alice’s key **cannot** sign Bob’s `mint` or `enter`. You need Bob’s private key (or a second wallet from `cast wallet new` + faucet).

---

## Related docs

- [TERMINAL_FULL_FLOW.md](./TERMINAL_FULL_FLOW.md) — full single-user flow  
- [CHEATSHEET.md](./CHEATSHEET.md) — command reference  
- [RACE_TERMINAL.md](./RACE_TERMINAL.md) — race start/end only  

---

*Apex Circuit · Avalanche Fuji · Two-player terminal demo*
