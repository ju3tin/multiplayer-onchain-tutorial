# Monetization · User tracks · Tournaments · Badges

## Contracts (new)

| Contract | Role |
|----------|------|
| `TrackRegistry` | Users publish tracks (IPFS GLB) with **mint fee**; creator **earnings** |
| `TournamentRegistry` | **Entry fee** tournaments, prize pool, **leaderboard points**, settle payout |
| `BadgeRegistry` | Achievement badges for VS + profile |

## Monetization flows

1. **Track mint** — `createTrack{value: mintFee}` → platform keeps fee  
2. **Tournament entry** — `enter{value: entryFee}` → prize pool  
3. **Settle** — winner gets pool minus `platformFeeBps`  
4. **Creator share** — (optional) credit track creator from pool via `creditCreator`

## Pages

- `/tournaments` — list + enter  
- `/leaderboard` — points / wins / badge  
- `/tracks/create` — publish track (IPFS URI + fee)  
- `/badges` — badge catalog  
- `/vs` — badge icons under racers  

## Deploy order

```bash
forge create contracts/TrackRegistry.sol:TrackRegistry --rpc-url $RPC --private-key $PK --broadcast
forge create contracts/TournamentRegistry.sol:TournamentRegistry --rpc-url $RPC --private-key $PK --broadcast
forge create contracts/BadgeRegistry.sol:BadgeRegistry --rpc-url $RPC --private-key $PK --broadcast
```

Add addresses to `.env.local` when wiring Wagmi hooks.
