"use client";

import Link from "next/link";
import { useState } from "react";

const TRACKS = [
  { id: "1", name: "Harbor Loop", author: "Official", laps: 3, length: "2.4 km", plays: 8420, official: true },
  { id: "2", name: "Mountain Pass", author: "Official", laps: 3, length: "3.1 km", plays: 6210, official: true },
  { id: "3", name: "Neon District", author: "0x71a...f2", laps: 4, length: "2.8 km", plays: 1540, official: false },
  { id: "4", name: "Desert Oval", author: "0x3bc...91", laps: 5, length: "1.9 km", plays: 890, official: false },
];

export default function TracksPage() {
  const [showMint, setShowMint] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-zinc-900">
        <Link href="/garage" className="text-zinc-400 hover:text-white transition">← Garage</Link>
        <h1 className="font-bold text-lg">Tracks</h1>
        <button
          onClick={() => setShowMint(true)}
          className="px-4 py-2 bg-orange-500 hover:bg-orange-400 text-black text-sm font-semibold rounded-lg transition"
        >
          Mint Track
        </button>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-5">
          {TRACKS.map((track) => (
            <div
              key={track.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-600 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold">{track.name}</h3>
                    {track.official && (
                      <span className="text-xs px-2 py-0.5 rounded bg-orange-500/20 text-orange-400">Official</span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-500 mt-1">by {track.author}</p>
                </div>
                <div className="text-3xl">🗺️</div>
              </div>

              <div className="flex gap-6 text-sm text-zinc-400 mb-5">
                <span>{track.laps} laps</span>
                <span>{track.length}</span>
                <span>{track.plays.toLocaleString()} plays</span>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/race/time-trial?track=${track.id}`}
                  className="flex-1 py-2.5 text-center bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition"
                >
                  Time Trial
                </Link>
                <Link
                  href={`/race/multiplayer?track=${track.id}`}
                  className="flex-1 py-2.5 text-center bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition"
                >
                  Multiplayer
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showMint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-md bg-zinc-900 border border-zinc-700 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-1">Mint a Track</h2>
            <p className="text-sm text-zinc-400 mb-6">Create a track and earn when others race on it.</p>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Track Name</label>
                <input
                  type="text"
                  placeholder="Midnight Run"
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="text-sm text-zinc-400 block mb-1.5">Description</label>
                <textarea
                  placeholder="Fast technical circuit..."
                  rows={3}
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-orange-500 resize-none"
                />
              </div>
              <div className="text-sm text-zinc-500">
                Mint fee: <span className="text-white">0.02 AVAX</span>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowMint(false)}
                className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-medium transition"
              >
                Cancel
              </button>
              <button className="flex-1 py-3 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-lg transition">
                Mint Track
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
