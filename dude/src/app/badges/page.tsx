"use client";

import Link from "next/link";
import ConnectWallet from "@/components/ConnectWallet";

const BADGES = [
  { id: 0, name: "First Blood", desc: "Won your first race", icon: "🥇", rarity: "Common" },
  { id: 1, name: "On Fire", desc: "3-win streak", icon: "🔥", rarity: "Uncommon" },
  { id: 2, name: "Unstoppable", desc: "5-win streak", icon: "⚡", rarity: "Rare" },
  { id: 3, name: "Champion", desc: "Won a tournament", icon: "🏆", rarity: "Epic" },
  { id: 4, name: "Architect", desc: "Published a track", icon: "🗺️", rarity: "Uncommon" },
  { id: 5, name: "Shell Master", desc: "Landed 10 red shells", icon: "🐢", rarity: "Rare" },
  { id: 6, name: "Speed Demon", desc: "Top speed runs", icon: "💨", rarity: "Rare" },
  { id: 7, name: "Veteran", desc: "Completed 25 races", icon: "🎖️", rarity: "Common" },
];

export default function BadgesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-5xl mx-auto border-b border-zinc-900">
        <Link href="/leaderboard" className="text-zinc-400 hover:text-white text-sm">
          ← Leaderboard
        </Link>
        <h1 className="font-bold text-lg">Badges</h1>
        <ConnectWallet />
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-2">Achievements</p>
        <h2 className="text-3xl font-bold mb-2">VS & profile badges</h2>
        <p className="text-zinc-400 text-sm mb-10">
          Earned on-chain via BadgeRegistry · shown on the VS screen and leaderboard
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((b) => (
            <div
              key={b.id}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 hover:border-orange-500/40 transition"
            >
              <div className="text-4xl mb-3">{b.icon}</div>
              <h3 className="font-semibold">{b.name}</h3>
              <p className="text-sm text-zinc-500 mt-1">{b.desc}</p>
              <span className="inline-block mt-3 text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                {b.rarity}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 p-5 rounded-2xl border border-zinc-800 bg-zinc-900/40">
          <h3 className="font-medium mb-2">On VS screen</h3>
          <p className="text-sm text-zinc-400">
            Under each racer, show up to 3 badge icons from{" "}
            <code className="text-zinc-500">BadgeRegistry.getBadges(address)</code>. Highlight
            Champion / streak badges during countdown.
          </p>
        </div>
      </main>
    </div>
  );
}
