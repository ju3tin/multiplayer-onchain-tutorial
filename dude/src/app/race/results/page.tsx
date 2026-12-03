"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";
import { useSubmitRace } from "@/hooks/useRaceRegistry";
import { RACE_REGISTRY_ADDRESS } from "@/lib/contracts";
import ConnectWallet from "@/components/ConnectWallet";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "time-trial";
  const time = searchParams.get("time") || "0";
  const { address, isConnected } = useAccount();
  const { submitRace, isPending, isConfirming, isSuccess, error, hash } = useSubmitRace();

  const formatTime = (s: string) => {
    const sec = parseInt(s) || 0;
    const min = Math.floor(sec / 60);
    const remain = sec % 60;
    return `${min}:${remain.toString().padStart(2, "0")}.00`;
  };

  const handleSubmitOnChain = () => {
    if (!address) return;
    const dummyOpponent = "0x0000000000000000000000000000000000000001" as `0x${string}`;
    submitRace([address, dummyOpponent], address, "0");
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="relative z-10 max-w-md w-full px-6 text-center">
        <div className="absolute top-6 right-6"><ConnectWallet /></div>
        <div className="text-5xl mb-4">{mode === "multiplayer" ? "🏆" : "⏱️"}</div>
        <h1 className="text-3xl font-bold mb-2">{mode === "multiplayer" ? "Finished 1st!" : "Run Complete"}</h1>
        <p className="text-zinc-400 mb-8">Harbor Loop</p>

        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 mb-6">
          <div className="text-sm text-zinc-500 mb-1">Final Time</div>
          <div className="text-4xl font-mono font-bold text-orange-400">{formatTime(time)}</div>
        </div>

        {mode === "multiplayer" && (
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 mb-6 text-left">
            <h3 className="font-semibold mb-2">Record on Avalanche</h3>
            <p className="text-sm text-zinc-400 mb-4">Submit result to RaceRegistry on Fuji.</p>
            {RACE_REGISTRY_ADDRESS === "0x0000000000000000000000000000000000000000" ? (
              <p className="text-sm text-yellow-400">RaceRegistry address not set in .env.local</p>
            ) : (
              <button
                onClick={handleSubmitOnChain}
                disabled={!isConnected || isPending || isConfirming || isSuccess}
                className="w-full py-3 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black font-bold rounded-xl transition"
              >
                {!isConnected ? "Connect Wallet" : isPending || isConfirming ? "Submitting..." : isSuccess ? "Recorded on-chain ✓" : "Submit Race Result"}
              </button>
            )}
            {error && <p className="mt-3 text-sm text-red-400 break-all">{error.message?.slice(0, 100)}</p>}
            {hash && (
              <a href={`https://testnet.snowtrace.io/tx/${hash}`} target="_blank" rel="noreferrer" className="mt-3 block text-sm text-blue-400 hover:underline break-all">
                View on Snowtrace →
              </a>
            )}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <Link href={mode === "multiplayer" ? "/race/multiplayer" : "/race/time-trial"} className="py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl transition">Race Again</Link>
          <Link href="/garage" className="py-3.5 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-medium transition">Back to Garage</Link>
        </div>
      </div>
    </div>
  );
}
