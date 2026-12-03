"use client";

import Link from "next/link";
import { useState } from "react";
import ConnectWallet from "@/components/ConnectWallet";

type Tournament = {
  id: number;
  name: string;
  track: string;
  entryFee: string;
  prizePool: string;
  entrants: number;
  endsIn: string;
  status: "live" | "upcoming" | "ended";
};

const DEMO: Tournament[] = [
  {
    id: 0,
    name: "Fuji Friday Cup",
    track: "Harbor Loop",
    entryFee: "0.05 AVAX",
    prizePool: "1.2 AVAX",
    entrants: 24,
    endsIn: "14h",
    status: "live",
  },
  {
    id: 1,
    name: "Neon Night Sprint",
    track: "Neon District",
    entryFee: "0.02 AVAX",
    prizePool: "0.4 AVAX",
    entrants: 12,
    endsIn: "2d",
    status: "live",
  },
  {
    id: 2,
    name: "Creator Track Challenge",
    track: "Community #3",
    entryFee: "0.01 AVAX",
    prizePool: "0.15 AVAX",
    entrants: 8,
    endsIn: "5d",
    status: "upcoming",
  },
];

export default function TournamentsPage() {
  const [list] = useState(DEMO);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px]" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-5xl mx-auto border-b border-zinc-900">
        <Link href="/" className="text-zinc-400 hover:text-white text-sm">
          ← Home
        </Link>
        <h1 className="font-bold text-lg">Tournaments</h1>
        <ConnectWallet />
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-zinc-500 text-sm uppercase tracking-widest mb-2">Monetization</p>
            <h2 className="text-3xl font-bold">Paid entry · prize pools</h2>
            <p className="text-zinc-400 mt-2 text-sm">
              Entry fees fund the pool. Platform cut + track creator share on settle.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/leaderboard"
              className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-medium"
            >
              Leaderboard
            </Link>
            <Link
              href="/tracks/create"
              className="px-5 py-2.5 bg-orange-500 hover:bg-orange-400 text-black rounded-xl text-sm font-bold"
            >
              Create Track
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {list.map((t) => (
            <div
              key={t.id}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-lg">{t.name}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${
                      t.status === "live"
                        ? "bg-green-500/20 text-green-400"
                        : t.status === "upcoming"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-zinc-700 text-zinc-400"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <p className="text-sm text-zinc-500">
                  Track: {t.track} · {t.entrants} entrants · ends in {t.endsIn}
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-orange-400 font-bold">{t.prizePool}</div>
                <div className="text-xs text-zinc-500">prize pool</div>
              </div>
              <button
                type="button"
                className="px-6 py-3 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl text-sm shrink-0"
              >
                Enter · {t.entryFee}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-zinc-600">
          Wire <code className="text-zinc-500">TournamentRegistry.enter</code> with{" "}
          <code className="text-zinc-500">msg.value = entryFee</code> after deploy.
        </p>
      </main>
    </div>
  );
}
