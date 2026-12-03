"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";
import ConnectWallet from "@/components/ConnectWallet";
import { useState, useEffect } from "react";

const STAGE_NAMES: Record<string, string> = {
  harbor: "Harbor Loop",
  mountain: "Mountain Pass",
  neon: "Neon District",
  desert: "Desert Oval",
};

export default function VsPage() {
  const searchParams = useSearchParams();
  const stageId = searchParams.get("stage") || "harbor";
  const stageName = STAGE_NAMES[stageId] || "Harbor Loop";
  const { address, isConnected } = useAccount();

  const [countdown, setCountdown] = useState<number | null>(null);
  const you = isConnected && address
    ? `${address.slice(0, 6)}…${address.slice(-4)}`
    : "You (Guest)";
  const opponent = "SpeedDemon";

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      window.location.href = `/race/play?mode=multiplayer&stage=${stageId}`;
      return;
    }
    const t = setTimeout(() => setCountdown((c) => (c === null ? null : c - 1)), 1000);
    return () => clearTimeout(t);
  }, [countdown, stageId]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px]" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-4xl mx-auto w-full border-b border-zinc-900">
        <Link href="/stages" className="text-zinc-400 hover:text-white transition text-sm">
          ← Stages
        </Link>
        <h1 className="font-bold text-lg">VS</h1>
        <ConnectWallet />
      </nav>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-2">Stage</p>
        <h2 className="text-2xl font-bold mb-12">{stageName}</h2>

        {/* VS cards */}
        <div className="flex items-center justify-center gap-6 md:gap-12 w-full max-w-2xl mb-12">
          {/* You */}
          <div className="flex-1 max-w-[200px] bg-zinc-900/60 border border-orange-500/40 rounded-2xl p-6 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-4xl mb-4">
              🏎️
            </div>
            <div className="font-bold text-lg truncate">{you}</div>
            <div className="text-xs text-orange-400 mt-1">YOU</div>
            <div className="flex justify-center gap-1 mt-2">
              <span className="text-lg" title="First Blood">🥇</span>
              <span className="text-lg" title="On Fire">🔥</span>
            </div>
          </div>

          {/* VS badge */}
          <div className="shrink-0">
            {countdown !== null ? (
              <div className="text-5xl font-bold text-orange-500 w-16 text-center">{countdown}</div>
            ) : (
              <div className="text-3xl font-black text-zinc-600 tracking-tighter">VS</div>
            )}
          </div>

          {/* Opponent */}
          <div className="flex-1 max-w-[200px] bg-zinc-900/60 border border-zinc-700 rounded-2xl p-6 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-zinc-800 border border-zinc-600 flex items-center justify-center text-4xl mb-4">
              🏎️
            </div>
            <div className="font-bold text-lg truncate">{opponent}</div>
            <div className="text-xs text-zinc-500 mt-1">RIVAL</div>
            <div className="flex justify-center gap-1 mt-2">
              <span className="text-lg" title="Veteran">🎖️</span>
              <span className="text-lg" title="Shell Master">🐢</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => setCountdown(3)}
            disabled={countdown !== null}
            className="px-10 py-4 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black font-bold rounded-xl text-lg transition"
          >
            {countdown !== null ? "Starting…" : "Start Race"}
          </button>
          <Link
            href="/stages"
            className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-medium text-center transition"
          >
            Change Stage
          </Link>
        </div>
      </main>
    </div>
  );
}
