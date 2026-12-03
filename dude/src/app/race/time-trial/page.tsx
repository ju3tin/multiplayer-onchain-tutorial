"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function TimeTrialPage() {
  const searchParams = useSearchParams();
  const carId = searchParams.get("car") || "1";
  const trackId = searchParams.get("track") || "1";

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-zinc-900">
        <Link href="/garage" className="text-zinc-400 hover:text-white transition">← Garage</Link>
        <h1 className="font-bold text-lg">Time Trial</h1>
        <div className="w-20" />
      </nav>

      <main className="relative z-10 max-w-2xl mx-auto px-6 py-16 text-center">
        <div className="text-6xl mb-6">⏱️</div>
        <h2 className="text-3xl font-bold mb-2">Harbor Loop</h2>
        <p className="text-zinc-400 mb-10">3 laps · 2.4 km · Best: 1:42.30</p>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 mb-8 text-left">
          <div className="flex items-center justify-between mb-4">
            <span className="text-zinc-400">Selected Car</span>
            <span className="font-medium">Volt Rider</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">Track</span>
            <span className="font-medium">Harbor Loop</span>
          </div>
        </div>

        <Link
          href={`/race/play?mode=time-trial&car=${carId}&track=${trackId}`}
          className="inline-flex px-10 py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold text-lg rounded-xl transition"
        >
          Start Run
        </Link>
      </main>
    </div>
  );
}
