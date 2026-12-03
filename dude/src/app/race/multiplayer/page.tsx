"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function MultiplayerPage() {
  const searchParams = useSearchParams();
  const carId = searchParams.get("car") || "1";
  const [joinCode, setJoinCode] = useState("");

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-zinc-900">
        <Link href="/garage" className="text-zinc-400 hover:text-white transition">← Garage</Link>
        <h1 className="font-bold text-lg">Multiplayer</h1>
        <div className="w-20" />
      </nav>

      <main className="relative z-10 max-w-lg mx-auto px-6 py-16 space-y-5">
        <Link
          href={`/race/lobby?type=quick&car=${carId}`}
          className="block p-6 rounded-2xl bg-orange-500 hover:bg-orange-400 text-black transition"
        >
          <div className="text-2xl mb-1">⚡</div>
          <h3 className="text-xl font-bold">Quick Match</h3>
          <p className="text-black/70 text-sm mt-1">Find a race instantly</p>
        </Link>

        <Link
          href={`/race/lobby?type=create&car=${carId}`}
          className="block p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition"
        >
          <div className="text-2xl mb-1">➕</div>
          <h3 className="text-xl font-bold">Create Private Race</h3>
          <p className="text-zinc-500 text-sm mt-1">Invite friends with a code</p>
        </Link>

        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
          <h3 className="font-bold mb-3">Join with Code</h3>
          <div className="flex gap-3">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="ABCD12"
              maxLength={6}
              className="flex-1 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg uppercase tracking-widest focus:outline-none focus:border-orange-500"
            />
            <Link
              href={`/race/lobby?type=join&code=${joinCode}&car=${carId}`}
              className="px-6 py-3 bg-zinc-700 hover:bg-zinc-600 rounded-lg font-medium transition"
            >
              Join
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
