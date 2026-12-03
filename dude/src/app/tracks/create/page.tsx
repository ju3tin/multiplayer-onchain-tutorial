"use client";

import Link from "next/link";
import { useState } from "react";
import ConnectWallet from "@/components/ConnectWallet";
import { useAccount } from "wagmi";

export default function CreateTrackPage() {
  const { isConnected } = useAccount();
  const [name, setName] = useState("");
  const [modelUri, setModelUri] = useState("");
  const [imageUri, setImageUri] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");

  const mintFee = "0.01 AVAX";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected || !name || !modelUri) return;
    // After deploy: writeContract TrackRegistry.createTrack{ value: mintFee }
    setStatus("pending");
    setTimeout(() => setStatus("done"), 1200);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-xl mx-auto border-b border-zinc-900">
        <Link href="/tracks" className="text-zinc-400 hover:text-white text-sm">
          ← Tracks
        </Link>
        <h1 className="font-bold text-lg">Add Track</h1>
        <ConnectWallet />
      </nav>

      <main className="relative z-10 max-w-xl mx-auto px-6 py-12">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-2">Creators</p>
        <h2 className="text-3xl font-bold mb-2">Publish a track</h2>
        <p className="text-zinc-400 text-sm mb-8">
          Pin your GLB to IPFS, pay the mint fee, earn a share when tournaments use your track.
        </p>

        <form onSubmit={submit} className="space-y-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
          <div>
            <label className="block text-sm text-zinc-400 mb-1.5">Track name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Harbor Remix"
              className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-700 focus:border-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1.5">Model IPFS URI</label>
            <input
              value={modelUri}
              onChange={(e) => setModelUri(e.target.value)}
              placeholder="ipfs://bafy.../track.glb"
              className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-700 focus:border-orange-500 outline-none font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1.5">Preview image URI (optional)</label>
            <input
              value={imageUri}
              onChange={(e) => setImageUri(e.target.value)}
              placeholder="ipfs://bafy.../preview.png"
              className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-700 focus:border-orange-500 outline-none font-mono text-sm"
            />
          </div>

          <div className="flex items-center justify-between text-sm pt-2">
            <span className="text-zinc-500">Mint fee</span>
            <span className="text-orange-400 font-semibold">{mintFee}</span>
          </div>

          <button
            type="submit"
            disabled={!isConnected || status === "pending" || !name || !modelUri}
            className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black font-bold rounded-xl"
          >
            {!isConnected
              ? "Connect wallet"
              : status === "pending"
              ? "Submitting…"
              : status === "done"
              ? "Submitted (demo)"
              : `Create track · ${mintFee}`}
          </button>
        </form>

        <p className="mt-6 text-xs text-zinc-600">
          Contract: <code>TrackRegistry.createTrack(name, ipfsModelUri, ipfsImageUri)</code> payable.
          Badge: <code>TrackCreator</code> via BadgeRegistry.
        </p>
      </main>
    </div>
  );
}
