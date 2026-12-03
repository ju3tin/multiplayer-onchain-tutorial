"use client";

import Link from "next/link";
import ConnectWallet from "@/components/ConnectWallet";

const ROWS = [
  { rank: 1, name: "0xA1…f3", points: 240, wins: 18, races: 42, badge: "Champion" },
  { rank: 2, name: "0xB2…c4", points: 198, wins: 14, races: 38, badge: "Unstoppable" },
  { rank: 3, name: "0xC3…d5", points: 176, wins: 12, races: 51, badge: "On Fire" },
  { rank: 4, name: "0xD4…e6", points: 152, wins: 9, races: 33, badge: "Veteran" },
  { rank: 5, name: "0xE5…f7", points: 140, wins: 8, races: 29, badge: "Shell Master" },
  { rank: 6, name: "0xF6…a8", points: 121, wins: 7, races: 40, badge: "—" },
  { rank: 7, name: "0x17…b9", points: 110, wins: 6, races: 22, badge: "First Blood" },
  { rank: 8, name: "0x28…c0", points: 98, wins: 5, races: 27, badge: "—" },
];

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px]" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-5xl mx-auto border-b border-zinc-900">
        <Link href="/tournaments" className="text-zinc-400 hover:text-white text-sm">
          ← Tournaments
        </Link>
        <h1 className="font-bold text-lg">Leaderboard</h1>
        <ConnectWallet />
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-2">Tournaments</p>
        <h2 className="text-3xl font-bold mb-2">Season rankings</h2>
        <p className="text-zinc-400 text-sm mb-10">
          Points from tournament races · badges from BadgeRegistry
        </p>

        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-2 px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider border-b border-zinc-800">
            <div className="col-span-1">#</div>
            <div className="col-span-3">Player</div>
            <div className="col-span-2 text-right">Points</div>
            <div className="col-span-2 text-right">Wins</div>
            <div className="col-span-2 text-right">Races</div>
            <div className="col-span-2 text-right">Badge</div>
          </div>
          {ROWS.map((r) => (
            <div
              key={r.rank}
              className={`grid grid-cols-12 gap-2 px-5 py-4 items-center border-b border-zinc-800/80 ${
                r.rank <= 3 ? "bg-orange-500/5" : ""
              }`}
            >
              <div className="col-span-1 font-bold text-orange-400">{r.rank}</div>
              <div className="col-span-3 font-mono text-sm">{r.name}</div>
              <div className="col-span-2 text-right font-semibold">{r.points}</div>
              <div className="col-span-2 text-right text-zinc-400">{r.wins}</div>
              <div className="col-span-2 text-right text-zinc-500">{r.races}</div>
              <div className="col-span-2 text-right">
                {r.badge !== "—" ? (
                  <span className="text-xs px-2 py-1 rounded-lg bg-zinc-800 text-amber-400/90">
                    {r.badge}
                  </span>
                ) : (
                  <span className="text-zinc-600">—</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-3">
          <Link
            href="/badges"
            className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-medium"
          >
            All badges
          </Link>
          <Link
            href="/vs"
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-400 text-black rounded-xl text-sm font-bold"
          >
            VS lobby →
          </Link>
        </div>
      </main>
    </div>
  );
}
