# Race start / end — terminal only

Gameplay (3D) is off-chain. **Starting** a casual race is local; **ending** writes the result on-chain.

## Setup

```bash
export RPC=https://api.avax-test.network/ext/bc/C/rpc
export PRIVATE_KEY=0x...
export MY_ADDRESS=$(cast wallet address --private-key $PRIVATE_KEY)
export NFT=0x...
export RACE=0x...
export TOURNAMENT=0x...
export BADGE=0x...
export RIVAL=0x0000000000000000000000000000000000000001
```

## Casual race

```bash
# optional mint
cast send $NFT "mint(address,uint8)" $MY_ADDRESS 0 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

# END race (you win)
cast send $RACE "submitRace(address[],address)" \
  "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

# badge
cast send $BADGE "onRaceWin(address,uint256)" $MY_ADDRESS 1 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast call $RACE "getWins(address)(uint256)" $MY_ADDRESS --rpc-url $RPC
```

## Tournament race

```bash
# START cup (60 second demo, 0.01 AVAX entry)
cast send $TOURNAMENT "createTournament(string,uint256,uint256,uint256)" \
  "Demo Sprint" 0 10000000000000000 60 \
  --rpc-url $RPC --private-key $PRIVATE_KEY

export TID=0

# JOIN
cast send $TOURNAMENT "enter(uint256)" $TID \
  --value 0.01ether --rpc-url $RPC --private-key $PRIVATE_KEY

# END race inside cup
cast send $TOURNAMENT "submitTournamentRace(uint256,address[],address)" \
  $TID "[$MY_ADDRESS,$RIVAL]" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

# wait for endTime
sleep 65

# SETTLE (pay winner)
cast send $TOURNAMENT "settle(uint256,address)" $TID $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY

cast send $BADGE "onTournamentWin(address)" $MY_ADDRESS \
  --rpc-url $RPC --private-key $PRIVATE_KEY
```

## Generate ABIs

```bash
forge build
for c in MicroCarNFT RaceRegistry TrackRegistry TournamentRegistry BadgeRegistry; do
  forge inspect $c abi > src/abi/$c.json
done
```
