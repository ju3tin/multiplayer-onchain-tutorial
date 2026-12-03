"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const MOCK_PLAYERS = [
  { id: "1", name: "You", ready: true, car: "Volt Rider" },
  { id: "2", name: "SpeedDemon", ready: true, car: "Shadow GT" },
  { id: "3", name: "NeonRider", ready: false, car: "Apex X" },
];

export default function LobbyPage() {
  const searchParams = useSearchParams();
  const [countdown, setCountdown] = useState<number | null>(null);
  const [players, setPlayers] = useState(MOCK_PLAYERS);

  const allReady = players.every((p) => p.ready);

  useEffect(() => {
    if (allReady && countdown === null) {
      setCountdown(5);
    }
  }, [allReady, countdown]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      window.location.href = "/race/play?mode=multiplayer";
      return;
    }
    const t = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-zinc-900">
        <Link href="/race/multiplayer" className="text-zinc-400 hover:text-white transition">← Leave</Link>
        <h1 className="font-bold text-lg">Race Lobby</h1>
        <div className="text-sm text-zinc-500">Code: <span className="text-white font-mono">X7K2M9</span></div>
      </nav>

      <main className="relative z-10 max-w-xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold mb-1">Harbor Loop</h2>
          <p className="text-zinc-400">3 laps · Waiting for players</p>
          {countdown !== null && (
            <div className="mt-6 text-6xl font-bold text-orange-500">{countdown}</div>
          )}
        </div>

        <div className="space-y-3 mb-8">
          {players.map((player) => (
            <div
              key={player.id}
              className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                  🏎️
                </div>
                <div>
                  <div className="font-medium">{player.name}</div>
                  <div className="text-sm text-zinc-500">{player.car}</div>
                </div>
              </div>
              <span className={`text-sm ${player.ready ? "text-green-400" : "text-zinc-500"}`}>
                {player.ready ? "Ready" : "Not ready"}
              </span>
            </div>
          ))}
        </div>

        <button className="w-full py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl transition">
          Ready Up
        </button>
      </main>
    </div>
  );
}
