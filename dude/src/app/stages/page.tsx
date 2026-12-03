"use client";

import Link from "next/link";
import { useState } from "react";
import ConnectWallet from "@/components/ConnectWallet";

const STAGES = [
  {
    id: "harbor",
    name: "Harbor Loop",
    desc: "Tight corners · 3 laps · 2.4 km",
    difficulty: "Easy",
    color: "#0984e3",
    emoji: "🌊",
  },
  {
    id: "mountain",
    name: "Mountain Pass",
    desc: "Elevation changes · 3 laps · 3.1 km",
    difficulty: "Medium",
    color: "#00b894",
    emoji: "⛰️",
  },
  {
    id: "neon",
    name: "Neon District",
    desc: "Night circuit · 4 laps · 2.8 km",
    difficulty: "Hard",
    color: "#6c5ce7",
    emoji: "🌃",
  },
  {
    id: "desert",
    name: "Desert Oval",
    desc: "High speed · 5 laps · 1.9 km",
    difficulty: "Medium",
    color: "#fdcb6e",
    emoji: "🏜️",
  },
];

export default function StagesPage() {
  const [selected, setSelected] = useState(STAGES[0].id);
  const stage = STAGES.find((s) => s.id === selected) || STAGES[0];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px]" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-5xl mx-auto border-b border-zinc-900">
        <Link href="/login" className="text-zinc-400 hover:text-white transition text-sm">
          ← Login
        </Link>
        <h1 className="font-bold text-lg">Select Stage</h1>
        <ConnectWallet />
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        <p className="text-zinc-400 text-center mb-10">
          Choose a track, then head to the VS screen
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {STAGES.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelected(s.id)}
              className={`text-left p-5 rounded-2xl border transition ${
                selected === s.id
                  ? "bg-orange-500/10 border-orange-500/50"
                  : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-600"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                  style={{ backgroundColor: `${s.color}22` }}
                >
                  {s.emoji}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{s.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                      {s.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-500 mt-1">{s.desc}</p>
                </div>
                {selected === s.id && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-orange-500 shrink-0 mt-2" />
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="text-sm text-zinc-500">
            Selected: <span className="text-white font-medium">{stage.name}</span>
          </div>
          <Link
            href={`/vs?stage=${stage.id}`}
            className="px-10 py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl text-lg transition"
          >
            Continue to VS →
          </Link>
        </div>
      </main>
    </div>
  );
}
